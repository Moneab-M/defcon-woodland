// src/Components/navi.jsx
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
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 bg-transparent">
      <nav
        aria-label={t("common.nav.mainLabel")}
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileOpen) {
            setMobileOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="mx-auto max-w-7xl rounded-full bg-white/85 dark:bg-neutral-900/90 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-black/10 dark:border-white/15 px-2 sm:px-6 lg:px-4 xl:px-6 py-2.5 flex items-center justify-between gap-1 sm:gap-2">
          {/* Brand Logo (Rooted / Woodland style) */}
          <Link
            to="/"
            className="flex items-center gap-1 sm:gap-2 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white shrink-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-950/10 dark:bg-white/10 text-emerald-900 dark:text-emerald-300">
              <TbTrees className="text-xl" aria-hidden="true" />
            </span>
            <span className="sr-only min-[360px]:not-sr-only">{commonText.brandName || "Woodland"}</span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden min-[1120px]:flex items-center gap-1 xl:gap-2 text-sm text-neutral-700 dark:text-neutral-200">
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
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <LanguageSelector />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                themeLabels.toggleAria || "Toggle light and dark mode"
              }
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] gap-1.5 whitespace-nowrap rounded-full border border-black/10 dark:border-white/20 px-2 sm:px-3 py-1 text-xs sm:text-sm text-neutral-800 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/10 transition"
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
              className="hidden xl:inline-flex items-center whitespace-nowrap rounded-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border border-black/15 dark:border-white/20 px-4 py-1.5 text-xs sm:text-sm font-medium shadow-sm hover:bg-neutral-100 dark:hover:bg-neutral-700 transition"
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
              className="min-[1120px]:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-black/10 dark:border-white/20 text-neutral-800 dark:text-neutral-100"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div id="mobile-navigation" hidden={!mobileOpen} className="min-[1120px]:hidden mx-auto max-w-7xl mt-2 rounded-2xl bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-xl border border-black/10 dark:border-white/15 p-4">
          <ul
            className="flex flex-col gap-2 text-sm"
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
        className={`inline-block whitespace-nowrap px-3 py-1.5 rounded-full transition ${
          isActive
            ? "bg-black/10 dark:bg-white/15 text-neutral-950 dark:text-white font-medium underline underline-offset-4"
            : "text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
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
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#e9ecea] dark:bg-neutral-950 pt-6 pb-8 px-3 sm:px-6 transition-colors duration-300">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white text-neutral-950 dark:bg-[#0b0d0c] dark:text-white p-8 sm:p-12 shadow-2xl border border-black/10 dark:border-white/10">
        {/* Top Row: Newsletter & Navigation Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-black/10 dark:border-white/10">
          {/* Left: Stay connected to the earth */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-neutral-950 dark:text-white">
              {footer.stayConnected || "Stay connected to the earth."}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
              {footer.newsletterSub ||
                "Receive updates on our woodland restoration progress and be the first to know about upcoming community stewardship events."}
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md pt-1"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.emailPlaceholder || "Enter your email"}
                aria-label={footer.emailPlaceholder || "Enter your email"}
                className="flex-1 rounded-full bg-black/[0.04] border border-black/15 px-4 py-2.5 text-sm text-neutral-950 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/20 dark:bg-white/10 dark:border-white/15 dark:text-white dark:placeholder-neutral-400 dark:focus:ring-white/40"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 py-2.5 text-sm font-medium transition shrink-0"
              >
                {footer.subscribe || "Subscribe"}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                {footer.subscribedMsg || "Thank you for subscribing!"}
              </p>
            )}
          </div>

          {/* Right: 3 Menu Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="space-y-2.5">
              <h3 className="text-neutral-950 dark:text-white font-medium">
                {footer.menuTitle || "Menu"}
              </h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>
                  <Link to="/" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.home || "Home"}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.about || "About"}
                  </Link>
                </li>
                <li>
                  <Link to="/ecosystem" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.ecosystem || "Ecosystem"}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/naturalburial"
                    className="hover:text-neutral-950 dark:hover:text-white transition"
                  >
                    {nav.naturalBurial || "Natural Burial"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-neutral-950 dark:text-white font-medium">
                {footer.resourceTitle || "Resources"}
              </h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>
                  <Link to="/gallery" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.gallery || "Gallery"}
                  </Link>
                </li>
                <li>
                  <Link to="/map" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.map || "Map"}
                  </Link>
                </li>
                <li>
                  <Link to="/contacts" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {nav.contact || "Contact"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-neutral-950 dark:text-white font-medium">
                {footer.otherTitle || "Legal & Info"}
              </h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>
                  <Link to="/about" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {footer.privacyPolicy || "Privacy Policy"}
                  </Link>
                </li>
                <li>
                  <Link to="/contacts" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {footer.termsAndService || "Terms & Service"}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-neutral-950 dark:hover:text-white transition">
                    {footer.cookiesSetting || "Accessibility"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row: Brand, Address, Copyright & Socials */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-600 dark:text-neutral-400">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-neutral-950 dark:text-white font-medium text-sm"
            >
              <TbTrees className="text-lg text-emerald-700 dark:text-emerald-400" />
              <span>{commonText.brandName || "Woodland"}</span>
            </Link>
            <span>•</span>
            <p>{footer.address || "Head Of St Margarets Bay, NS B3Z 2C9"}</p>
            <span>•</span>
            <p>{footer.copyright || "© 2024 SMU, CSCI 3428 Group25G"}</p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/StMargaretsBayStewardshipAssociation/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.facebook")}
              data-cy="footer-facebook"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full bg-black/5 hover:bg-black/10 text-neutral-800 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="https://www.instagram.com/stmargaretsbaysa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.instagram")}
              data-cy="footer-instagram"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full bg-black/5 hover:bg-black/10 text-neutral-800 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition"
            >
              <FaSquareInstagram size={18} />
            </a>
            <a
              href="https://www.youtube.com/watch?v=hhed9dEyfVU&list=PLsIXMc3B__c2jg_yjIN1E9HMuRwEnMMuS&pp=iAQB"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.footer.youtube")}
              data-cy="footer-youtube"
              className="inline-grid place-items-center min-w-[44px] min-h-[44px] p-2 rounded-full bg-black/5 hover:bg-black/10 text-neutral-800 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition"
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
