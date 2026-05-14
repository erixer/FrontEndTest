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
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running Tests

To run the test suite:
```bash
npm test
```

To run tests in watch mode:
```bash
npm run test:watch
```

## Architecture Decisions

- **React Query**: Chosen for its excellent caching mechanisms, automatic loading/error states, and simplified data synchronization.
- **App Router**: Utilized for modern Next.js features like Server Components (where applicable), built-in SEO support, and cleaner routing structure.
- **MSW (Mock Service Worker)**: Used for testing to mock API responses at the network level, providing a more realistic testing environment.

## Potential Improvements

- [ ] Dark mode support.
- [ ] Pagination or Infinite Scroll for large user lists.
- [ ] Debounced search for better performance.
- [ ] More granular filtering (e.g., filter by city or company).
- [ ] E2E testing with Playwright.
