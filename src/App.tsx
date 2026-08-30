import { useState, useEffect } from "react";
import Nav, { type Page } from "@/components/Nav";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Shop from "@/pages/Shop";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (to: Page) => {
    setPage(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  /* Sync browser back/forward via hash */
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#services") setPage("services");
  }, []);

  useEffect(() => {
    window.location.hash = page === "services" ? "services" : "";
  }, [page]);

  return (
    <div style={{ fontFamily: "'Jost', system-ui, sans-serif", background: "#F5F2EE" }}>
      <Nav currentPage={page} onNavigate={navigate} />
      {page === "home" && <Home onNavigate={navigate} />}
      {page === "services" && <Services onNavigate={navigate} />}
      {page === "shop" && <Shop onNavigate={navigate} />}
      <Footer onNavigate={navigate} />
    </div>
  );
}
