# User Operations Workspace

A modern, responsive workspace for managing user activities, posts, and tasks. Built with Next.js 14+, TypeScript, and Tailwind CSS.

## Features

- **Users List Dashboard**: View all users with integrated activity signals (posts, completed/pending todos).
- **Advanced Filtering**: Search by name or email, and sort by various criteria.
- **Responsive Design**: Optimized experience for both desktop (table view) and mobile (card view).
- **User Details**: Comprehensive view of user information, company details, address, posts, and tasks.
- **Robust State Management**: Caching and data fetching powered by React Query.
- **Clean UI**: Built with a minimal, modern aesthetic using Tailwind CSS.
- **Testing**: Unit and integration tests using Jest and React Testing Library.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Data Fetching**: [React Query](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/erixer/FrontEndTest.git
   ```

2. Navigate to the project directory:
   ```bash
   cd FrontEndTest
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Running Tests

To run the test suite:

```bash
npm test
```

For watch mode:

```bash
npm run test:watch
```

## Folder Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components and feature-specific components.
- `src/hooks`: Custom React hooks for data fetching and logic.
- `src/lib`: Utility functions and API configurations.
- `src/providers`: React context providers (e.g., QueryProvider).
- `src/types`: TypeScript interfaces and types.
- `src/tests`: Test files and mocks.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
