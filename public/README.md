# Stan Auto Center

A mobile-first website for Stan Auto Center, an auto garage in Nairobi, Kenya. The project is being built in stages, starting as a static HTML, CSS, and JavaScript site and growing into a Node.js application with persistent bookings.

## Current project status

The site is currently a static front end. It includes:

- A responsive landing page with About, Services, Testimonials, and Contact sections.
- Navigation links to the page sections and a JavaScript-powered mobile menu.
- Six service cards, currently written directly in `index.html`.
- A contact form with browser-native required-field and email checks.
- Local images, logos, and favicon files in `assets/` and `favicon/`.

The contact form is not connected to a server and does not save or send messages. The service cards are not yet generated from JavaScript or loaded from an API. Custom Kenyan phone validation, service-description modals, and booking fields are planned work.

## Technology

### In use

- HTML5 for the page structure and form.
- CSS3 for responsive styling, layout, and smooth scrolling.
- Vanilla JavaScript for the mobile navigation menu.

### Planned

- Node.js and Express for the HTTP server and API.
- SQLite, using `better-sqlite3`, for services, enquiries, and bookings.
- Node.js built-in test runner or another test framework for automated tests.

No frontend framework or build step is currently required.

## Project structure

```text
stanauto/
└── public/
    ├── README.md
    ├── index.html
    ├── script.js
    ├── styles.css
    ├── assets/
    │   ├── service and hero images
    │   ├── logo and social icons
    │   └── testimonial images
    └── favicon/
        └── favicon and web-app icons
```

In the planned Express setup, server code, database files, and environment configuration will live outside `public/`. Only files intended to be downloaded by website visitors should be placed in `public/`. Never put credentials, `.env` files, or the SQLite database there.

## Run the current site

There is no dependency installation or build command for the static site.

1. Clone the repository and open the cloned repository folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `public/index.html` in VS Code, then click **Go Live** in the status bar.
4. In your browser, go to (or paste into the address bar) `http://127.0.0.1:5500/public/index.html`.

This URL assumes Live Server is serving the repository root on its default port (`5500`). If it selects a different port, use that port in the URL. The Express server planned in Phase 2 will serve the `public/` directory.

## Responsive layout

The stylesheet uses a mobile-first layout with these breakpoints:

| Viewport width | Target |
| --- | --- |
| Base styles | Mobile |
| 768px and wider | Tablet |
| 1024px and wider | Desktop |

## Development roadmap

keep `main` deployable and use `dev` for ongoing work.

### Phase 0: Workspace setup

- Use a supported Node.js LTS release and VS Code.
- Keep the public website files in `public/`; keep future server and database code beside that folder, not inside it.
- Use Git with a stable `main` branch and a working `dev` branch.

### Phase 1: Frontend JavaScript

- Make the mobile menu an accessible control that opens and closes, including after a navigation link is selected.
- Make the "Book a Service" and "Our Services" calls to action navigate to their sections.
- Move service data into a JavaScript array and render all six cards from that data.
- Open a service-description modal from each card; support closing it with a close button and the keyboard.
- Add friendly client-side contact-form errors, including Kenyan mobile numbers in local (`07...` or `01...`) and international (`+254...`) formats.
- Keep error messages associated with their fields and usable with a keyboard and assistive technology.

Client-side validation improves feedback, but it is not a security boundary. The server must repeat all relevant validation in Phase 2.

**Done when:** all menu, section-navigation, card, modal, and validation interactions work on mobile and desktop. Test valid and invalid phone numbers, missing required values, and an invalid email.

### Phase 2: Node.js and Express

- Add a Node.js project manifest and an Express server at the repository root.
- Serve `public/` as static files.
- Add `GET /api/services` to return the service list as JSON.
- Add `POST /api/contact` to validate and accept general contact enquiries. At this stage it may return a successful response without persistent storage; persistence is added in Phase 3.
- Return appropriate HTTP status codes and clear validation errors. Do not trust browser-side validation.

