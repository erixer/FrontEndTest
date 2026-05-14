````md
# Frontend Take Home Test Planning

## Project Overview
Membangun aplikasi **User Operations Workspace** menggunakan **Next.js + TypeScript** dengan fitur:

- Users List
- User Detail
- Posts & Todos Integration
- Search, Filter, Sort
- Responsive UI
- Testing menggunakan Jest + React Testing Library
- Bonus improvement jika waktu memungkinkan

---

# 1. Tech Stack

## Core
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS

## Data Fetching
- React Query (@tanstack/react-query)

## Testing
- Jest
- React Testing Library
- MSW / fetch mock

## Utility
- clsx
- lucide-react
- zod (optional validation)

---

# 2. Project Structure

```bash
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── users/
│       ├── page.tsx
│       ├── loading.tsx
│       ├── error.tsx
│       └── [id]/
│           ├── page.tsx
│           ├── loading.tsx
│           ├── error.tsx
│           └── not-found.tsx
│
├── components/
│   ├── users/
│   │   ├── UserTable.tsx
│   │   ├── UserCard.tsx
│   │   ├── UserFilters.tsx
│   │   ├── UserStats.tsx
│   │   ├── UserPosts.tsx
│   │   ├── UserTodos.tsx
│   │   ├── UserSkeleton.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│
├── lib/
│   ├── api.ts
│   ├── query-client.ts
│   ├── utils.ts
│   └── constants.ts
│
├── hooks/
│   ├── useUsers.ts
│   ├── useUserDetail.ts
│   ├── usePosts.ts
│   └── useTodos.ts
│
├── types/
│   ├── user.ts
│   ├── post.ts
│   └── todo.ts
│
├── providers/
│   └── QueryProvider.tsx
│
├── tests/
│   ├── users/
│   │   ├── UsersList.test.tsx
│   │   └── UserDetails.test.tsx
│   └── mocks/
│       ├── handlers.ts
│       └── server.ts
│
└── styles/
    └── globals.css
````

---

# 3. API Endpoints

## Users

```bash
https://jsonplaceholder.typicode.com/users
```

## User Detail

```bash
https://jsonplaceholder.typicode.com/users/{id}
```

## Posts

```bash
https://jsonplaceholder.typicode.com/posts
```

## Todos

```bash
https://jsonplaceholder.typicode.com/todos
```

---

# 4. Main Features

# Users Page (/users)

## Features

### Data Fetching

* Fetch users
* Fetch posts
* Fetch todos
* Combine activity data per user

### User Activity Signals

* Total Posts
* Completed Todos
* Pending Todos

### Search

* Search by:

  * Name
  * Email

### Sort

* Sort by:

  * Name A-Z
  * Most Pending Todos
  * Most Completed Todos

### Additional Filter

* Users with pending todos
* Users with no completed todos

### Responsive Layout

#### Desktop

* Table layout

#### Mobile

* Card layout

### UX States

* Loading Skeleton
* Error State
* Empty State

---

# User Detail Page (/users/[id])

## Information Display

### User Information

* Name
* Username
* Email
* Phone
* Website

### Company

* Company Name
* Catchphrase

### Address

* Street
* Suite
* City
* Zipcode

### Posts Section

* Show user posts
* Truncate long content
* Expandable content (optional)

### Todos Section

* Completed todos
* Pending todos
* Status badge

### Navigation

* Back to list button
* Preserve search/filter state using query params

### Error Handling

* Invalid user id
* Failed request
* Missing user

---

# 5. Data Strategy

## Approach

Menggunakan React Query untuk:

* caching
* loading state
* error state
* stale management
* better UX

## Query Example

```ts
useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
})
```

---

# 6. State Management

## Local State

Gunakan useState untuk:

* search
* sorting
* filters

## URL Query Params

Gunakan searchParams untuk:

* preserve filters
* preserve search state
* preserve sort state

Example:

```bash
/users?search=ahmad&sort=pending
```

---

# 7. Responsive UI Plan

## Desktop

### Users

* Table layout
* Sticky header
* Hover effect

### Details

* Two column layout

## Mobile

### Users

* Card list
* Vertical information stack

### Details

* Single column
* Accordion for posts/todos (optional)

---

# 8. Styling Plan

## Design Style

* Clean
* Modern
* Minimal
* Accessible

## Tailwind Usage

### Colors

* Neutral gray palette
* Blue accent
* Green success badge
* Red pending badge

### Components

* Card
* Badge
* Input
* Button
* Table

### Accessibility

* Focus ring
* Semantic table
* Keyboard navigation
* Proper aria labels

---

# 9. Testing Plan

# Users List Tests

## Should Test

### Render

* render users correctly
* render activity signals

### Search

* filter by name
* filter by email

### Sort

* sort by pending todos
* sort alphabetically

### States

* loading state
* error state
* empty state

---

# User Details Tests

## Should Test

### Render

* render user details
* render posts
* render todos

### States

* loading state
* error state
* invalid id
* missing user

### Navigation

* back button works

---

# 10. Edge Cases

## Must Handle

* Empty API result
* Invalid user ID
* Long text content
* Slow network
* Failed network request
* Missing fields
* No search result

---

# 11. Bonus Features Plan

## Priority Order

### Priority 1

* ISR revalidate 60s
* Error Boundary

### Priority 2

* Pagination

### Priority 3

* Playwright E2E

---

# 12. Development Timeline

# Day 1

## Setup

* Initialize Next.js project
* Install dependencies
* Setup Tailwind
* Setup React Query
* Setup folder structure

## Core Features

* Users list page
* Fetch users/posts/todos
* Search
* Sort
* Responsive table/card

## User Detail

* Dynamic route
* User information
* Posts section
* Todos section

---

# Day 2

## Enhancement

* Loading skeleton
* Empty state
* Error handling
* URL state persistence
* SEO metadata

## Testing

* Setup Jest + RTL
* Create list tests
* Create detail tests

## Finalization

* Cleanup code
* Refactor reusable components
* README
* Final testing
* Git cleanup

---

# 13. Git Commit Strategy

## Suggested Commit Messages

```bash
chore: initialize nextjs project
feat: setup tailwind and react query
feat: create users list page
feat: implement search and sorting
feat: add activity signals from posts and todos
feat: create user details page
feat: add responsive mobile cards
feat: add loading and error states
test: add users list tests
test: add user details tests
refactor: cleanup reusable components
docs: update readme
```

---

# 14. README Plan

## Sections

* Project Overview
* Tech Stack
* Installation
* Run Project
* Run Test
* Features
* Screenshots
* Architecture Decisions
* Tradeoffs
* Future Improvements

---

# 15. Final Checklist

## Core

* [ ] Next.js + TypeScript setup
* [ ] Users page
* [ ] User details page
* [ ] Posts integration
* [ ] Todos integration
* [ ] Search feature
* [ ] Sort feature
* [ ] Additional filters
* [ ] Responsive UI
* [ ] Loading state
* [ ] Error state
* [ ] Empty state

## Testing

* [ ] Users list tests
* [ ] User detail tests
* [ ] Mock API requests

## Bonus

* [ ] ISR
* [ ] Error Boundary
* [ ] Pagination
* [ ] Playwright

## Final

* [ ] Clean code
* [ ] README complete
* [ ] Git history clean
* [ ] Final QA testing

---

# 16. Architecture Decision Notes

## Why React Query?

Karena lebih mudah untuk:

* caching
* loading state
* retries
* stale data management
* optimistic UI jika diperlukan

## Why App Router?

Karena modern Next.js architecture lebih optimal untuk:

* Server Components
* SEO
* Metadata
* Streaming
* Better routing structure

## Why Tailwind?

Karena:

* faster development
* responsive utility classes
* easy consistency
* production ready

---

# 17. Potential Improvements

Jika ada waktu tambahan:

* Dark mode
* Debounced search
* Virtualized list
* Infinite scroll
* Optimistic UI
* Better animations
* Advanced filters
* User statistics dashboard

---

# 18. Final Goal

Target utama project:

* Clean architecture
* Reusable components
* Good UX
* Responsive UI
* Strong error handling
* Maintainable code
* Good test coverage
* Production-ready structure

```
```
