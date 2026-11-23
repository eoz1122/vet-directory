import os
import re
import json
import hashlib
import math
import time
import click
from datetime import datetime, timezone
import smtplib
import logging
from html import escape as html_escape
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from dotenv import load_dotenv
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.exceptions import HTTPException
from submission_store import SubmissionStore
from submission_logs import append_record

# Load environment variables
load_dotenv()

# --- Logging Setup ---
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

app = Flask(__name__)

# Gunicorn only listens on loopback and receives requests through one Nginx hop.
# Trust exactly that hop so request.remote_addr reflects the real client IP.
app.wsgi_app = ProxyFix(
    app.wsgi_app,
    x_for=1,
    x_proto=0,
    x_host=0,
    x_port=0,
    x_prefix=0,
)

# --- CORS: restrict to production domain + localhost dev ---
ALLOWED_ORIGINS = [
    "https://englishspeakinggermany.online",
    "https://www.englishspeakinggermany.online",
    "http://localhost:5173",  # Vite dev server
]
CORS(app, origins=ALLOWED_ORIGINS)

# --- Rate Limiting ---
# Uses X-Forwarded-For when behind Nginx (ensure proxy_set_header is configured)
limiter = Limiter(
    get_remote_address,
    app=app,
    default_limits=["200 per day", "50 per hour"],
    storage_uri="memory://",
)


@app.errorhandler(HTTPException)
def public_http_error(error):
    """Keep framework status/headers, but never expose HTML or exception details."""
    response = error.get_response()
    status = response.status_code
    payload = {'error': 'Please check your details and try again.', 'code': 'invalid_request'}
    if status == 429:
        limit = limiter.current_limit
        retry = max(1, math.ceil(limit.reset_at - time.time())) if limit else 60
        payload = {'error': 'Too many attempts. Please wait before trying again.',
                   'code': 'rate_limited', 'retry_after': retry}
        response.headers['Retry-After'] = str(retry)
    elif status == 413:
        payload = {'error': 'Your submission is too long. Please shorten it and try again.', 'code': 'too_large'}
    elif status >= 500:
        payload = {'error': 'We could not confirm your submission. Please try again later.', 'code': 'unavailable'}
    response.set_data(json.dumps(payload))
    response.content_type = 'application/json'
    response.headers['Cache-Control'] = 'no-store'
    return response

# --- Configuration ---
SMTP_HOST = os.getenv("SMTP_HOST")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASS = os.getenv("SMTP_PASS")
RECIPIENT_EMAIL = os.getenv("RECIPIENT_EMAIL")
SMTP_TIMEOUT_SECONDS = float(os.getenv("SMTP_TIMEOUT_SECONDS", "10"))

# --- Validation constants ---
MAX_NAME_LEN = 100
MAX_EMAIL_LEN = 254  # RFC 5321
MAX_TOPIC_LEN = 50
MAX_MESSAGE_LEN = 5000
MAX_SUBJECT_LEN = 200
MAX_CSP_REPORT_BYTES = 16 * 1024
MAX_CSP_DIRECTIVE_LEN = 100
MAX_CSP_URI_LEN = 500
MAX_VET_ID_LEN = 100
MAX_NEWSLETTER_SOURCE_LEN = 100

EMAIL_REGEX = re.compile(r"^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$")
VET_ID_REGEX = re.compile(r"^[A-Za-z0-9._-]+$")

ALLOWED_TOPICS = {"general", "submit_vet", "report_issue", "vet_owner"}
ALLOWED_NEWSLETTER_SOURCES = {"site_footer", "dog_food_guide"}
VALID_VET_IDS_PATH = Path(__file__).with_name("valid_vet_ids.json")
CANONICAL_VETS_PATH = Path(__file__).resolve().parents[1] / "web-app" / "src" / "data" / "vets.json"
NEWSLETTER_LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "newsletter_subscribers.jsonl")
SUBMISSION_DB = Path(__file__).with_name('submissions.sqlite3')
MAX_PUBLIC_EMAILS_PER_HOUR = int(os.getenv('MAX_PUBLIC_EMAILS_PER_HOUR', '10'))
MAX_CONFIRMATION_EMAILS_PER_HOUR = int(os.getenv("MAX_CONFIRMATION_EMAILS_PER_HOUR", "5"))
CONFIRMATION_EMAILS_ENABLED = os.getenv("CONFIRMATION_EMAILS_ENABLED", "true").strip().lower() in {
    "1",
    "true",
    "yes",
    "on",
}

