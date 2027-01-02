export interface Vet {
    id: string;
    canonical_listing_id?: string;
    practice_name: string;
    city: string;
    district: string;
    address: string;
    practice_focus?: string;
    emergency_arrival?: {
        other_clinic?: {
            instructions: string;
            phone_label: string;
            phone: string;
            campus_plan: string;
        };
        capacity_url?: string;
        day_clinic_address?: string;
        instructions: string;
        source_url: string;
    };
    after_hours_referral?: {
        instructions: string;
        service: string;
        phone: string;
        roster_url: string;
    };
    after_hours_registration?: {
        intake_hours: string;
        phone: string;
        source_url: string;
    };
    home_visits_only?: boolean;
    home_visit_source?: { url: string; checked_on: string };
    coordinates: {
        lat: number;
        lng: number;
    } | null;
    booking?: {
        checked_on: string;
        source_url: string;
        first_visit: string;
        action?: {
            kind: 'clinic' | 'request' | 'registration' | 'home' | 'email';
            url: string;
            label?: string;
        };
        preparation?: {
            label: string;
            url: string;
        };
    };
    contact: {
        phone_label?: string;
        routine_phone_only?: boolean;
        website: string | null;
        phone: string | null;
        google_maps?: string | null;
    };
    verification: {
        status: string;
        last_scanned: string;
        english_signals: string[];
        source_urls?: string[];
        directory_review?: {
            attested_on: string;
            source_note?: string;
            source_url?: string;
        };
        community_report?: {
            source_url: string;
            summary: string;
            reviewed_on: string;
        };
        evidence_type?: "official_website" | "government_source" | "practice_confirmed" | "community";
        emergency_services?: string;
    };
    community_status?: "Verified" | "Community Sourced" | "Pending" | "Unverified";
    pending_community_confirmations?: Array<{
        date: string;
        source: "site_button";
    }>;
}

export interface VetWithDistance extends Vet {
    distance?: number;
}
