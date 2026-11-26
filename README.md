# Hirewell – Freelancer Booking Portal (React)

A production-style booking app: sign in, browse a catalog of freelancers, then create, edit, and cancel bookings. Built with React 18 and Vite, deployed as a static site.

**Live demo:** `https://hirewell-react.vercel.app`  ·  ![Screenshot](screenshot.png)

## Feature highlights

- **Authentication simulation:** signup, login, logout, form validation, protected routes
- **Interactive catalog:** live search, category and rate filters, sorting
- **Full CRUD:** create bookings from the catalog, read them in "My bookings", update date/hours/notes, delete by cancelling
- **Status workflow:** pending → confirmed → completed
- **Persistent state:** a `useLocalStorage` hook keeps users, session and bookings across refreshes
- **Accessible:** keyboard focus styles, labelled form fields, native `<dialog>`, light/dark theme, reduced-motion support

> Auth is a client-side simulation. Passwords sit in `localStorage` and are not secure; a real app needs a backend.

## Architecture

```mermaid
flowchart TD
    M[main.jsx] --> A[App.jsx<br/>state + CRUD + routing guard]
    A --> H1[useLocalStorage]
    A --> H2[useHash router]
    A --> AU[Auth]
    A --> C[Catalog]
    A --> B[Bookings]
    A --> D[BookingDialog]
    C -->|onBook| D
    B -->|onEdit| D
    D -->|onSave| A
    B -->|onStatus / onDelete| A
    H1 --> LS[(localStorage<br/>hw_users, hw_session, hw_bookings)]
    C --> DATA[data.js: freelancer catalog]
```

```mermaid
stateDiagram-v2
    [*] --> pending: Create
    pending --> confirmed
    confirmed --> completed
    pending --> [*]: Cancel
    confirmed --> [*]: Cancel
    completed --> [*]: Cancel
```

## Project structure

```
src/
  main.jsx            entry point
  App.jsx             app state, CRUD handlers, protected routes
  hooks.js            useLocalStorage, useHash
  data.js             seed catalog
  styles.css          design tokens + styles
  components/         Auth, Catalog, Bookings, BookingDialog
```

## Setup

```bash
git clone https://github.com/<your-username>/hirewell-react.git
cd hirewell-react
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy

- **Vercel:** import the repo (preset: Vite). Build `npm run build`, output `dist`.
- **Netlify:** build command `npm run build`, publish directory `dist`.

## Tech stack

React 18, Vite 5, CSS custom properties, `localStorage`, native `<dialog>`.
