# TechStore

TechStore is a responsive storefront landing page for browsing a small collection of everyday technology products. It is built with HTML, CSS, Bootstrap, and vanilla JavaScript, with no build step or application framework.

## Features

- Responsive navigation and page sections for products, store information, testimonials, and contact.
- Product cards with accessible basket feedback. The item count is held in memory for the current page session; checkout and payment are not implemented.
- Contact form with required-field and email validation. Submissions are handled in the browser and are **not sent** to an email address or server.
- Keyboard focus styling, a skip link, screen-reader announcements, and reduced-motion support.
- Product photography loaded from Unsplash and Bootstrap assets loaded from jsDelivr.

## Technologies

- HTML5
- CSS3
- Bootstrap 5.3.7 (CDN)
- Vanilla JavaScript

## Project structure

```text
responsive-webpage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally

No package installation or compilation is required. From the project directory, either open `index.html` in a browser or start a local static server:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>. In VS Code, the Live Server extension is another option. The Bootstrap stylesheet and script, and the product photos, are remote assets; an internet connection is needed to load them.

## Screenshots

Add screenshots to a `screenshots/` directory and replace these placeholders when captures are available:

| View | Screenshot |
| --- | --- |
| Desktop | `screenshots/desktop.png` |
| Mobile | `screenshots/mobile.png` |

## Future improvements

- Connect the contact form to a real submission service, with appropriate privacy and spam protections.
- Add a persistent cart and a checkout flow backed by a suitable service.
- Add product search, category filters, and detailed product pages.
- Store optimized product images locally or use a managed image service.
- Capture and add desktop and mobile screenshots.

## Author

The repository README and Git commit history identify the author as **Mehret Araya**. The commit history uses `mehretaraya499@gmail.com`, which is also the contact email in the original project README. The repository is associated with [Mehret-araya on GitHub](https://github.com/Mehret-araya).

The original README also described this project as part of a Saiket Systems internship; that attribution is retained here only as project-provided background and has not been independently verified.
