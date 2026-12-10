// landingFooter2.tsx
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../hooks/useTheme";

const GITHUB_URL = "https://github.com/DR-0932/CEX-perpetual-futures-trading-platform";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Trade", to: "/trade" },
];

export default function LandingFooter2() {
  const { token, username, openAuthModal, logout } = useAuth();
  const { theme } = useTheme();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-bg text-text">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 pt-16 pb-10 md:grid-cols-4">
        <div>
          <h4 className="mb-4 text-sm font-semibold">Navigate</h4>
          <ul className="space-y-3 text-sm text-text-muted">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="transition-colors hover:text-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold">Developers</h4>
          <ul className="space-y-3 text-sm text-text-muted">
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-text"
              >
                Source Code
              </a>
            </li>
            <li>Made by Dhruv Rajput</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold">Account</h4>
          <ul className="space-y-3 text-sm text-text-muted">
            {token ? (
              <>
                {username && <li>Signed in as {username}</li>}
                <li>
                  <button type="button" onClick={logout} className="transition-colors hover:text-text">
                    Log out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <button type="button" onClick={() => openAuthModal("login")} className="transition-colors hover:text-text">
                    Log in
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openAuthModal("signup")} className="transition-colors hover:text-text">
                    Sign up
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>

        <div className="col-span-2 flex flex-col items-start gap-3 md:col-span-1 md:items-end">
          <Link
            to="/trade"
            className="rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-600 active:scale-95"
          >
            Trade
          </Link>
          <p className="text-xs text-text-muted">
            Start trading on Bagpack today.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-6 text-xs text-text-muted">
        ©{new Date().getFullYear()} Bagpack. All rights reserved.
      </div>

      <div
        aria-hidden
        className={`pointer-events-none select-none px-4 text-center font-bold leading-none tracking-tighter`}
        style={{ fontSize: "clamp(5rem, 24vw, 26rem)", marginBottom: "-0.18em" }}
      >
        Bagpack
      </div>
    </footer>
  );
}