# Confirmation names are copied into email subjects, so reject common SQLi and
# time-delay probes before they can reach SMTP or the human review queue.
SUSPICIOUS_CONFIRMATION_RE = re.compile(
    r"(?i)(?:dbms_pipe|pg_sleep|waitfor\s+delay|sleep\s*\(|sysdate|xor\s*\(|"
    r"(?:union|select)\s+|(?:or|and)\s+\d+\s*=|--|/\*|\*/)",
)


def load_valid_vet_ids(path: str | Path = VALID_VET_IDS_PATH) -> frozenset[str]:
    """Load a sorted, unique, syntax-checked active practice ID manifest."""
    manifest_path = Path(path)
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise RuntimeError("Could not load valid vet ID manifest.") from error

    if not isinstance(manifest, list) or not manifest:
        raise RuntimeError("Invalid valid vet ID manifest structure.")
    if any(
        not isinstance(vet_id, str)
        or len(vet_id) > MAX_VET_ID_LEN
        or not VET_ID_REGEX.fullmatch(vet_id)
        for vet_id in manifest
    ):
        raise RuntimeError("Invalid valid vet ID manifest entry.")
    if manifest != sorted(manifest) or len(manifest) != len(set(manifest)):
        raise RuntimeError("Invalid valid vet ID manifest ordering or uniqueness.")

    return frozenset(manifest)


VALID_VET_IDS = load_valid_vet_ids()


def load_active_vets(path: str | Path = CANONICAL_VETS_PATH) -> dict[str, dict[str, str]]:
    """Load active practice names and cities from the canonical directory data."""
    catalog_path = Path(path)
    try:
        catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise RuntimeError("Could not load canonical vet catalog.") from error

    if not isinstance(catalog, list) or not catalog:
        raise RuntimeError("Invalid canonical vet catalog structure.")

    active: dict[str, dict[str, str]] = {}
    for vet in catalog:
        if not isinstance(vet, dict):
            raise RuntimeError("Invalid canonical vet catalog entry.")
        vet_id = vet.get("id")
        name = vet.get("practice_name")
        city = vet.get("city")
        status = vet.get("verification", {}).get("status") if isinstance(vet.get("verification"), dict) else None
        if status == "Permanently Closed":
            continue
        if (
            not isinstance(vet_id, str)
            or not VET_ID_REGEX.fullmatch(vet_id)
            or not isinstance(name, str)
            or not name.strip()
            or not isinstance(city, str)
            or not city.strip()
        ):
            raise RuntimeError("Invalid canonical vet catalog entry.")
        if vet_id in active:
            raise RuntimeError("Duplicate canonical vet catalog ID.")
        active[vet_id] = {"practice_name": name.strip(), "city": city.strip()}

    if not active:
        raise RuntimeError("Canonical vet catalog contains no active practices.")
    return active


ACTIVE_VETS = load_active_vets()


def sanitize_csp_text(value: object, max_length: int) -> str:
    """Bound untrusted report text and prevent control-character log injection."""
    if not isinstance(value, str):
        return ""
    return re.sub(r"[\r\n\t]+", " ", value).strip()[:max_length]


def sanitize_csp_uri(value: object) -> str:
    """Sanitize a reported URI and drop query or fragment data before logging."""
    clean = sanitize_csp_text(value, MAX_CSP_URI_LEN)
    if not clean:
        return ""

    try:
        parsed = urlsplit(clean)
        return urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))[:MAX_CSP_URI_LEN]
    except ValueError:
        return clean.split("?", 1)[0].split("#", 1)[0][:MAX_CSP_URI_LEN]


