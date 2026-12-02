import { Link, HashRouter, Outlet, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import CaseStudy from "./pages/Work/[slug].jsx";
import { ErrorBoundary } from "./components/ErrorBoundary";

/**
 * Preview shell for this builder.
 *
 * The site itself lives in ./joorchin-site (Joorchin native scaffold) and is mirrored into src/ by
 * joorchin-preview.mjs; the pages, layout and components below are those exact files. Joorchin mounts
 * them through its own platform router (BrowserRouter with a basename); this preview serves one HTML
 * file from an unknown path, so it uses a hash router instead. The pages only use <Link>, useParams,
 * useNavigate and useLocation, so they behave identically under both.
 */
function PreviewNotFound() {
  return (
    <div className="site-container flex min-h-[70vh] flex-col items-start justify-center pb-20 pt-40">
      <p className="eyebrow text-stone">404</p>
      <h1 className="site-section-title mt-5 text-ink">
        This page isn’t in the <em className="text-clay">preview</em>.
      </h1>
      <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-clay-deep">
        Back to the homepage
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Routes>
          <Route element={<Layout><Outlet /></Layout>}>
            <Route index element={<Home />} />
            <Route path="work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<PreviewNotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </ErrorBoundary>
  );
}
