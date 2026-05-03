# Vietnamese Mountain Tour Website — Instructions

## Instructions — Vietnamese Mountain Tour Website

1. Project setup

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

2. Environment configuration

Create a `.env` file in the project root with:

```
MONGO_URI=<your-mongodb-connection-string>
PORT=5000
```

Ensure MongoDB is running locally or use a cloud instance (MongoDB Atlas).

3. Project structure

The code follows an MVC layout:

```
config/         # Database connection
controllers/    # Route handlers / business logic
models/         # Mongoose schemas
routes/         # Express routes
views/          # EJS templates
  partials/     # Header, footer, shared components
public/         # Static assets (css, js, images)
app.js          # Application entry point
.env            # Environment variables (not committed)
```

4. Running the application

Start in development:

```bash
npm run dev
```

Or run directly:

```bash
node app.js
```

Open the site at: http://localhost:5000

5. Architecture overview

- Backend: Node.js + Express for routing and controllers.
- Database: MongoDB with Mongoose for schemas and data access.
- Frontend: Server-side rendered EJS templates; dynamic data passed from controllers to views.
- Static assets: Served from `public/`.

6. Key features

- Browse available mountain tours.
- View tour details and itineraries.
- Responsive layout and basic navigation.
- Server-side rendering with reusable EJS partials.

7. Deployment

- Configure environment variables on the host (MONGO_URI, PORT).
- Use a production-ready MongoDB (Atlas).
- Suggested platforms: Render, Railway, Heroku, DigitalOcean, AWS.

8. Testing checklist

- Verify all routes load and render correctly.
- Confirm dynamic pages display expected data.
- Test form submissions (if present).
- Check responsive behavior on mobile and desktop.
- Cross-browser sanity check.

9. Best practices

- Keep business logic in controllers, not routes.
- Use EJS partials for reusable UI elements.
- Validate and sanitize user input.
- Do not commit `.env` or secrets to source control.
- Add logging and error handling for production readiness.

10. Quick troubleshooting

- MongoDB connection errors: verify `MONGO_URI` and that the DB is reachable.
- View rendering issues: check controller data passed to EJS templates.
- Port conflicts: ensure `PORT` is available or change it in `.env`.

If you want, I can also add a short `README.md` and sample `.env.example`.

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

---

## 2. Environment Configuration

Create a `.env` file in the root directory:

```env
MONGO_URI=<your-mongodb-connection-string>
PORT=5000
NODE_ENV=development
```

> Make sure MongoDB is running locally or use a cloud service like [MongoDB Atlas](https://www.mongodb.com/atlas).

---

## 3. Project Structure

```
root/
├── config/
│   └── db.js                 # MongoDB connection setup
├── controllers/
│   ├── tourController.js     # Tour page logic
│   └── contactController.js  # Contact form logic
├── models/
│   ├── Tour.js               # Mongoose schema for tours
│   └── ContactMessage.js     # Mongoose schema for contact submissions
├── routes/
│   ├── tours.js              # Tour routes
│   └── contact.js            # Contact form routes
├── views/
│   ├── partials/
│   │   ├── header.ejs        # Shared header (nav, language switcher)
│   │   └── footer.ejs        # Shared footer
│   ├── home.ejs
│   ├── tours.ejs
│   ├── tour-detail.ejs
│   ├── about.ejs
│   └── contact.ejs
├── public/
│   ├── css/
│   │   └── style.css         # Global styles and green theme variables
│   ├── js/
│   │   └── main.js           # Client-side JS (language switcher, etc.)
│   └── images/
├── app.js                    # Main application entry point
└── .env
```

---

## 4. Running the Application

```bash
# Development (with auto-restart via nodemon)
npm run dev

# Production
node app.js
```

Access the application at: `http://localhost:5000`

---

## 5. Application Architecture

### Backend — Node.js + Express

- Routes in `routes/` map URLs to controller functions.
- Controllers in `controllers/` handle request logic and pass data to views.
- `app.js` sets up Express, registers middleware, and mounts all routes.

### Templating — EJS

- Views in `views/` are `.ejs` files rendered server-side.
- Reusable components (header, footer) live in `views/partials/` and are included with:
  ```ejs
  <%- include('partials/header') %>
  ```
- Data is passed from controllers to templates via:
  ```js
  res.render('home', { tours, locale });
  ```

### Database — MongoDB + Mongoose

- Mongoose schemas in `models/` define data shape and validation rules.
- The database connection is initialised in `config/db.js` and called once on startup in `app.js`.

### Static Files

- CSS, JS, and images are served from `public/` via `express.static`.
- The green theme is defined using CSS custom properties in `public/css/style.css`.

---

## 6. Key Routes

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Home page |
| GET | `/tours` | All tours listing |
| GET | `/tours/:id` | Single tour detail |
| GET | `/about` | About page |
| GET | `/contact` | Contact form |
| POST | `/contact` | Submit contact form |

---

## 7. Language Switching

Language preference is stored in a cookie. A switcher in the header sets the locale and reloads the current page.

- Translation strings are kept in `locales/en.json` and `locales/vi.json`.
- A middleware reads the cookie and attaches a `t(key)` helper to `res.locals` so every EJS view can call `<%= t('nav.home') %>` without extra setup.

---

## 8. Deployment

1. Set environment variables (`MONGO_URI`, `PORT`, `NODE_ENV=production`) in your hosting platform's dashboard.
2. Use a production MongoDB database (MongoDB Atlas recommended).
3. Deploy using services such as **Render**, **Railway**, or **AWS EC2 / VPS**.

Start command for hosting platforms:

```bash
node app.js
```

---

## 9. Testing Checklist

Before each deployment, verify:

- [ ] All routes load correctly and return the right view
- [ ] Pages render with real data from MongoDB
- [ ] Contact form submits and saves to the database
- [ ] Language switcher toggles between English and Vietnamese
- [ ] Website is responsive on mobile and desktop
- [ ] Works across major browsers (Chrome, Firefox, Safari, Edge)

---

## 10. Best Practices

- Keep routes thin — move all logic into controllers.
- Use EJS partials for every repeated UI element (header, footer, tour cards).
- Validate and sanitise all form inputs on the server before saving to the database.
- Never commit `.env` — add it to `.gitignore`.
- Serve compressed static assets in production using the `compression` middleware.