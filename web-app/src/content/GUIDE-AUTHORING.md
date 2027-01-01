# Authoring a blog or guide article

Create one TSX file in `src/pages/` named, for example, `MyArticle.guide.tsx`. Start the file with a JSON listing block like this, then export the article component as its default export.

```tsx
/* @guide
{
    "url": "/guides/my-article",
    "title": "My article",
    "desc": "A short description for the Guides page.",
    "category": "New Pet",
    "topics": ["adoption", "dog"]
}
*/
```

Use `topics` to describe the article. More Guides uses those topics automatically. If the reader’s next step needs a different focus, add an optional `relatedTopics` list of topic names. It affects recommendations shown on this article only. See the Berlin booking guide for an example.

Choose a category from `guideSections.json` and a unique canonical URL under `/blog/` or `/guides/`. Existing redirect URLs are reserved. Use that same canonical URL in the page’s canonical tag and include the article’s real `dateModified` in its structured data for the sitemap. The development server and build discover the file. Its listing, route, related-guide eligibility, static page and sitemap entry follow automatically. New articles follow the existing editorial picks within their topic in URL order. An optional positive integer `order` sets an editorial position.

Use `ArticleLayout` for the reading column, masthead and sources rail. The layout automatically adds “More guides for expats” after the article body and selects up to four recommendations from the catalogue using the current route. Use `ArticleHeader` for the title and review information and `TableOfContents` for longer articles.

## Editorial checks

- Read the opening on a phone. Give the reader the answer and the exception that might change their next step. For transport, name the service and the fare that applies to the pet. For emergencies, place each clinic’s arrival instructions beside its own phone number.
- Check time-sensitive facts with the organisation responsible. Use the clinic for access, the operator for fares and the relevant professional or statutory source for medical, legal and fee claims. Put a descriptive source link beside the claim. Explain any uncertainty.
- Explain a German term the first time a reader needs it on a sign, bill or form. Keep useful local differences and the author’s own observations. Remove generic introductions and unsupported rankings. Only use personal anecdotes the author has supplied.
- Compare the headline, opening, catalogue card, search description and structured data. Keep the publication date, stable links, anchors and commercial disclosures. Change the review date only after checking the facts.
- At both widths, follow the key links and verify the phone and directions targets against the correct practice. Confirm that the opening still makes sense before the reader scrolls.

## Article layout and checks

Write headings, paragraphs and real lists in document order. Give a new subject a new paragraph. Most sections only need a heading and text. For sections that need more structure, use the classes in `src/components/guide-patterns.css`.

| Content | Pattern |
| --- | --- |
| Checklist or ordinary grouped entry | `guide-entry` on each list item |
| Source or next-step link with a description | `guide-resource` on the link, with the title in `strong` |
| Frequently asked question | `guide-faq` on native `details`, with the question in `summary` |
| Supporting note or comparison | `guide-note` or `guide-comparison` |
| Caution or urgent instruction | `guide-caution` or `guide-urgent`, with a visible heading explaining the warning |
| Prominent contact information | `guide-emphasis` |
| Main, secondary or urgent action | `guide-action`, `guide-secondary-action` or `guide-urgent-action` |
| Wide data table | `guide-table overflow-x-auto` on the wrapper, with a table caption and header cells |

For an advertising placement, use `AffiliateCallout` or `AffiliateBanner` and retain the disclosure. For a new design requirement, update the shared pattern and its browser check in the same change. Keep article-specific CSS for layout or data presentation.

From `web-app`, run `npm test`, `npm run build` and `npm run test:guide-design`. The browser check discovers articles from the Guides index, expands disclosures and checks colours, reading contrast, card styling, and reflow at 390 and 1440 px. It checks hover and focus on representative controls of each style on every page. Open the affected section at both widths to judge spacing and hierarchy.
