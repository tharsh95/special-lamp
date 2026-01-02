# Neura Product Dashboard

A modern, responsive product dashboard built with **React**, **Redux Toolkit**, and **TypeScript**. This application demonstrates professional frontend development practices including state management, component modularity, and comprehensive testing.

## 🚀 Features

*   **Product Listing**: Responsive grid layout fetching data from the Fake Store API.
*   **Advanced Filtering**:
    *   **Search**: Real-time identification of products by title (debounced for performance).
    *   **Categories**: Filter products by specific categories.
    *   **Sorting**: Sort products by price (Low-to-High / High-to-Low).
*   **Product Details**: Dedicated page with in-depth product information.
*   **Favorites System**: Add/remove products to a wishlist. Data is **persisted** to `localStorage`, so your favorites are saved even after refreshing.
*   **Robust Testing**: Full suite of Unit and Integration tests using **Vitest** and **React Testing Library**.

## 🛠️ Tech Stack

*   **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (Slices, Thunks, Selectors)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Routing**: [React Router v7](https://reactrouter.com/)
*   **HTTP Client**: [Axios](https://axios-http.com/)
*   **Testing**: [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/)

## 📦 Setup Instructions

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory:
    ```bash
    cd neura
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

### 🏃‍♂️ Running the Application

Start the development server:
```bash
npm run dev
```
The app will typically run at `http://localhost:5173`.

### 🧪 Running Tests

This project includes both unit tests (for Redux slices and components) and integration tests (for full page flows).

Run all tests:
```bash
npm test
```

Generate a code coverage report:
```bash
npx vitest run --coverage
```

### 🏗️ Build for Production

To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist` directory.

To preview the production build locally:
```bash
npm run preview
```

## 📂 Project Structure

```
src/
├── app/                  # Global Store configuration
│   ├── store.ts          # Redux Store setup
│   └── hooks.ts          # Typed Redux hooks
├── components/           # Reusable UI Components
│   ├── ProductCard.tsx   # Individual product display
│   ├── FilterBar.tsx     # Search & Filter logic
│   ├── Navbar.tsx        # Navigation & Favorites counter
│   └── Layout.tsx        # Main application wrapper
├── features/             # Redux Slices (Domain logic)
│   ├── products/         # Products fetching & filtering
│   └── favorites/        # Favorites management & persistence
├── pages/                # Page Views
│   ├── ProductListing.tsx
│   ├── ProductDetails.tsx
│   └── Favorites.tsx
├── types/                # TypeScript Interfaces
└── utils/                # Helper functions & Test utilities
```

## 📝 Developer Notes

*   **Tailwind v4**: This project uses the latest Tailwind CSS v4. Configuration is handled via CSS imports in `src/index.css` rather than a legacy `tailwind.config.js`.
*   **Redux Persistence**: The `favoritesSlice` manually handles `localStorage` synchronization immediately upon action dispatch for a seamless user experience.
*   **Performance**: The search bar uses a custom `useDebounce` hook to prevent excessive re-renders and filtering operations during typing.
