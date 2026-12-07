/**
 * @file App.js
 * @description The main application entry point that renders the Navbar and manages routes for various pages of the Woodland Conservation Site.
 * @author Raish Raj Joshi
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * COTS: React Router (https://reactrouter.com/)
 */

import React from "react";
import Navbar, { Footer } from "./Components/navi";
import Home from "./pages/Home";
import About from "./pages/About";
import Ecosystem from "./pages/Ecosystem";
import Gallery from "./pages/Gallery";
import NaturalBurial from "./pages/NaturalBurial";
import Contact from "./pages/Contact";
import MapView from "./pages/MapView";
import { Route, Routes, useLocation } from "react-router-dom";
import AccessibilityButton from "./Components/AccessibilityButton";
import LanguageNotice from "./Components/LanguageNotice";
import LanguageChangeMessage from "./Components/LanguageChangeMessage";
import PageTitle from "./Components/PageTitle";
import { useText } from "./i18n/useText";
import NotFound from "./pages/NotFound";
import TalkingTrees from "./pages/TalkingTrees";
import TreePage from "./pages/TreePage";

/**
 * @function App
 * @description The main React component that defines the structure of the application.
 * It includes a navigation bar, footer, and routing for various site pages.
 *
 * @returns {JSX.Element} - The rendered application structure.
 */
function App() {
  const t = useText();
  const { pathname } = useLocation();

  return (
    <div className="flex flex-col min-h-screen font-sans woodland-page">
      <PageTitle />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1100] rounded-full woodland-action px-5 py-3"
        data-cy="skip-link"
      >
        {t("common.skipToContent")}
      </a>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-grow">
        <LanguageNotice />
        <LanguageChangeMessage />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/naturalburial" element={<NaturalBurial />} />
          <Route path="/natural-burial" element={<NaturalBurial />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/trees" element={<TalkingTrees />} />
          <Route path="/trees/:treeId" element={<TreePage />} />
          <Route path="*" element={<NotFound key={pathname} />} />
        </Routes>
      </main>
      <AccessibilityButton />
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
