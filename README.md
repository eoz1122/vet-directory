# EnglishSpeakingVets - Vet Directory for Expats in Germany

A comprehensive directory of English-speaking veterinarians across Germany, built with React, TypeScript, and Vite.

## 🚀 Quick Start

### Prerequisites

- Node.js 22.12+
- npm or yarn

### Local Development

1. Clone the repository:

```bash
git clone https://github.com/eoz1122/vet-directory.git
cd vet-directory/web-app
```

1. Create `.env` file:

```bash
cp .env.example .env
```

1. Add your Google Maps API key to `.env`:

```env
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

1. Install dependencies:

```bash
npm install --legacy-peer-deps
```

1. Run development server:

```bash
npm run dev
```

Visit `http://localhost:5173`

## 📦 Production Build

```bash
npm run build
```

The built files will be in the `dist/` folder.

## 🌐 VPS Deployment

Obtain rollout approval for the exact revision. Follow the [VPS release and rollback runbook](deploy/security-rollout.md) in that revision, starting with its candidate-specific cutover plan when present.

The runbook specifies how to publish to the isolated `public-site/` root with the required permissions. Verify the served release ID and API health before recording success. If the switch fails, follow the rollback procedure to recover a compatible frontend and API.

## 🔑 Google Maps API Key

This project requires a Google Maps API key for the location search feature.

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Maps JavaScript API** and **Places API**
4. Create credentials (API Key)
5. Restrict the key to your domain for security

## 📁 Project Structure

```text
/
├── web-app/                # React/Vite Web Application
│   ├── src/                # Source code
│   └── dist/               # Production build
├── scripts/                # Python Utilities
│   ├── ingestion/          # Scripts for adding new data (e.g., ingest_vets.py)
│   ├── maintenance/        # Reviewed operational maintenance workflows
│   ├── analysis/           # Analysis tools
│   └── legacy/             # Old scripts
├── data/
│   ├── input/              # Input CSVs for ingestion
│   ├── processing/         # Intermediate processing files
│   └── archive/            # Archived source files
├── docs/                   # Documentation
└── requirements.txt        # Python dependencies
```

### Data Management

- **Ingestion**: Place new CSV files in `data/input/`. Run `python scripts/ingestion/ingest_vets.py` to merge them into `web-app/src/data/vets.json`. Permanently ineligible businesses are recorded in `data/excluded_practices.json`. The importer checks their names, IDs, website hosts and Google place IDs before merging.
- **Confirmations** can be previewed offline from the repo root with `python3 scripts/maintenance/sweep_confirmations.py --dry-run --input FILE`. For a remote preview or import, use the dedicated key and follow the [confirmation handoff procedure](api/notification-reliability.md#importing-confirmations-for-human-review). A successful catalog update preserves the previous version at `web-app/src/data/vets.json.bak`.
- **Maintenance tests**: Run `api/venv/bin/python -m pytest -q scripts/maintenance` before using a maintenance workflow.

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Google Maps API** - Location search
- **React Helmet Async** - SEO meta tags

## 📊 Features

- 100+ verified English-speaking vets across Germany
- City-specific landing pages (Berlin, Hamburg, Frankfurt)
- Location-based search with Google Maps
- 4 SEO-optimized blog posts
- Contact form with topic routing
- Mobile-responsive design
- GDPR-compliant (Impressum, Privacy Policy)
- Google Analytics integration

## ⚠️ Security Note

**Never commit `.env` files to git!**

The `.env` file contains sensitive API keys and should only exist on your local machine and production server.

## 📝 License

© 2025 EnglishSpeakingVets. All rights reserved.
