import { Link } from 'react-router-dom';
import { trackAffiliateClick } from '../utils/analytics';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { Helmet } from 'react-helmet-async';
import { DirectoryMasthead } from '../components/DirectoryMasthead';
import './Guides.css';
import Footer from '../components/Footer';
import { GUIDE_CATALOG } from '../content/guideCatalog';

const blogPosts = GUIDE_CATALOG;

type BlogPost = (typeof blogPosts)[number];

function guideTitle(post: BlogPost) {
    return post.title.startsWith(post.emoji) ? post.title.slice(post.emoji.length).trimStart() : post.title;
}

const FEATURED_POST_URLS = [
    '/guides/pet-emergency-germany',
    '/blog/moving-to-germany-with-pet',
    '/blog/pet-friendly-apartments-germany',
];

const TOPIC_LINKS = [
    ['#start-here', 'Start here'],
    ['#emergency-vet-care', 'Emergency and vet care'],
    ['#moving-paperwork', 'Moving and paperwork'],
    ['#health-safety', 'Health and safety'],
    ['#everyday-life', 'Everyday life'],
    ['#new-pet-essentials', 'New pet essentials'],
];

const GUIDE_SECTION_DEFINITIONS = [
    {
        id: 'emergency-vet-care',
        title: 'Emergency and vet care',
        description: 'Know who to call, what to bring, and how German emergency and routine vet care works.',
        categories: ['Emergency', 'Vet Care'],
    },
    {
        id: 'moving-paperwork',
        title: 'Moving and paperwork',
        description: 'Handle entry rules, registration, insurance, fees, and the paperwork that follows a move.',
        categories: ['Bureaucracy', 'Report', 'Moving'],
    },
    {
        id: 'health-safety',
        title: 'Health and safety',
        description: 'Make informed decisions about prevention, medication, nutrition, tracking, and urgent warning signs.',
        categories: ['Health', 'Safety'],
    },
    {
        id: 'everyday-life',
        title: 'Everyday life',
        description: 'Navigate transport, housing, pet sitting, city rules, parks, and everyday etiquette.',
        categories: ['Living', 'City Living', 'Transport'],
    },
    {
        id: 'new-pet-essentials',
        title: 'New pet essentials',
        description: 'Start with a practical checklist for adoption, puppy care, and the first month at home.',
        categories: ['New Pet'],
    },
];

const blogPostByUrl = new Map(blogPosts.map((post) => [post.url, post]));
const FEATURED_POSTS = FEATURED_POST_URLS.map((url) => {
    const post = blogPostByUrl.get(url);

    if (!post) {
        throw new Error(`Missing featured Blog guide: ${url}`);
    }

    return post;
});
const featuredPostUrls = new Set(FEATURED_POST_URLS);
const GUIDE_SECTIONS = GUIDE_SECTION_DEFINITIONS.map((section) => ({
    ...section,
    posts: blogPosts.filter(
        (post) => !featuredPostUrls.has(post.url) && section.categories.includes(post.category),
    ),
}));
const ORDERED_BLOG_POSTS = [
    ...FEATURED_POSTS,
    ...GUIDE_SECTIONS.flatMap((section) => section.posts),
];
const orderedBlogPostUrls = new Set(ORDERED_BLOG_POSTS.map((post) => post.url));

if (
    ORDERED_BLOG_POSTS.length !== blogPosts.length
    || orderedBlogPostUrls.size !== blogPosts.length
) {
    throw new Error('Every Blog guide must appear exactly once in the task-based hierarchy.');
}

const BLOG_URL = 'https://englishspeakinggermany.online/blog';
const BLOG_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: BLOG_URL,
    name: 'Expat Pet Guides for Germany',
    description: 'English-language guides on pet ownership in Germany: vet costs, insurance, emergencies, adoption, and bureaucracy.',
    publisher: {
        '@type': 'Organization',
        name: 'EnglishSpeakingVets',
        url: 'https://englishspeakinggermany.online',
        logo: 'https://englishspeakinggermany.online/logo.png',
        description: 'Community-verified directory of English-speaking veterinarians in Germany for expats and international residents.',
    },
    mainEntity: {
        '@type': 'ItemList',
        numberOfItems: ORDERED_BLOG_POSTS.length,
        itemListElement: ORDERED_BLOG_POSTS.map((post, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'Article',
                name: guideTitle(post),
                description: post.desc,
                url: `https://englishspeakinggermany.online${post.url}`,
            },
        })),
    },
};

