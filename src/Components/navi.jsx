/**
 * Shared site navigation and footer.
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * COTS: Tailwind CSS (https://tailwindcss.com/) and React Router (https://reactrouter.com/)
 */
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, matchPath } from "react-router-dom";
import { FaMoon, FaSun, FaFacebook, FaYoutube, FaBars, FaTimes } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { TbTrees } from "react-icons/tb";
import LanguageSelector from "./LanguageSelector"; // SCRUM-7: EN / FR / Mi'kmaq
import { usePageText } from "../context/LanguageContext";
import { useText } from "../i18n/useText";

// ---- Navbar ----
export default function Navbar() {
  const { commonText } = usePageText("common");
  const t = useText();
  const nav = commonText.nav || {};
  const themeLabels = commonText.theme || {};

  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef(null);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
      // Clear accessibility contrast-dark if user explicitly switches to Light mode
      if (root.classList.contains("contrast-dark")) {
        root.classList.remove("contrast-dark");
        root.classList.add("contrast-default");
        localStorage.setItem("contrast", "default");
      }
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <header className="woodland-header sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 bg-transparent max-[420px]:px-[8px]">
      <nav
        aria-label={t("common.nav.mainLabel")}
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileOpen) {
            setMobileOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="mx-auto max-w-7xl rounded-full woodland-surface backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-black/10 dark:border-white/15 px-2 sm:px-6 lg:px-4 xl:px-6 py-2.5 flex items-center justify-between gap-1 sm:gap-2 max-[420px]:gap-[3px] max-[420px]:px-[4px]">
          {/* Brand Logo (Rooted / Woodland style) */}
          <Link
            to="/"
            className="flex items-center gap-1 sm:gap-2 woodland-copy sm:text-lg font-normal tracking-tight woodland-ink min-w-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded-full woodland-action max-[420px]:w-[44px]">
              <TbTrees className="text-xl" aria-hidden="true" />
            </span>
            <span className="sr-only min-[420px]:not-sr-only min-[420px]:truncate">{commonText.brandName || "Woodland"}</span>
          </Link>

          {/* Desktop Links */}
          <ul className="woodland-desktop-nav hidden min-[1440px]:flex items-center gap-1 xl:gap-2 woodland-copy woodland-ink ">
            <NavItem to="/">{nav.home || "Home"}</NavItem>
            <NavItem to="/about">{nav.about || "About"}</NavItem>
            <NavItem to="/ecosystem">{nav.ecosystem || "Ecosystem"}</NavItem>
            <NavItem to="/gallery">{nav.gallery || "Gallery"}</NavItem>
            <NavItem to="/naturalburial">
              {nav.naturalBurial || "Natural Burial"}
            </NavItem>
            <NavItem to="/map">{nav.map || "Map"}</NavItem>
            <NavItem to="/contacts">{nav.contact || "Contact"}</NavItem>
          </ul>

          {/* Right Controls: Language Selector + Theme Toggle + Contact Pill */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0 max-[420px]:gap-[3px]">
            <LanguageSelector />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                themeLabels.toggleAria || "Toggle light and dark mode"
              }
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] gap-1.5 whitespace-nowrap rounded-full woodland-action px-2 sm:px-3 py-1 woodland-copy woodland-ink hover:bg-black/5 dark:hover:bg-white/10 transition max-[420px]:w-[44px] max-[420px]:px-0"
              title={t("common.theme.title")}
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
              <span className="hidden sm:inline">
                {theme === "dark"
                  ? themeLabels.light || "Light"
                  : themeLabels.dark || "Dark"}
              </span>
            </button>

            <Link
              to="/contacts"
              className="hidden min-[1600px]:inline-flex items-center whitespace-nowrap rounded-full woodland-action px-4 py-1.5 woodland-copy font-normal shadow-sm hover:bg-neutral-100 dark:hover:bg-neutral-700 transition"
            >
              {nav.contactUsBtn || "Contact Us"}
            </Link>

            <button
              type="button"
              ref={menuButton}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={t(mobileOpen ? "common.nav.closeMenu" : "common.nav.openMenu")}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              data-cy="menu-button"
              className="woodland-mobile-toggle min-[1440px]:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full woodland-action"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div id="mobile-navigation" hidden={!mobileOpen} className="woodland-mobile-menu min-[1440px]:hidden mx-auto max-w-7xl mt-2 rounded-2xl woodland-surface backdrop-blur-md shadow-xl border border-black/10 dark:border-white/15 p-4">
          <ul
            className="flex flex-col gap-2 woodland-copy"
            onClick={() => setMobileOpen(false)}
          >
            <NavItem to="/">{nav.home || "Home"}</NavItem>
            <NavItem to="/about">{nav.about || "About"}</NavItem>
            <NavItem to="/ecosystem">{nav.ecosystem || "Ecosystem"}</NavItem>
            <NavItem to="/gallery">{nav.gallery || "Gallery"}</NavItem>
            <NavItem to="/naturalburial">
              {nav.naturalBurial || "Natural Burial"}
            </NavItem>
            <NavItem to="/map">{nav.map || "Map"}</NavItem>
            <NavItem to="/contacts">{nav.contact || "Contact"}</NavItem>
          </ul>
        </div>
      </nav>
    </header>
  );
}

