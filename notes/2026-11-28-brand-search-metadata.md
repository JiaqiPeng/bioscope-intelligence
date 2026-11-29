# Brand-search metadata correction — November 28

The editor reports that Google finds the publication for “bioscope intel” / “bioscopeintel” but no longer shows it prominently for “bioscope intelligence.” Search Console previously confirmed that the homepage is indexed. An average position of8 was reported for the broader “bioscope” filter and is not evidence of the exact brand query’s ranking. No ranking cause or recovery is established.

Verified defect: updateSearchMetadata computes descriptive route-specific titles but discards them and sets document.title to the same generic brand string on every route. Fixed assignment to use the computed title. Static shell uses the branded descriptive homepage title. Added homepage WebSite alternateName entries for the legitimate shorter name and domain, stable Organization/WebSite IDs and publisher relationship, and the full brand name in the homepage description and existing visible editorial sentence. No keyword lists, hidden branding or domain/route changes.

Google primary guidance reviewed: https://developers.google.com/search/docs/appearance/site-names and https://developers.google.com/search/docs/appearance/title-link . These changes clarify site identity and page titles; they do not guarantee indexing, ranking or recovery for a query.

Production prerender now asserts the descriptive title on every generated clean route and verifies the homepage brand schema and visible wording. Full production CI build and live HTTP verification required before reporting completion. Articles, dates, images, company/deal data and archive logic preserved.
