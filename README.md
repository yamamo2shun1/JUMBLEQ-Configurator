# JUMBLEQ Configurator

This Next.js app configures JUMBLEQ routing, channel faders, input modes, and magnetic switches via Web MIDI. It exports a static site for [mixer.jumbleq.io/configurator/](https://mixer.jumbleq.io/configurator/).

The previous deployment at [configurator.jumbleq.io](https://configurator.jumbleq.io) is managed separately during migration.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

On Windows, after installing dependencies, double-click `Preview.cmd` to open the static site in your default browser. Keep the console window open while using the app. The launcher builds the site if the export is missing. After source changes, run `npm run build` again and restart the preview.

```bash
npm ci
npm run dev
```

Open [localhost:3000/configurator/](http://localhost:3000/configurator/) for development. To preview the static export, stop the development server and run

```bash
npm run build
npm start
```

The preview server listens at [127.0.0.1:3000/configurator/](http://127.0.0.1:3000/configurator/). Set `PORT` to change the preview port.

The Latin variable fonts for Geist and Geist Mono are bundled locally. See [their license](public/fonts/OFL.txt).

## Validation

```bash
npm test
npm run test:e2e
```

`npm test` runs the MIDI protocol and preset-processing unit tests, linting, and a production build for deployment.

`npm run test:e2e` builds the export and serves it on port 4173. Playwright uses Chromium and a simulated Web MIDI device to verify

- Subdirectory routing, images and social preview metadata
- Connection to JUMBLEQ and initial synchronization
- Setting changes, curve editing, and the EEPROM save command
- Automatic reconnection after USB disconnection
- Safe UF2 bootloader arming, cancellation, timeout, and reconnection
- Preset import and export

Install the browser used for E2E testing before running the tests for the first time:

```bash
npx playwright install chromium
```

Use `npm run test:all` to run all validation steps in sequence.

## Publish with the mixer site

`npm run build` generates `out/configurator/index.html` and all required assets. The path is set in `site.mjs` at build time. The optional `SITE_URL` environment variable overrides the origin for social preview images.

The [static build workflow](.github/workflows/static.yml) tests the app and uploads the contents of `out/` as the `jumbleq-configurator` artifact. It does not publish to GitHub Pages or update Deploy Now.

1. Build the Astro site in the JUMBLEQ repository.
2. Extract the tested artifact from the desired main-branch build into `Site/dist/` before uploading the Pages artifact. For local builds, copy `out/configurator/` to `Site/dist/configurator/`. Preserve the entire `_next/` directory.
3. Publish the combined site over HTTPS. Verify both `/configurator` and `/configurator/`, then check Web MIDI with a physical device. The browser may prompt for permission on the new origin.
4. Once the new site is live, update the product links and configure a redirect at the old host.