function NavItem({ to, children }) {
  const { pathname } = useLocation();
  const isActive = matchPath(to, pathname) ||
    (to === "/naturalburial" && matchPath("/natural-burial", pathname));
  return (
    <li>
      <Link
        to={to}
        aria-current={isActive ? "page" : undefined}
        className={`inline-flex min-h-[44px] items-center whitespace-nowrap px-3 py-1.5 rounded-full transition ${
          isActive
            ? "woodland-selected underline underline-offset-4"
            : "woodland-ink hover:bg-black/5 dark:hover:bg-white/5"
        }`}
      >
        {children}
      </Link>
    </li>
  );
}

/* ---- Footer styled after the Rooted dark card footer in the theme ---- */
export function Footer() {
  const { commonText } = usePageText("common");
  const t = useText();
  const footer = commonText.footer || {};
  const nav = commonText.nav || {};
  const [email, setEmail] = useState("");
  const [subscriptionAttempted, setSubscriptionAttempted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscriptionAttempted(true);
  };

  return (
    <footer className="w-full woodland-page pt-6 pb-8 px-3 sm:px-6 transition-colors duration-300">
      <div className="mx-auto max-w-7xl rounded-3xl woodland-surface p-8 sm:p-12 shadow-2xl border border-black/10 dark:border-white/10">
        {/* Top Row: Newsletter & Navigation Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-black/10 dark:border-white/10">
          {/* Left: Stay connected to the earth */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight woodland-ink ">
              {footer.stayConnected || "Stay connected to the earth."}
            </h2>
            <p className="woodland-copy woodland-ink max-w-md woodland-line">
              {footer.newsletterSub ||
                "Receive updates on our woodland restoration progress and be the first to know about upcoming community stewardship events."}
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md pt-1"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.emailPlaceholder || "Enter your email"}
                aria-label={footer.emailPlaceholder || "Enter your email"}
                className="min-w-0 flex-1 rounded-full woodland-field border px-4 py-2.5 woodland-copy woodland-ink placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/20 dark:placeholder-neutral-400 dark:focus:ring-white/40"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-full woodland-action px-6 py-2.5 woodland-copy font-normal transition shrink-0"
              >
                {footer.subscribe || "Subscribe"}
              </button>
            </form>
            {subscriptionAttempted && (
              <p role="status" className="woodland-copy woodland-ink">
                {t("common.footer.subscribeUnavailable")}
              </p>
            )}
          </div>

          {/* Right: 3 Menu Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 woodland-copy ">
            <div className="space-y-2.5">
              <h3 className="woodland-ink font-normal">
                {footer.menuTitle || "Menu"}
              </h3>
              <ul className="space-y-2 woodland-ink ">
                <li>
                  <Link to="/" className="woodland-ink transition">
                    {nav.home || "Home"}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="woodland-ink transition">
                    {nav.about || "About"}
                  </Link>
                </li>
                <li>
                  <Link to="/ecosystem" className="woodland-ink transition">
                    {nav.ecosystem || "Ecosystem"}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/naturalburial"
                    className="woodland-ink transition"
                  >
                    {nav.naturalBurial || "Natural Burial"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="woodland-ink font-normal">
                {footer.resourceTitle || "Resources"}
              </h3>
              <ul className="space-y-2 woodland-ink ">
                <li>
                  <Link to="/gallery" className="woodland-ink transition">
                    {nav.gallery || "Gallery"}
                  </Link>
                </li>
                <li>
                  <Link to="/map" className="woodland-ink transition">
                    {nav.map || "Map"}
                  </Link>
                </li>
                <li>
                  <Link to="/contacts" className="woodland-ink transition">
                    {nav.contact || "Contact"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="woodland-ink font-normal">
                {footer.otherTitle || "Legal & Info"}
              </h3>
              <ul className="space-y-2 woodland-ink ">
                <li>
                  <a href="/audio/credits.txt" className="woodland-ink transition">
                    {t("common.footer.attribution")}
                  </a>
                </li>
                <li>
                  <a href={`${import.meta.env.BASE_URL}photo-credits.txt`} className="woodland-ink transition">
                    {t("common.footer.photoCredits")}
                  </a>
                </li>
                <li>
                  <Link to="/trees" className="woodland-ink transition">
                    {t("trees.page.title")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row: Brand, Address, Copyright & Socials */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 woodland-copy woodland-ink ">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 woodland-ink font-normal woodland-copy"
            >
              <TbTrees className="text-lg woodland-ink " />
              <span>{commonText.brandName || "Woodland"}</span>
            </Link>
            <span>•</span>
            <p>{footer.address || "Head Of St Margarets Bay, NS B3Z 2C9"}</p>
            <span>•</span>
            <p>{footer.copyright || "© 2026 SMU, CSCI 3428 DEFCON"}</p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/StMargaretsBayStewardshipAssociation/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.facebook")}
              data-cy="footer-facebook"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full woodland-action transition"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="https://www.instagram.com/stmargaretsbaysa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.instagram")}
              data-cy="footer-instagram"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full woodland-action transition"
            >
              <FaSquareInstagram size={18} />
            </a>
            <a
              href="https://www.youtube.com/watch?v=hhed9dEyfVU&list=PLsIXMc3B__c2jg_yjIN1E9HMuRwEnMMuS&pp=iAQB"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.youtube")}
              data-cy="footer-youtube"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full woodland-action transition"
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
