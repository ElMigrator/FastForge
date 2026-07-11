import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

const navLink = ({ isActive }: { isActive: boolean }) =>
  `anno transition-colors hover:text-ink ${
    isActive ? 'text-ink underline decoration-ink underline-offset-4' : ''
  }`;

/**
 * Route changes reset the scroll position; a hash (e.g. /#contact from another
 * page) scrolls to that section instead.
 */
function ScrollBehaviour() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <ScrollBehaviour />

      {/* Masthead, set like a drawing sheet's title block */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between">
          <Link
            to="/"
            className="font-mono text-body font-bold tracking-[0.18em] text-ink"
          >
            FASTFORGE
          </Link>

          <nav aria-label="Main">
            <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <li>
                <NavLink to="/faq" className={navLink}>
                  FAQ
                </NavLink>
              </li>
              <li>
                <NavLink to="/professionals" className={navLink}>
                  Professionals
                </NavLink>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="anno underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  Start a scoping call
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="anno">Fastforge — Prototyping consultancy</span>
          <span className="anno">© 2026 — Rev. A</span>
        </div>
      </footer>
    </div>
  );
}
