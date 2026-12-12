# IsolabellArt storefront preview

This directory contains an isolated, static visual prototype for reviewing the IsolabellArt storefront direction.

## What is included
- Light Atelier palette: ivory, charcoal, copper and muted stone.
- Homepage with **Selected artwork** before **Paintings Available**.
- Responsive painting grid with available/archive filters.
- Demo artwork detail, local-only cart interaction, About and Commissions pages.
- Reduced-motion support and keyboard-accessible navigation.

## Important boundaries
- All artwork panels are CSS illustrations, not photographs of real paintings.
- Titles, sample prices and catalogue statuses are placeholders.
- No production API, SQLite database, customer data, Nostr login, invoice, checkout or payment provider is used.
- The form and cart are local demonstration interactions only.
- This preview does not alter the production application.

The prototype is served as a GitHub Pages artifact by the dedicated workflow. It is not deployed to the production server.

## First-time GitHub Pages setup

The repository currently has no Pages site. The workflow cannot create one because the connected GitHub integration does not have repository-administration permission.

A repository administrator must enable it once:
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Return to **Actions → Storefront visual preview** and rerun the latest failed run.

After that, pushes to this preview branch update the Pages preview automatically. This setup does not deploy the production shop.
