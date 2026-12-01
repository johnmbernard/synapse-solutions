import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import App from "./App.jsx";
import Landing from "./components/landing/Landing.jsx";
import About from "./components/about/About.jsx";
import Services from "./components/services/Services.jsx";
import Solutions from "./components/solutions/Solutions.jsx";
import FactorySuite from "./components/solutions/FactorySuite.jsx";
import PathwaysPage from "./components/solutions/PathwaysPage.jsx";
import DisconnectedAIPage from "./components/solutions/DisconnectedAIPage.jsx";
import "./index.css";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/factory" element={<FactorySuite />} />
        <Route path="/solutions/pathways" element={<PathwaysPage />} />
        <Route
          path="/solutions/disconnected-ai"
          element={<DisconnectedAIPage />}
        />
        {/* optional catch-all route */}
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);



