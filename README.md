# VOYAGE CURATOR

A responsive, multi-page static travel discovery website covering Kerala, India and international destinations.

## Run locally

1. Extract the ZIP archive.
2. Open the `voyage-curator-complete` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. An internet connection is needed for Google Fonts and the remote Unsplash photographs.

No build tools, package installation, database or backend are required.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files and folders from this project to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

The site uses relative links and is suitable for deployment from the repository root.

## What's included

- `index.html` — main landing page
- `destination.html` — reusable destination detail page
- `style.css` — responsive visual design
- `script.js` — destination search, region filters, experience shortcuts and mobile navigation
- `destination.js` — destination guide content
- `404.html` — friendly not-found page
- `robots.txt` and `sitemap.xml` — basic search-engine discovery files
- `assets/favicon.svg` — site icon

## Before publishing

- Replace `hello@voyagecurator.example` in `index.html` with an email address you control. The current link opens the visitor's email app; it does not store or send enquiries through a server.
- Replace remote demo photographs with licensed images you have permission to use if required.
- Review destination details, seasonal guidance, local rules and opening information before presenting this as a live travel advisory service.
- Add your own domain in GitHub Pages settings if you own one.

## Important limitations

This is a static website. It has no user accounts, payment processing, live availability, booking engine, server-side form handling or database. Search and filters work in the browser. Destination content is bundled with the website.
