// FILE: src/App.jsx | SESSION 7
// THIS IS A COMPONENT: a function that returns JSX (HTML-looking code inside JavaScript). Names start with a capital letter.
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Playground from "./pages/Playground.jsx";
import ContactUS from "./pages/ContactUS.jsx";
import Auth from "./pages/Auth.jsx";
import Validator from "./pages/Validator.jsx";

function App() {
  // TOAST STATE: temporary floating notification message
  const [toast, setToast] = useState(null);
  // MODAL STATE: dialog overlay open/close state
  const [isModalOpen, setIsModalOpen] = useState(false);

  function showToast(message, type = "info") {
    setToast({ id: Date.now(), message, type });
  }

  // Auto-hide the toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Close the modal when pressing Escape
  useEffect(() => {
    if (!isModalOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") setIsModalOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <div>
      <Navbar />
      {/* A ROUTE connects a URL path to a page component. "/" is the home page. */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              onShowToast={showToast}
              onOpenModal={() => setIsModalOpen(true)}
            />
          }
        />
        <Route path="/playground" element={<Playground />} />
        <Route path="/contact-us" element={<ContactUS />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/validator" element={<Validator />} />
        <Route
          path="/*"
          element={
            <Home
              onShowToast={showToast}
              onOpenModal={() => setIsModalOpen(true)}
            />
          }
        />
      </Routes>

      {/* TOAST EXAMPLE: floating notification banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            className={`toast toast-${toast.type}`}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <span>{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => setToast(null)}
              aria-label="Close toast"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL EXAMPLE: backdrop + centered dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="modal-box"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2 id="modal-title">Welcome to FATEMSA Bootcamp</h2>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>
              <p className="muted">
                This is an example modal dialog. Click the backdrop, press Escape, or click an action below to close it.
              </p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    showToast("Modal action confirmed!", "success");
                  }}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
