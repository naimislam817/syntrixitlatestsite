import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GLOBAL_CSS } from "./utils";

import Nav             from "./components/Nav";
import Footer          from "./components/Footer";
import ConsultModal    from "./components/ConsultModal";
import NewsletterPopup from "./components/NewsletterPopup";

import Home      from "./pages/Home";
import WorkPage  from "./pages/WorkPage";
import CaseStudy from "./pages/CaseStudy";

export default function App() {
  const [showModal,           setShowModal]          = useState(false);
  const [showNewsletter,      setShowNewsletter]     = useState(false);
  const [newsletterDismissed, setNewsletterDismissed] = useState(false);

  useEffect(() => {
    if (newsletterDismissed) return;
    const t = setTimeout(() => { if (!showModal) setShowNewsletter(true); }, 8000);
    return () => clearTimeout(t);
  }, [newsletterDismissed, showModal]);

  useEffect(() => {
    document.body.style.overflow = (showModal || showNewsletter) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showModal, showNewsletter]);

  const openModal = () => setShowModal(true);

  const noiseStyle = { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9998, opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "128px" };

  return (
    <BrowserRouter>
      <style>{GLOBAL_CSS}</style>
      <div style={noiseStyle} aria-hidden />
      {showModal && <ConsultModal onClose={() => setShowModal(false)} />}
      {showNewsletter && !showModal && (
        <NewsletterPopup onClose={() => { setShowNewsletter(false); setNewsletterDismissed(true); }} />
      )}
      <Nav openModal={openModal} />
      <main>
        <Routes>
          <Route path="/"         element={<Home      openModal={openModal} />} />
          <Route path="/work"     element={<WorkPage  openModal={openModal} />} />
          <Route path="/work/:id" element={<CaseStudy openModal={openModal} />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