def sanitize(value: str) -> str:
    """Strip HTML tags and escape special characters to prevent XSS via email."""
    if not isinstance(value, str):
        return ""
    # Remove any HTML tags
    clean = re.sub(r"<[^>]+>", "", value)
    # Escape remaining special characters
    return html_escape(clean).strip()


def validate_contact_payload(data: dict) -> tuple[dict | None, str | None]:
    """Validate and sanitize the contact form payload.

    Returns (sanitized_data, error_message). error_message is None on success.
    """
    if not data or not isinstance(data, dict):
        return None, "No data provided."

    # Honeypot: the hidden "company" field must be empty for real users.
    if data.get("company"):
        return None, "Spam detected."

    name = sanitize(data.get("name", ""))
    if not isinstance(data.get('email', ''), str) or not isinstance(data.get('topic', ''), str):
        return None, 'Email and topic must be text.'
    email = data.get("email", "").strip()
    topic = data.get("topic", "").strip()
    message = sanitize(data.get("message", ""))

    # --- Required fields ---
    if not name:
        return None, "Name is required."
    if not email:
        return None, "Email is required."
    if not message:
        return None, "Message is required."

    # --- Length limits ---
    if len(name) > MAX_NAME_LEN:
        return None, f"Name must be under {MAX_NAME_LEN} characters."
    if len(email) > MAX_EMAIL_LEN:
        return None, f"Email must be under {MAX_EMAIL_LEN} characters."
    if len(message) > MAX_MESSAGE_LEN:
        return None, f"Message must be under {MAX_MESSAGE_LEN} characters."

    # --- Format checks ---
    if not EMAIL_REGEX.match(email):
        return None, "Invalid email format."

    # --- Topic validation ---
    if topic and topic not in ALLOWED_TOPICS:
        return None, "Invalid topic."
    if not topic:
        topic = "general"

    # Build sanitized data
    sanitized = {
        "name": name,
        "email": email,
        "topic": topic,
        "message": message,
    }

    # Optional structured fields for vet submission
    for key in ("vetName", "vetCity", "otherCity", "vetAddress", "vetWebsite"):
        val = sanitize(data.get(key, ""))
        if len(val) > 200:
            return None, f"{key} must be under 200 characters."
        sanitized[key] = val

    return sanitized, None


def validate_newsletter_payload(data: dict) -> tuple[dict | None, str | None]:
    """Validate a double-purpose newsletter opt-in without storing extra profile data."""
    if not data or not isinstance(data, dict):
        return None, "No data provided."

    if data.get("company"):
        return None, "Spam detected."

    raw_email = data.get("email", "")
    email = raw_email.strip().lower() if isinstance(raw_email, str) else ""
    source = sanitize(data.get("source", ""))

    if not email:
        return None, "Email is required."
    if len(email) > MAX_EMAIL_LEN:
        return None, f"Email must be under {MAX_EMAIL_LEN} characters."
    if not EMAIL_REGEX.fullmatch(email):
        return None, "Invalid email format."
    if data.get("consent") is not True:
        return None, "Consent is required."
    if source not in ALLOWED_NEWSLETTER_SOURCES:
        return None, "Invalid source."
    if len(source) > MAX_NEWSLETTER_SOURCE_LEN:
        return None, f"Source must be under {MAX_NEWSLETTER_SOURCE_LEN} characters."

    return {"email": email, "source": source}, None


