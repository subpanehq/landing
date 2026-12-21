# subpane.com

Public source code for [Subpane](https://subpane.com) — an independent software studio building focused web tools.

## What's inside

- `/` — Studio landing page (products, statement, recent log, contact)
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service

Built with React, TypeScript, Vite, and Tailwind CSS.

## Local development

```sh
npm install
npm run dev
```

To build for production:

```sh
npm run build
npm run preview
```

## Docker

The included `Dockerfile`, `docker-compose.yml`, and `nginx.conf` serve the built static site with SPA routing fallback for `/privacy` and `/terms`.

```sh
docker compose up --build
```

For Cloudflare Pages or Netlify, `public/_redirects` handles the SPA fallback (`/* /index.html 200`).

## License

All rights reserved. This repository is public for reference only and is not licensed for reuse or redistribution.

## Contact

- Website: [subpane.com](https://subpane.com)
- Email: [hello@subpane.com](mailto:hello@subpane.com)
- Security: [security@subpane.com](mailto:security@subpane.com)
- GitHub: [github.com/subpanehq](https://github.com/subpanehq)

---

© 2026 Subpane
