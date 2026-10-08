import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import './styles/globals.css'
import { App } from './App.tsx'
import { ShowcasePage } from './pages/showcase-page.tsx'
import { DocsLayout } from './layouts/docs-layout.tsx'
import { ComponentDocPage } from './pages/docs/components/component-doc-page.tsx'
import { FontsPage } from './pages/docs/fonts-page.tsx'
import { ThemesPage } from './pages/docs/themes-page.tsx'
import { GetStartedPage } from './pages/docs/get-started-page.tsx'
import { ChangelogPage } from './pages/docs/changelog-page.tsx'
import { firstComponentSlug } from './docs/registry.ts'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/why',
    element: <App />,
  },
  {
    path: '/showcase',
    element: <ShowcasePage />,
  },
  {
    path: '/docs',
    element: <DocsLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/docs/get-started" replace />,
      },
      {
        path: 'get-started',
        element: <GetStartedPage />,
      },
      {
        path: 'themes',
        element: <ThemesPage />,
      },
      {
        path: 'fonts',
        element: <FontsPage />,
      },
      {
        path: 'changelog',
        element: <ChangelogPage />,
      },
      {
        path: 'components',
        element: <Navigate to={`/docs/components/${firstComponentSlug}`} replace />,
      },
      {
        path: 'components/:slug',
        element: <ComponentDocPage />,
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Analytics />
  </StrictMode>,
)
