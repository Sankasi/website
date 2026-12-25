<p align="center"><img src="static/img/logo-256.png" width="96" alt="Sankasi OS logo"></p>

# Sankasi OS website

The public website for [Sankasi OS](https://sankasi.com), a calm, simple desktop operating system. Built with [Docusaurus](https://docusaurus.io/).

## Develop

Requires Node.js 22 or later.

```bash
npm ci
npm start        # local dev server at http://localhost:3000
npm run build    # static site in ./build
```

## Deploy

Every push to `main` is built by GitHub Actions and deployed to Cloudflare Pages (project `sankasi`). The deploy step runs only when the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set; otherwise the build still runs and the deploy is skipped.

## Contributing

Fixes are welcome. Please sign off your commits (`git commit -s`) under the [Developer Certificate of Origin](https://developercertificate.org/).

## Licence

The website code and content are licensed under the [Apache License 2.0](LICENSE). "Sankasi", "Sankasi OS" and the Sankasi logo are trademarks of Qiaben Healthcare Solutions Pvt. Ltd. and are not covered by that licence. See the [trademark policy](https://sankasi.com/docs/trademark).
