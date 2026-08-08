# SEO and System Theme Implementation Plan

Based on deep research into 2026 SEO best practices for digital agencies and static service websites, here is the plan to ensure Trillion Techies ranks effectively, displays beautifully on social media, and respects system device themes.

## User Review Required
Please review the proposed metadata details below. If you have specific descriptions or URLs you'd prefer, let me know!

## Open Questions
1. **Canonical Domain**: What is the final production URL for this website? (e.g., `https://www.trilliontechies.com`). I will use this as a placeholder for canonical tags and sitemap.
2. **Favicon**: I notice there's no `favicon.ico` in the `assets/logos/` folder. I will use `Main_logo-removebg-preview.png` to generate favicon tags, but let me know if you have a specific `.ico` file.

## Proposed Changes

### 1. `robots.txt` and `sitemap.xml`
- **[NEW]** `robots.txt`: Add a standard robots file allowing all crawlers but disallowing private/staging directories if any, and linking to the sitemap.
- **[NEW]** `sitemap.xml`: Create a static XML sitemap indexing all 5 public HTML pages with a recent `<lastmod>` date.

### 2. JSON-LD Structured Data
- **[MODIFY]** `js/components.js`: Inject a `ProfessionalService` JSON-LD schema dynamically into the `<head>`. This ensures Google's Knowledge Graph understands the business entity, services offered, and contact details instantly across all pages.

### 3. Page-Specific Meta Tags
I will update the `<head>` of all 5 HTML files (`index.html`, `about.html`, `services.html`, `process.html`, `contact.html`) to include:
- Unique, keyword-optimized `title` and `meta description` tags.
- `rel="canonical"` tags.
- `robots="index, follow"`.
- Open Graph (`og:title`, `og:image`, `og:type`, etc.) and Twitter Card tags.
- Comprehensive Favicon setup.

### 4. Device Default Theme Sync
- **[MODIFY]** `js/script.js`: Add an event listener for `(prefers-color-scheme)` to detect when a user changes their OS/device theme (e.g., from Light to Dark mode while the site is open) and immediately sync the website's theme to match the device.
- **[MODIFY]** Inline `<script>` in HTML files: Ensure the initial load prioritizes the device's default theme if no explicit manual preference was previously saved.

## Verification Plan

### Automated Tests
- No automated tests required for meta tags.

### Manual Verification
- We will inspect the DOM to ensure `og:image` and schema load correctly.
- We will test the theme toggle by changing the OS theme setting and observing the website updating in real-time.
