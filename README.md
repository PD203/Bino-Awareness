# BinoAwareness

This is the official landing page for Bino, a service that connects you to local businesses, transportation, restaurants, and more, all through WhatsApp.

## Description

BinoAwareness is a modern, responsive landing page built to showcase the features and benefits of Bino. It's designed to be fast, engaging, and to encourage users to try the service on WhatsApp.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or [bun](https://bun.sh/)) installed on your machine.

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username_/BinoAwareness.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
    or if you are using bun
    ```sh
    bun install
    ```

## Usage

To start the development server, run:

```sh
npm run dev
```

This will start the Vite development server, and you can view the website at `http://localhost:8080`.

To build the project for production, run:

```sh
npm run build
```

This will create a `dist` folder with the optimized production build.

## Tech Stack

*   **Framework**: [React](https://reactjs.org/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
*   **Animation**: [Framer Motion](https://www.framer.com/motion/)

## Folder Structure

The project follows a structured folder organization to keep the codebase clean and scalable.

```
/src
├── assets/         # Static assets like images and videos
├── components/     # Reusable React components
│   ├── layout/     # Global layout components (e.g., Navbar, Footer)
│   ├── sections/   # Page-specific sections (e.g., HeroSection, ProblemSection)
│   └── ui/         # Reusable UI elements (e.g., Button, Card)
├── hooks/          # Custom React hooks
├── lib/            # Utility functions
└── pages/          # Top-level page components
```