# React Dynamic Blog & Auth System

A feature-rich, front-end blog application built with React and TypeScript. This project demonstrates a modular approach to building single-page applications, focusing on scalable routing, state management, and clear separation of concerns.

## Problem-Solving Methodology
The core challenge addressed in this project is managing complex application state alongside dynamic URL routing. By implementing a custom `AuthContext` and coupling it with a `ProtectedRoute` component wrapper, the application elegantly handles user authorization flows without tightly coupling the authentication logic to individual UI components. The project is strictly typed with TypeScript, ensuring robust data contracts and predictable behavior across the entire component tree.

## Key Features
- **Dynamic Routing:** Utilizes React Router to dynamically generate and render blog post pages using URL parameters (`/blog/:slug`).
- **State Management:** Implements React Context to manage and broadcast global authentication state across the application.
- **Protected Routes:** Secures the admin dashboard, automatically intercepting and redirecting unauthenticated traffic to the login flow.
- **Animated Transitions:** Integrates Framer Motion for seamless, polished page transitions, enhancing the overall user experience.
- **Modular Architecture:** Cleanly separates interfaces, mock data, state contexts, pages, and UI components into distinct, specialized directories.

## Tech Stack
- **Framework:** React
- **Language:** TypeScript
- **Routing:** React Router DOM
- **Animations:** Framer Motion
- **Styling:** CSS3 (utilizing CSS variables for cohesive theming)

## Getting Started

### Prerequisites
Ensure you have Node.js and npm installed on your PC.

### Installation
1. Clone the repository:
git clone https://github.com/S57863B/lab10.4-Dynamic-Routing
2. Navigate to the project directory:
cd lab10.4-Dynamic-Routing
3. Run the server:
npm run dev

## Project Structure
```text
src/
├── components/
│   ├── AnimatedLayout.tsx
│   ├── Navbar.tsx
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx
├── lib/
│   └── posts.ts
├── pages/
│   ├── Admin.tsx
│   ├── BlogIndex.tsx
│   ├── BlogPost.tsx
│   └── Login.tsx
├── types/
│   └── index.ts
├── App.tsx
└── index.css