import { hasPracticeLocation } from './mapCamera';
import type { Vet } from '../types/vet';

export function generateVetExampleSchema(vet: Vet) {
    return {
        "@type": "VeterinaryCare",
        "name": vet.practice_name,
        ...(vet.home_visits_only ? { areaServed: vet.city } : {
            address: {
                "@type": "PostalAddress",
                streetAddress: vet.address || "",
                addressLocality: vet.city,
                addressRegion: vet.district !== "Unknown" ? vet.district : "",
                addressCountry: "DE"
            }
        }),
        ...(hasPracticeLocation(vet) ? {
            geo: {
                "@type": "GeoCoordinates",
                latitude: vet.coordinates.lat,
                longitude: vet.coordinates.lng
            }
        } : {}),
        "url": vet.contact.website,
        "telephone": vet.contact.phone
    };
}

export function generateListingSchema(vets: Vet[], title: string, description: string) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": title,
        "description": description,
        "numberOfItems": vets.length,
        "itemListElement": vets.map((vet, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": generateVetExampleSchema(vet)
        }))
    };
}

export function generateArticleSchema(
    title: string,
    description: string,
    url: string,
    datePublished: string,
    dateModified: string = datePublished,
    imageUrl: string = "https://englishspeakinggermany.online/logo.png",
) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "image": imageUrl,
        "author": {
            "@type": "Organization",
            "name": "EnglishSpeakingVets Germany",
            "url": "https://englishspeakinggermany.online/"
        },
        "publisher": {
            "@type": "Organization",
            "name": "EnglishSpeakingVets Germany",
            "logo": {
                "@type": "ImageObject",
                "url": "https://englishspeakinggermany.online/logo.png"
            }
        },
        "datePublished": datePublished,
        "dateModified": dateModified,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        }
    };
}