**Done when:** running the server locally displays the site, `GET /api/services` returns JSON, and invalid contact data is rejected by the server.

### Phase 3: SQLite database

- Learn and use parameterized SQL for every value supplied by a user.
- Create database tables for:
  - `services`: service ID, name, description, and optional starting price.
  - `messages`: general contact enquiries and their creation time.
  - `bookings`: customer, service, vehicle, preferred date, message, status, and creation time.
- Seed the initial services. Keep the seed data in a reusable JSON file or a server-side module so it does not have to be maintained independently in both the browser and seed script.
- Change `GET /api/services` to read from SQLite.
- Change `POST /api/contact` to save validated enquiries to `messages`.
- Keep the database file outside `public/` and out of Git.

The booking table can be created in this phase, but a complete booking flow depends on the booking fields and API added in Phase 4.

**Done when:** services load from SQLite, and a valid contact enquiry is saved as a row in `messages`.

### Phase 4: Connect the frontend to the API

- Use `fetch()` to load the service list from `GET /api/services`.
- Submit the contact form to `POST /api/contact` without a page reload.
- Show clear loading, success, and error states.
- Add a separate booking flow with vehicle make/model and preferred date fields.
- Add `POST /api/bookings`, validate the booking on the server, save it to `bookings`, and return a confirmation reference.

Keeping enquiries and bookings as separate operations makes the API and database reflect what the customer actually submitted.

**Done when:** an enquiry or booking can be submitted without leaving the page, the user sees the correct outcome, and a booking is present in SQLite with a confirmation reference.

### Phase 5: Admin dashboard and authentication

- Build a protected `/admin` page for staff to view bookings and update their status (`new`, `confirmed`, or `completed`).
- Store password hashes, never plain-text passwords. Use a suitable password-hashing library such as `bcrypt`.
- Use server-managed sessions for the browser dashboard, with secure cookie settings (`HttpOnly`, `Secure` in production, and an appropriate `SameSite` policy).
- Protect every admin API route on the server; hiding the page in the frontend is not authorization.
- Plan protection against cross-site request forgery for state-changing session-authenticated requests.

**Done when:** staff can sign in and manage bookings, and requests to admin APIs without a valid session are refused.

### Phase 6: Hardening and quality

- Keep secrets in a root-level `.env` file, exclude it from Git, and provide a `.env.example` containing placeholder values only.
- Add `helmet` and rate limiting for public submission endpoints.
- Add a honeypot or another proportionate spam check.
- Test validation and API behavior, including invalid input, missing fields, and unauthorized admin requests.
- Handle errors centrally: return useful messages to users and log appropriate details on the server without exposing secrets or unnecessary customer data.
- Verify that the database and backups are not publicly served.

**Done when:** automated tests pass, secrets are not committed or served publicly, and a rapid burst of submissions is limited.

### Phase 7: Deployment

- Choose a host that supports the Node.js app and persistent storage appropriate for SQLite. Check the host's current storage and filesystem behavior before deploying.
- Configure secrets as host environment variables, not in source code.
- Store SQLite on persistent storage, schedule backups, and test that a backup can be restored.
- Connect the domain, enable HTTPS, and verify the site and API in production.
- Add a unique page title, meta description, Open Graph metadata, and the business's Google Business Profile.
- Set up uptime monitoring.

**Done when:** the live site can accept and persist a booking securely, HTTPS is active, and a database backup has been restored successfully in a test.

## Data and security principles

- Treat all browser input as untrusted and validate it on the server.
- Use parameterized SQL queries; never concatenate user input into SQL.
- Keep secrets, session configuration, and the SQLite database outside `public/`.
- Collect only the customer information the business needs and limit access to it.
- Test backups by restoring them; a backup that has never been restored is not verified.

## Git workflow

- Keep `main` stable and suitable for deployment.
- Develop and test changes on `dev` or a focused feature branch.
- Review the diff and run relevant checks before merging.
- Do not commit `.env`, database files, generated customer data, or credentials.
