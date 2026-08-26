import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

/**
 * Main Application Component
 * 
 * Uses React Router for proper URL-based navigation with:
 * - Browser history support (back/forward buttons)
 * - Deep linking (bookmarkable URLs)
 * - Route-level error boundaries
 * - Lazy loading with loading states
 */
const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;