function GuideLink({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
    return (
        <Link to={post.url} data-guide-url={post.url} className="guide-link">
            {featured && <span className="guide-category">{post.category}</span>}
            <h3>{guideTitle(post)}</h3>
            <p>{post.desc}</p>
            <span className="guide-arrow" aria-hidden="true">→</span>
        </Link>
    );
}

export default function Blog() {
    return (
        <div className="guides-page min-h-screen bg-white font-sans text-primary">
            <Helmet>
                <title>Expat Dog & Cat Guides Germany | EnglishSpeakingVets</title>
                <meta name="description" content="Essential guides for pet owners in Germany. Dog tax, public transport rules, finding apartments, and EU pet passports explained for expats." />
                <link rel="canonical" href="https://englishspeakinggermany.online/blog" />
                <script type="application/ld+json">
                    {JSON.stringify(BLOG_SCHEMA)}
                </script>
                <meta property="og:title" content="Expat Dog & Cat Guides Germany | EnglishSpeakingVets" />
                <meta property="og:description" content="Essential guides for pet owners in Germany. Dog tax, public transport rules, finding apartments, and EU pet passports explained for expats." />
                <meta property="og:url" content="https://englishspeakinggermany.online/blog" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>

            <DirectoryMasthead />
            <main className="guides-frame" aria-labelledby="guides-title">
                <header className="guides-hero">
                    <div className="guides-hero-copy">
                        <p className="directory-kicker">{blogPosts.length} pet owner guides</p>
                        <h1 id="guides-title">Life in Germany with Pets</h1>
                        <p>Practical guides for emergencies, moving, paperwork, health, and daily life with a dog or cat in Germany.</p>
                    </div>
                    <div className="guides-hero-photo">
                        <img src="/images/cat-hero-480.webp"
                            srcSet="/images/cat-hero-480.webp 480w, /images/cat-hero-768.webp 768w, /images/cat-hero-1024.webp 1024w"
                            sizes="(min-width: 1200px) 456px, (min-width: 700px) 38vw, calc(100vw - 32px)"
                            width="480" height="480" fetchPriority="high" alt="" />
                    </div>
                </header>

                <div className="guides-layout">
                    <nav aria-label="Guide topics" className="guides-topics">
                        <h2>Browse by topic</h2>
                        <ul>
                            {TOPIC_LINKS.map(([href, label]) => (
                                <li key={href}><a href={href}>{label}</a></li>
                            ))}
                        </ul>
                    </nav>
                    <div className="guides-catalogue">
                        <section id="start-here" aria-labelledby="featured-title">
                            <h2 id="featured-title">Start here</h2>
                            <ul className="guides-featured">
                                {FEATURED_POSTS.map(post => (
                                    <li key={post.url}><GuideLink post={post} featured /></li>
                                ))}
                            </ul>
                        </section>

                        {GUIDE_SECTIONS.map(section => (
                            <section key={section.id} id={section.id} aria-labelledby={section.id + '-title'}>
                                <h2 id={section.id + '-title'}>{section.title}</h2>
                                <p className="guides-section-intro">{section.description}</p>
                                <ul className="guides-rows">
                                    {section.posts.map(post => <li key={post.url}><GuideLink post={post} /></li>)}
                                </ul>
                            </section>
                        ))}

                        <section aria-label="Editorial standards" className="guides-standards">
                            <h2>How we review guides</h2>
                            <p>We use official German sources, practical context for international pet owners, and periodic freshness checks. We label community reports and commercial links separately.</p>
                            <Link to="/quality-promise">Read our Quality Promise</Link>
                        </section>

                        <a href={AFFILIATE_LINKS.figo.blogHubBanner}
                            onClick={() => trackAffiliateClick('Figo', 'Blog_Banner')}
                            target="_blank" rel="noopener noreferrer sponsored"
                            data-testid="sponsored-partner" className="guides-sponsor">
                            <p className="guide-category">Sponsored partner</p>
                            <h2>Explore Figo Pet Health Insurance</h2>
                            <p>Review Figo’s pet health insurance options, then compare the policy terms, exclusions, and price before choosing.</p>
                            <span>Get Your Quote <span aria-hidden="true">↗</span></span>
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
