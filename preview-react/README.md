# IsolabellArt React storefront preview

This is a separate, non-transactional React/Vite prototype for visual review.

- Built independently from the production client bundle.
- Uses Framer Motion for section reveals, page transitions, scroll progress and subtle artwork movement.
- Uses demonstration catalogue data and remote demonstration photographs; these are not IsolabellArt catalogue records or original-work photographs.
- Cart and contact interactions are local only. No API, SQLite, Nostr, checkout, invoice, payment or customer data is connected.
- The preview is deployed to GitHub Pages at the repository project URL.

The original static prototype is preserved in `preview-static-backup/index.html`.

Before any production integration, replace demonstration images, titles, statuses and sample prices with verified catalogue content, then review all behavior against the live React application.