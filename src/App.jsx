import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavTone } from "./hooks/useNavTone";
import HomePage from "./pages/HomePage";

/** Scrolls to the top on page changes and to #anchor targets (e.g. /#amenities) on the home page. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const go = () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      const t = setTimeout(go, 400);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useNavTone();
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
