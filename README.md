# JetBrains Migration

React Router 7 Framework Mode migration of the stripped-down `kotlinlang.org` homepage from the internship assignment repository.

## Stack

- React Router 7 in Framework Mode
- Server-side rendering enabled
- Legacy homepage React/SCSS copied with minimal SSR-safe adjustments
- Legacy JetBrains / ResCUI package versions preserved where reused

## Install

```bash
npm install --legacy-peer-deps
```

## Run in Development

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Build

```bash
npm run build
```

## Run the Production Build

```bash
npm run start
```

## Notes

- The project intentionally contains only the homepage.
- Navigation links remain non-functional, matching the original assignment scope.
- Interactive elements such as the code sample tabs and testimonial sorting are preserved after hydration.
