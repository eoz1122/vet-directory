import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { cityBookingGuide } from '../content/guideTopics';
import { generateArticleSchema } from '../utils/schema';
import ArticleCover from './ArticleCover';
import ArticleHeader from './ArticleHeader';
import ArticleLayout from './ArticleLayout';
import TableOfContents from './TableOfContents';

interface BookingGuideProps {
    city: string;
    image: string;
    alt: string;
    updated: string;
    intro: ReactNode;
    sections: { id: string; label: string; content: ReactNode }[];
}

export default function CityBookingGuide({ city, image, alt, updated, intro, sections }: BookingGuideProps) {
    const guide = cityBookingGuide(city);
    if (!guide) throw new Error('Missing booking guide for ' + city);
    const url = 'https://englishspeakinggermany.online' + guide.url;
    const coverUrl = 'https://englishspeakinggermany.online/images/' + image + '-1024.webp';
    const schema = generateArticleSchema(guide.title, guide.desc, url, '2026-11-09', updated, coverUrl);
    const reviewDate = new Date(updated).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    });

    return (
        <ArticleLayout>
            <Helmet>
                <title>{guide.title}</title>
                <meta name="description" content={guide.desc} />
                <meta property="og:title" content={guide.title} />
                <meta property="og:description" content={guide.desc} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content={coverUrl} />
                <meta property="og:url" content={url} />
                <link rel="canonical" href={url} />
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <div className="article-content">
                <ArticleHeader eyebrow={city + ' booking guide'} title={guide.title} review={'Booking details checked ' + reviewDate} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <div id="quick-answer" className="scroll-mt-24">
                        <p>{intro}</p>
                        <Link className="guide-secondary-action mt-4 font-bold" to={'/vets/' + city.toLowerCase()}>
                            Browse all {city} listings
                        </Link>
                    </div>
                    <ArticleCover image={image} alt={alt} />
                    <TableOfContents items={sections} />
                    {sections.map(({ id, label, content }) => (
                        <section key={id} id={id} className="scroll-mt-24">
                            <h2>{label}</h2>
                            {content}
                        </section>
                    ))}
                    <Link to="/contact?topic=submit_vet" className="guide-secondary-action mt-6 text-sm font-bold">
                        Submit an English-speaking vet
                    </Link>
                </div>
            </div>
        </ArticleLayout>
    );
}
