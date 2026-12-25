# J N Wooden Box — Deployment, SEO & Form Backend Guide

## 1. Local Development & Production Build

```bash
npm install
npm run dev
npm run build
```

The production build outputs static files to `dist/`.

## 2. Connecting Your Real Domain

Before submitting the website to Google Search Console, replace `https://jnwoodenbox.com` with your actual live HTTPS domain in:

1. `index.html` (`<link rel="canonical" ... />`)
2. `public/robots.txt` (`Sitemap: ...`)
3. `public/sitemap.xml` (all `<loc>` entries)
4. `src/data/siteConfig.ts` (`SITE_URL`)

## 3. Google Search Console Verification

1. Open Google Search Console and add your domain or URL-prefix property.
2. Select the **HTML tag** verification method.
3. Copy the `content` value from the provided `<meta name="google-site-verification" ... />` tag.
4. Replace `REPLACE_WITH_YOUR_VERIFICATION_CODE` in `index.html`.
5. Redeploy the site and verify ownership in Search Console.
6. Submit `https://yourdomain.com/sitemap.xml` under **Sitemaps**.

Note: Building this project prepares the site for indexing; Google Search Console verification and crawling happen after deployment to a public domain.

## 4. SPA Routing Fallback

Because this project uses client-side routing (`react-router-dom`) for clean SEO URLs (`/machinery-packing-boxes`, `/plywood-boxes`, etc.), configure your host to serve `index.html` for non-file routes:

- **Netlify / Cloudflare Pages**: Already configured via `public/_redirects`.
- **Vercel**: Add a `vercel.json` with:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Nginx**:
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

For strongest crawlability of static product content, you may optionally run a pre-rendering step (such as `vite-ssg` or a headless pre-render build step) during CI/CD so raw HTML contains full page content before JavaScript executes.

## 5. Connecting a Real Quotation Form Backend

By default, the quotation form validates all required inputs and generates a **WhatsApp enquiry fallback** (`https://wa.me/918268470409?text=...`) containing the customer's exact box dimensions, weight, quantity, and location. It does **not** fake an email submission.

To receive enquiries directly by email or store them in a database:

1. Create a backend endpoint (e.g., Formspree, Web3Forms, or an Express + Nodemailer route `/api/enquiry`).
2. Add the endpoint URL as a Vite environment variable in `.env`:
   ```
   VITE_ENQUIRY_ENDPOINT="https://formspree.io/f/your-form-id"
   ```
3. In `src/components/QuotationForm.tsx`, inside `handleSubmit`, send a `POST` request with `FormData` (to support optional product image/drawing attachments) to `import.meta.env.VITE_ENQUIRY_ENDPOINT`, handle HTTP error responses cleanly, and keep the WhatsApp button as an instant secondary contact option.

## 6. Replacing Illustrative Images with Real Factory Photos

The initial images stored in `src/assets/images/` are representative industrial wooden box visuals generated for design layout and are explicitly labeled as illustrative references. Replace them with actual photographs of J N Wooden Box's workshop, packing boxes, and completed jobs as soon as available, updating the paths in `src/data/siteConfig.ts` and `src/data/products.ts`.
