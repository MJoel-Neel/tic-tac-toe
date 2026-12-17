import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import ErrorPage from './pages/ErrorPage'

export const routes = [
  {
    path: '/',
    Component: Layout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: () => null,
    children: [
      { index: true, lazy: () => import('./pages/Home').then((m) => ({ Component: m.default })) },
      { path: 'game', lazy: () => import('./pages/Game').then((m) => ({ Component: m.default })) },
      { path: 'guide', lazy: () => import('./pages/Guide').then((m) => ({ Component: m.default })) },
      { path: '*', lazy: () => import('./pages/NotFound').then((m) => ({ Component: m.default })) },
    ],
  },
]

export const router = createBrowserRouter(routes)
