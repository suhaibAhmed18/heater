import type { ReactElement } from "react";
import { Outlet } from "react-router-dom";
import { ErrorBoundary } from "@/components/system/ErrorBoundary";
import { ScrollToTop } from "@/components/system/ScrollToTop";
import { SkipLink } from "@/components/system/SkipLink";
import { Header } from "./Header";
import { StickyCallBar } from "./StickyCallBar";
import { Footer } from "./Footer";

/**
 * Landmarks: header / main / footer. `#main` is the skip-link target and receives focus on
 * navigation (see ScrollToTop). Route content is wrapped in its own ErrorBoundary so a page
 * failure never removes the chrome.
 */
export function RootLayout(): ReactElement {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <ScrollToTop />
      <Header />
      <main id="main" className="flex-1 outline-none">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}