def validate_confirm_payload(data: dict) -> tuple[dict | None, str | None]:
    """Validate a community 'speaks English' confirmation (one-click, anonymous).

    Returns (sanitized_data, error_message). error_message is None on success.
    """
    if not data or not isinstance(data, dict):
        return None, "No data provided."

    # Honeypot
    if data.get("company"):
        return None, "Spam detected."

    raw_vet_name = data.get("vetName", "")
    raw_vet_city = data.get("vetCity", "")
    if SUSPICIOUS_CONFIRMATION_RE.search(str(raw_vet_name)) or SUSPICIOUS_CONFIRMATION_RE.search(str(raw_vet_city)):
        return None, "Invalid confirmation."

    vet_name = sanitize(raw_vet_name)
    if not vet_name:
        return None, "vetName is required."
    if len(vet_name) > 200:
        return None, "vetName must be under 200 characters."

    raw_vet_id = data.get("vetId")
    if not isinstance(raw_vet_id, str) or not raw_vet_id.strip():
        return None, "vetId is required."
    vet_id = raw_vet_id.strip()
    if len(vet_id) > MAX_VET_ID_LEN:
        return None, f"vetId must be {MAX_VET_ID_LEN} characters or fewer."
    if not VET_ID_REGEX.fullmatch(vet_id):
        return None, "vetId has an invalid format."
    canonical = ACTIVE_VETS.get(vet_id)
    if canonical is None or vet_id not in VALID_VET_IDS:
        return None, "vetId does not identify an active practice."

    vet_city = sanitize(raw_vet_city)
    canonical_name = sanitize(canonical["practice_name"])
    canonical_city = sanitize(canonical["city"])
    if vet_name != canonical_name or (vet_city and vet_city != canonical_city):
        return None, "Confirmation does not match the selected practice."

    return {
        "vetName": canonical_name,
        "vetId": vet_id,
        "vetCity": canonical_city[:100],
    }, None


def send_email(subject: str, body: str, reply_to: str | None = None) -> None:
    """Send a plain-text email to the directory admin over SMTP."""
    msg = MIMEMultipart()
    from_addr = os.getenv("FROM_EMAIL", SMTP_USER)
    msg["From"] = f"ESG Vet Directory <{from_addr}>"
    msg["To"] = RECIPIENT_EMAIL
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.attach(MIMEText(body, "plain"))

    server = smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=SMTP_TIMEOUT_SECONDS)
    try:
        server.starttls()
        server.login(SMTP_USER, SMTP_PASS)
        server.send_message(msg)
    finally:
        try:
            server.quit()
        except Exception:
            # A failed QUIT after acceptance must not trigger duplicate delivery.
            try:
                server.close()
            except Exception:
                pass


def append_newsletter_subscriber(sanitized: dict, path: str | Path | None = None) -> str:
    """Append a minimal, admin-managed opt-in record and avoid duplicate addresses."""
    target = Path(path or NEWSLETTER_LOG)
    try:
        record = {
            'date': sanitized.get('_date') or datetime.now(timezone.utc).isoformat(),
            'email': sanitized.get('email', ''), 'source': sanitized.get('source', ''),
            'consent': True,
        }
        if sanitized.get('submission_id'):
            record['submission_id'] = sanitized['submission_id']
        return append_record(target, record, ('email',))
    except Exception as error:
        logger.error("Failed to append newsletter subscriber: %s", type(error).__name__)
        return 'error'


@app.route("/api/contact", methods=["POST"])
@limiter.limit("5 per minute")  # Strict limit on contact form submissions
def contact():
    data = request.json

    # Validate and sanitize
    sanitized, error = validate_contact_payload(data)
    if error:
        return jsonify({"error": error}), 400

    name = sanitized["name"]
    email = sanitized["email"]
    topic = sanitized["topic"]
    message = sanitized["message"]

    subject = f"[ESG] {topic.upper()} - {name}"
    if len(subject) > MAX_SUBJECT_LEN:
        subject = subject[:MAX_SUBJECT_LEN]

    # Construct email body
    email_body = f"""
    New Contact Form Submission
    ---------------------------
    Name: {name}
    Email: {email}
    Topic: {topic}

    Message:
    {message}
    """

    # Add optional vet submission details
    if topic in {"submit_vet", "vet_owner"}:
        email_body += f"""
    --- Vet Submission Details ---
    Practice: {sanitized['vetName']}
    City: {sanitized.get('vetCity', '')} {sanitized.get('otherCity', '')}
    Address: {sanitized.get('vetAddress', '')}
    Website: {sanitized.get('vetWebsite', '')}
    """

    key = hashlib.sha256(json.dumps(sanitized, sort_keys=True).encode()).hexdigest()
    # Match the existing short-lived deduplication without suppressing future enquiries.
    key += ':' + datetime.now(timezone.utc).strftime('%Y-%m-%dT%H')
    return accept_submission('contact', key, sanitized, subject, email_body, email,
                             'Message received. Thank you.')


