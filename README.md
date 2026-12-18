# SeaTicket

**See the View. Feel the Vibe. Claim Your Seat.**

SeaTicket is a responsive front-end prototype for a Georgian football ticketing and loyalty experience. It lets fans explore match listings, choose a stadium section by atmosphere, adjust a group booking, and preview a mobile ticket with Seat & Vibe points.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Deployment

Every push to `main` builds the site with Vite and deploys `dist/` to GitHub Pages. The Vite configuration applies `/SeaTicket/` as the base path in GitHub Actions so project-page assets resolve correctly.

The public site URL is <https://saba14gg.github.io/SeaTicket/>.

If Pages has not been enabled for the repository yet, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow needs `pages: write` and `id-token: write` to publish.

## Prototype scope

- Interactive match and stadium section selection
- Active, Social, Family, and Premium vibe filters
- Ticket quantity and price/points estimates
- Simulated ticket preview and invite-link interaction
- Responsive layout for desktop and mobile

Payments, real-time seat inventory, live 3D seat views, QR validation, accounts, and club integrations are not connected. Match schedules, ticket prices, seat counts, and loyalty details shown here are illustrative.
