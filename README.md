# BuyNest — free static starter

This is a starter affiliate-catalog website. It has no inventory, cart, checkout, payment collection, or backend.

## Files
- `index.html` — homepage and layout
- `styles.css` — responsive styling
- `products.js` — sample product data (replace before launch)
- `app.js` — search, category filters, safe outbound links, click console log
- policy pages — starter copy that you must review and customize

## Run locally
Open `index.html` in a browser. For a more reliable local preview, use VS Code with the free Live Server extension.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new **public** repository named `buynest` (or another name).
3. Upload all files from this folder to the repository root. Keep the filenames and folder structure.
4. In the repository, open **Settings → Pages**.
5. Under build/deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. The URL will look like `https://YOUR-USERNAME.github.io/REPOSITORY/`.
7. Test on mobile and desktop, and verify every link.

GitHub may change its UI; follow the current Pages instructions shown in your repository.

## Before you publish
- Replace every sample product and `https://example.com` URL in `products.js`.
- Only use affiliate links issued to you by a program you have joined and been approved for.
- Confirm program rules about product images, price display, link attributes, disclosures, and required traffic.
- Replace the contact email placeholder.
- Review privacy and affiliate-disclosure pages for your actual setup and applicable law.
- Do not imply BuyNest itself sells or ships products.
- Confirm product details and price with the retailer; avoid stale or unsupported claims.
- Add analytics only after reviewing consent/privacy requirements.

## Editing a product
In `products.js`, copy one object and change `name`, `category`, `retailer`, `price`, `emoji`, and `url`.
Allowed categories currently used by filters: `Electronics`, `Home`, `Fashion`, `Beauty`, `Sports`.