@app.route("/api/newsletter", methods=["POST"])
@limiter.limit("3 per minute")
def newsletter():
    """Record an explicit periodic-update opt-in and notify the admin."""
    sanitized, error = validate_newsletter_payload(request.json)
    if error:
        if error == "Spam detected.":
            return jsonify({"success": True})
        return jsonify({"error": error}), 400

    email = sanitized["email"]
    source = sanitized["source"]
    key = hashlib.sha256(email.encode()).hexdigest()
    return accept_submission(
        'newsletter', key, {**sanitized, 'consent': True}, '[ESG] NEWSLETTER SIGNUP',
        f'Periodic-update opt-in\nEmail: {email}\nSource: {source}\nConsent: explicit opt-in\n',
        email, 'Thanks for joining.')


# Compatibility projection for manual human review. SQLite retains the canonical
# pending evidence even if the projection is consumed by a maintenance workflow.
CONFIRMATIONS_LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "confirmations.jsonl")


def append_confirmation(sanitized: dict, path: str | Path | None = None) -> str:
    """Append one confirmation, deduplicating the same practice for one UTC day."""
    target = Path(path or CONFIRMATIONS_LOG)
    try:
        record = {
            "date": sanitized.get('_date') or datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            "vetId": sanitized.get("vetId", ""),
            "vetName": sanitized.get("vetName", ""),
            "vetCity": sanitized.get("vetCity", ""),
        }
        if sanitized.get('submission_id'):
            record['submission_id'] = sanitized['submission_id']
        return append_record(target, record, ('date', 'vetId'))
    except Exception as e:
        logger.error("Failed to append confirmation log: %s", type(e).__name__)
        return "failed"


def project_submission(store: SubmissionStore, row: dict) -> bool:
    """Finish restart-safe JSONL compatibility output before notifying humans."""
    if row['projected']:
        return True
    payload = json.loads(row['payload'])
    payload['submission_id'] = row['id']
    created = datetime.fromtimestamp(row['created_at'], timezone.utc)
    if row['kind'] == 'newsletter':
        payload['_date'] = created.isoformat()
        result = append_newsletter_subscriber(payload)
    else:
        payload['_date'] = created.strftime('%Y-%m-%d')
        result = append_confirmation(payload)
    if result not in ('created', 'duplicate', 'legacy_duplicate'):
        return False
    store.mark_projected(row['id'], legacy_duplicate=result == 'legacy_duplicate')
    return True


def deliver_notification(store: SubmissionStore, row: dict) -> None:
    if row['kind'] == 'confirmation' and not CONFIRMATION_EMAILS_ENABLED:
        return
    limit = MAX_CONFIRMATION_EMAILS_PER_HOUR if row['kind'] == 'confirmation' else MAX_PUBLIC_EMAILS_PER_HOUR
    claim = store.claim(row['id'], hourly_limit=limit,
                        lease_seconds=max(120, SMTP_TIMEOUT_SECONDS * 6))
    if claim is None:
        return
    try:
        if claim['reply_to']:
            send_email(claim['subject'], claim['body'], reply_to=claim['reply_to'])
        else:
            send_email(claim['subject'], claim['body'])
    except Exception as error:
        store.fail(claim['id'], claim['lease_token'])
        logger.warning('Notification deferred: id=%s error=%s', claim['id'], type(error).__name__)
        return
    if not store.finish(claim['id'], claim['lease_token']):
        logger.error('Notification completion lease lost: id=%s', claim['id'])


def accept_submission(kind, key, payload, subject, body, reply_to, success_message):
    store = SubmissionStore(SUBMISSION_DB)
    try:
        if not CONFIRMATION_EMAILS_ENABLED:
            store.suppress_confirmations()
        row = store.prepare(kind, key, payload, subject, body, reply_to,
                            notification_enabled=kind != 'confirmation' or CONFIRMATION_EMAILS_ENABLED)
        if not project_submission(store, row):
            raise OSError('Compatibility projection unavailable')
    except Exception as error:
        logger.error('Submission storage unavailable: kind=%s error=%s', kind, type(error).__name__)
        return jsonify({'error': 'Could not record your submission. Please try again later.'}), 503
    try:
        deliver_notification(store, row)
    except Exception as error:
        # The canonical record is committed; a later worker can recover its lease.
        logger.error('Notification pending recovery: id=%s error=%s', row['id'], type(error).__name__)
    return jsonify({'success': True, 'message': success_message})


