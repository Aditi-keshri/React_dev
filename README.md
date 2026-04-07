# Auth UI Assignment

A modern, responsive authentication UI built with React and Vite. The app includes polished Login and Signup experiences with strong validation, premium motion, Google sign-in demo support, and a clean production-style component structure.

## Features

- Login and Signup pages with client-side routing
- Real-time form validation using React Hook Form and Zod
- Premium split-card UI with animated background, stars, particles, and glassmorphism
- Google sign-in demo button on both auth screens
- Logout support after successful sign-in
- Password visibility toggle and live password strength feedback
- Loading states, success/error toast notifications, and responsive layout
- Reusable form and shared UI components for maintainability

## Tech Stack

- React
- Vite
- Tailwind CSS
- Material UI
- Framer Motion
- React Router DOM
- React Hook Form
- Zod
- React Toastify
- Lucide React
- Axios

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/
    forms/
    layout/
    shared/
  context/
  lib/
  pages/
```

## Demo Behavior

- Email/password login works with accounts created through the Signup form during the current session.
- Google auth is implemented as a demo UI flow for frontend showcase purposes.
- Logout clears the current signed-in session from the in-memory auth state.

## Purpose

This project is designed as a frontend technical evaluation piece focused on UI quality, validation, reusable architecture, responsiveness, and user experience polish.
