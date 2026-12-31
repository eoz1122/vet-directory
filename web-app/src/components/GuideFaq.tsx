import { Helmet } from 'react-helmet-async';

interface GuideFaqProps {
    items: readonly { question: string; answer: string }[];
}

export default function GuideFaq({ items }: GuideFaqProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
    };

    return (
        <section aria-labelledby="faq">
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <h2 id="faq" className="text-2xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                Frequently asked questions
            </h2>
            <div className="space-y-4 my-8 not-prose">
                {items.map(({ question, answer }) => (
                    <details key={question} className="guide-faq group">
                        <summary className="font-bold text-primary cursor-pointer list-none flex justify-between items-center gap-4">
                            {question}
                            <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45 shrink-0">+</span>
                        </summary>
                        <p className="text-primary/70 text-sm mt-3 leading-relaxed">{answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