def drain_notifications(limit=10):
    store = SubmissionStore(SUBMISSION_DB)
    if not CONFIRMATION_EMAILS_ENABLED:
        store.suppress_confirmations()
    for row in store.pending(limit, confirmations_enabled=CONFIRMATION_EMAILS_ENABLED):
        try:
            if project_submission(store, row):
                deliver_notification(store, row)
            else:
                store.defer_projection(row['id'])
        except Exception as error:
            if not row['projected']:
                store.defer_projection(row['id'])
            logger.error('Notification retry deferred: id=%s error=%s', row['id'], type(error).__name__)
    return store.counts()


@app.cli.command('retry-notifications')
@click.option('--limit', type=click.IntRange(1, 100), default=10, show_default=True)
@click.option('--dry-run', is_flag=True, help='Show counts without projecting or sending anything.')
def retry_notifications(limit, dry_run):
    """Retry a bounded batch; report counts only, never private submission data."""
    try:
        counts = SubmissionStore(SUBMISSION_DB).counts() if dry_run else drain_notifications(limit)
        click.echo(json.dumps(counts, sort_keys=True))
    except Exception as error:
        raise click.ClickException('Notification storage unavailable.') from error


@app.route("/api/confirm-vet", methods=["POST"])
@limiter.limit("3 per minute")
def confirm_vet():
    """Record a community confirmation that a practice speaks English (emails admin)."""
    sanitized, error = validate_confirm_payload(request.json)
    if error:
        # Don't tip off bots that the honeypot caught them.
        if error == "Spam detected.":
            return jsonify({"success": True})
        return jsonify({"error": error}), 400

    # A browser fetch from the live site or local dev server includes Origin.
    # Requiring it blocks the direct POST pattern used by the current bot burst.
    if request.headers.get("Origin") not in ALLOWED_ORIGINS:
        return jsonify({"error": "Invalid request origin."}), 403

    subject = f"[ESG] CONFIRM ENGLISH - {sanitized['vetName']}"[:MAX_SUBJECT_LEN]
    email_body = f"""
    Community confirmation: a visitor confirmed this practice speaks English.
    ---------------------------------------------------------------
    Practice: {sanitized['vetName']}
    City: {sanitized['vetCity']}
    Vet ID: {sanitized['vetId']}

    Pending human review: preserve this as untrusted community evidence.
    Do not change community_status, verification status, or last_scanned automatically.
    """
    key = sanitized['vetId'] + ':' + datetime.now(timezone.utc).strftime('%Y-%m-%d')
    return accept_submission('confirmation', key, sanitized, subject, email_body, None,
                             'Thanks for confirming!')


@app.route("/api/csp-report", methods=["POST"])
@limiter.limit("30 per minute")
def csp_report():
    """Accept bounded report-only CSP telemetry from browsers."""
    if request.content_length and request.content_length > MAX_CSP_REPORT_BYTES:
        return "", 413

    payload = request.get_json(silent=True, force=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid CSP report."}), 400

    report = payload.get("csp-report")
    if not isinstance(report, dict):
        return jsonify({"error": "Invalid CSP report."}), 400

    directive = sanitize_csp_text(
        report.get("effective-directive", report.get("violated-directive", "")),
        MAX_CSP_DIRECTIVE_LEN,
    )
    blocked_uri = sanitize_csp_uri(report.get("blocked-uri", ""))
    document_uri = sanitize_csp_uri(report.get("document-uri", ""))

    logger.warning(
        "CSP violation: directive=%s blocked=%s document=%s",
        directive,
        blocked_uri,
        document_uri,
    )
    return "", 204


@app.route("/api/health", methods=["GET"])
@limiter.exempt
def health():
    """Health check endpoint for monitoring."""
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
