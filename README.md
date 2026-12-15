# Huemannwaymark Website

Professional static marketing site for **Huemannwaymark** and the **Whibe** mobile application. Built with React, TypeScript, Vite, React Router, and Lucide React.

## Development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Static output is written to `dist/`.

## Deployment

This is a client-side SPA. Configure your host to serve `index.html` for unknown routes.

### Netlify

1. Connect the repository or drag-and-drop the `dist` folder.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `public/_redirects` is included for SPA fallback.

### Cloudflare Pages

1. Build command: `npm run build`
2. Output directory: `dist`
3. Add a redirect rule: `/* /index.html 200` (Single Page Application).

### GitHub Pages (optional)

Set `base` in `vite.config.ts` if deploying to a subpath, run `npm run build`, and publish the `dist` folder via GitHub Actions or Pages.

### Custom server (nginx)

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Use HTTPS (required for Apple Developer enrollment and modern browsers). Point your domain DNS to your host and enable TLS.

## Content configuration

Edit `src/data/siteContent.ts` for contact details and shared copy before publishing.

## Pre-publish checklist

- Replace all `[PLACEHOLDER]` and `[YOUR-DOMAIN]` values
- Update `public/sitemap.xml` and `public/robots.txt` with your production domain
- Update Open Graph URL in `index.html`
- Run `npm run build` and verify all routes