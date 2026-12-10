import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BagpackExchangeLogo, MoonIcon, SunIcon } from "../../icons";
import { landingNavLinks } from "../../data/landingContent";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../hooks/useTheme";

export function LandingHeader2() {
  const { token, username, openAuthModal, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // over the video: white. After scroll: theme colours
  const text = scrolled ? "text-text" : "text-white";
  const muted = scrolled
    ? "text-text-muted hover:text-text"
    : "text-white/70 hover:text-white";
  const outlineBtn = scrolled
    ? "border-border text-text hover:bg-surface"
    : "border-white/30 text-white hover:bg-white/10";
  const solidBtn = scrolled
    ? "bg-text text-bg hover:bg-text/90"
    : "bg-white text-black hover:bg-white/90";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-bg/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <BagpackExchangeLogo size={24} />
          <span className={`text-[16px] font-bold ${text}`}>Bagpack Exchange</span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {landingNavLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-[14px] font-medium transition ${muted}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`shrink-0 transition ${muted}`}
          >
            {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>

          {token ? (
            <button
              type="button"
              onClick={logout}
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] font-semibold transition sm:px-4 ${outlineBtn}`}
            >
              Log out {username ? `(${username})` : ""}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] font-semibold transition sm:px-4 ${outlineBtn}`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal("signup")}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition sm:px-4 ${solidBtn}`}
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}