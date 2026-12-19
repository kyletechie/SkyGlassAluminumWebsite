# Sky Glass and Aluminum Service Website

A responsive business website built with HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), and a small Node.js static-file server. No npm packages are required.

## Requirements

- Node.js 18 or newer
- A modern browser
- Internet connection for Tailwind CDN and Google Fonts (the site CSS and local project photos are included)

## Run locally

1. Extract `sky-glass-aluminum-website.zip`.
2. Open a terminal in the extracted `sky-glass-aluminum-website` folder.
3. Run:

   ```bash
   npm start
   ```

4. Visit **http://localhost:3000** in your browser.
5. Stop the server with `Ctrl + C`.

You can also run `node server.js` directly.

## Project structure

```text
sky-glass-aluminum-website/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── styles.css
    ├── script.js
    └── images/
        ├── kitchen-cabinet-installation.webp
        ├── cabinet-interior-detail.webp
        └── corner-kitchen-cabinets.webp
```

## Included functionality

- Responsive navigation with a mobile menu
- Service overview and project gallery
- Click-to-enlarge project photos
- Phone, email, Facebook, and directions links
- Estimate inquiry form that prepares an email using the visitor's email app

## Before publishing

- Confirm the displayed contact names, phone numbers, email, Facebook page, and shop address.
- The inquiry form uses `mailto:`; it does not save submissions to a database or send email in the background. For a server-side inquiry system, configure an email provider and credentials.
- Tailwind CSS and Google Fonts load from their CDNs. For a fully offline deployment, replace the CDN dependency with locally hosted assets.
- Deploy the `public` folder behind a Node.js host that can run `node server.js`, or use any static host for the contents of `public`.
