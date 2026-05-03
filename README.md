# FreeAPI Random Users UI

A React + Vite project that fetches random user data from the FreeAPI public endpoint and presents it in a clean profile card layout.

## Features

- Responsive user grid
- Profile cards with avatar, name, location, stats, contact info, and address
- Minimal coffee-themed dark mode
- Pure CSS styling with no UI framework

## Tech Stack

- React 19
- Vite
- Plain CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Project Structure

- `src/App.jsx` - fetches and renders random users
- `src/App.css` - all styling for the app, including dark mode
- `src/main.jsx` - React entry point

## Data Source

The app uses the FreeAPI random users endpoint:

```text
https://api.freeapi.app/api/v1/public/randomusers
```

## Notes

- The dark mode toggle is in the header.
- The layout is optimized for desktop and mobile.
