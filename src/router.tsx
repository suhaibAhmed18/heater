/**
 * Every route is lazy so the entry chunk stays small. Paths here MUST match
 * src/routes/manifest.ts — the manifest test and the audit visit the manifest, so a page
 * that exists here but not there is invisible to the sitemap and the gates (and vice versa).
 *
 * The four service pages share one component; the slug picks the content out of
 * src/content/services.ts, and an unknown slug falls through to the 404 page.
 */
import { lazy, Suspense, type ReactElement } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import { ErrorBoundary } from "@/components/system/ErrorBoundary";

const Home = lazy(() => import("@/pages/Home"));
const Quote = lazy(() => import("@/pages/Quote"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/ServiceDetail"));
const Reviews = lazy(() => import("@/pages/Reviews"));
const About = lazy(() => import("@/pages/About"));
const ServiceAreas = lazy(() => import("@/pages/ServiceAreas"));
const NotFound = lazy(() => import("@/pages/NotFound"));

/** Minimal, non-shifting fallback: reserves height so the footer does not jump up. */
function Loading(): ReactElement {
  return <div className="min-h-[60dvh]" aria-busy="true" aria-live="polite" />;
}

const wrap = (el: ReactElement): ReactElement => <Suspense fallback={<Loading />}>{el}</Suspense>;

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <ErrorBoundary>
        <RootLayout />
      </ErrorBoundary>
    ),
    children: [
      { index: true, element: wrap(<Home />) },
      { path: "quote", element: wrap(<Quote />) },
      { path: "services", element: wrap(<Services />) },
      { path: "services/:slug", element: wrap(<ServiceDetail />) },
      { path: "reviews", element: wrap(<Reviews />) },
      { path: "about", element: wrap(<About />) },
      { path: "service-areas", element: wrap(<ServiceAreas />) },
      { path: "*", element: wrap(<NotFound />) },
    ],
  },
]);

export function App(): ReactElement {
  return <RouterProvider router={router} />;
}
