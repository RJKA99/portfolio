# Decisions

## 2026-11-27: Replace the React SPA with a static multi-page site

- **Decided by:** Robin (approved the plan in chat)
- **Reviewed:** yes
- **Context:** robinkarlsson.fi did not show up in Google because the React SPA shipped an empty HTML shell. Branch `seo/prerender` fixed that with build-time prerendering. At the same time a redesign was built as plain static HTML (Vite multi-page), in English and Finnish, with a separate page for companies.
- **Options:** (1) rebuild the redesign as React components on top of the prerender branch; (2) replace `client/` with the static redesign and keep the SEO pieces that still apply.
- **Choice:** (2). Static HTML is readable by search engines and AI crawlers without prerendering, so the React layer added work without adding anything.
- **Kept from seo/prerender:** removal of the broken Azure workflow, robots.txt allowing AI crawlers, immutable cache for /assets, canonical, Open Graph, Twitter card and JSON-LD per page (now per language), sitemap.xml (now with hreflang), llms.txt (rewritten for the new content).
- **Dropped:** the theme switcher, the contact form and its Vercel function `client/api/contact.ts` (the new site lists email instead). Root `api/` and `server/` are untouched; Vercel only builds `client/`.
- **Trade-off:** the contact-form endpoint goes away; anyone who relied on it uses email.
