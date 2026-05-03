# Prompt: Vietnamese Mountain Tour Website

You are building a server-rendered website for a tourist company specialising in Vietnamese mountain region tours.

---

## Project Overview

- **Target audience:** Travellers aged 18–55, worldwide.
- **Languages:** Vietnamese and English (switchable at runtime via a cookie).
- **Visual theme:** Green palette inspired by Vietnam's tea fields and terraced rice fields.
- **Rendering approach:** Server-side rendering with EJS templates — no client-side framework.
- **Responsiveness:** Fully responsive and accessible on all screen sizes and devices.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Web framework | Express.js |
| Templating | EJS |
| Database | MongoDB + Mongoose |
| Styling | Plain CSS with custom properties |

---

## Backend Requirements

**Framework:** Node.js with Express.js

**Project structure:**

```
root/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── tourController.js
│   └── contactController.js
├── models/
│   ├── Tour.js
│   └── ContactMessage.js
├── routes/
│   ├── tours.js
│   └── contact.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── home.ejs
│   ├── tours.ejs
│   ├── tour-detail.ejs
│   ├── about.ejs
│   └── contact.ejs
├── public/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/
├── locales/
│   ├── en.json               # English translation strings
│   └── vi.json               # Vietnamese translation strings
├── app.js
└── .env
```

**Routes to implement:**

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Home page |
| GET | `/tours` | All tours listing |
| GET | `/tours/:id` | Single tour detail |
| GET | `/about` | About page |
| GET | `/contact` | Contact form |
| POST | `/contact` | Handle contact form submission |

**Middleware to include:**

- `express.static` for serving `public/`
- `express-ejs-layouts` or manual partials for shared layout
- Cookie parser for language preference
- A locale middleware that reads the `lang` cookie, loads the correct JSON file from `locales/`, and attaches a `t(key)` helper to `res.locals`
- Input validation and sanitisation on all POST routes

---

## Frontend Requirements (EJS + CSS)

**Templating:**
- All pages are `.ejs` files rendered server-side.
- Use `<%- include('partials/header') %>` and `<%- include('partials/footer') %>` in every page.
- The header partial must include the navigation bar and language switcher (EN / VI buttons that set a `lang` cookie and reload the page).

**Theme:**
- Define a green colour palette using CSS custom properties in `public/css/style.css`.
- Primary greens should evoke lush highlands — terraced rice fields, tea plantations, jungle canopy.
- Ensure sufficient contrast for accessibility (WCAG AA minimum).

**Pages to implement:**

| Page | Key content |
|------|-------------|
| Home | Hero banner, featured tours section, brief intro, call-to-action |
| Tours | Grid/list of all tours fetched from MongoDB, with name, image, price, and duration |
| Tour Detail | Full tour info: description, itinerary, price, booking prompt |
| About | Company story, team, values |
| Contact | Form with name, email, and message fields; server-side validation; success/error flash message |

---

## Internationalisation

- Store all user-facing strings as key-value pairs in `locales/en.json` and `locales/vi.json`.
- A middleware attaches `res.locals.t = (key) => locale[key]` before each request so every EJS view can use `<%= t('nav.tours') %>` without extra imports.
- The language switcher in the header sets a `lang` cookie (`en` or `vi`) and redirects back to the same page.

---

## Deployment

| Layer | Platform options |
|-------|-----------------|
| App server | Render, Railway, Heroku, AWS EC2 |
| Database | MongoDB Atlas |

- Set `MONGO_URI`, `PORT`, and `NODE_ENV=production` in the hosting platform's environment settings.
- Never commit `.env` to version control.
- Start command: `node app.js`

---

## Constraints & Best Practices

- No client-side framework — keep JavaScript in `public/js/main.js` minimal and focused on UI enhancements only.
- Keep route handlers thin — all business logic belongs in controllers.
- Use EJS partials for every repeated UI block (header, footer, tour card).
- Validate and sanitise all form inputs server-side before writing to the database.
- Use CSS custom properties for all theme colours — no magic hex values scattered through the stylesheet.