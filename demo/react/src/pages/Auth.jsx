// FILE: src/pages/Auth.jsx | SESSION 7
// TEACHES: unified authentication UI (Sign In, Sign Up, Reset Password) animated with Framer Motion.
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MODES = [
  { id: "login", label: "Sign In" },
  { id: "signup", label: "Create Account" },
];

const formTransition = {
  initial: { opacity: 0, x: 18 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -18 },
  transition: { duration: 0.28, ease: "easeOut" },
};

function Auth() {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function switchMode(nextMode) {
    setMode(nextMode);
    setStatus(null);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (mode === "signup" && formData.password !== formData.confirmPassword) {
      setStatus({ type: "error", message: "Passwords do not match." });
      return;
    }

    if (mode === "login") {
      setStatus({
        type: "success",
        message: `Welcome back! Signed in as ${formData.email}.`,
      });
    } else if (mode === "signup") {
      setStatus({
        type: "success",
        message: `Account created for ${formData.fullName || formData.email}!`,
      });
    } else {
      setStatus({
        type: "success",
        message: `Password reset link sent to ${formData.email}.`,
      });
    }

    setFormData({ fullName: "", email: "", password: "", confirmPassword: "" });
  }

  return (
    <motion.main
      className="page auth-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <motion.section
        className="card auth-card"
        layout
        transition={{ layout: { duration: 0.3, ease: "easeInOut" } }}
      >
        <div className="auth-header">
          <motion.span
            className="auth-badge"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            FATEMSA Portal
          </motion.span>
          <h1>
            {mode === "login" && "Welcome Back"}
            {mode === "signup" && "Join the Bootcamp"}
            {mode === "forgot" && "Reset Password"}
          </h1>
          <p className="muted">
            {mode === "login" && "Sign in to access your lessons and progress."}
            {mode === "signup" && "Create a free account to get started."}
            {mode === "forgot" && "Enter your email and we will send a reset link."}
          </p>
        </div>

        {mode !== "forgot" && (
          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            {MODES.map((tab) => {
              const isActive = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`auth-tab ${isActive ? "active" : ""}`}
                  onClick={() => switchMode(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="auth-tab-pill"
                      className="auth-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="auth-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {status && (
            <motion.div
              key={status.message}
              className={status.type === "error" ? "alert-error" : "alert-success"}
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              {status.message}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.form
            key={mode}
            className="auth-form"
            onSubmit={handleSubmit}
            initial={formTransition.initial}
            animate={formTransition.animate}
            exit={formTransition.exit}
            transition={formTransition.transition}
          >
            {mode === "signup" && (
              <label className="form-group">
                <span>Full Name</span>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  required
                />
              </label>
            )}

            <label className="form-group">
              <span>Email Address</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>

            {mode !== "forgot" && (
              <label className="form-group">
                <span>Password</span>
                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </label>
            )}

            {mode === "signup" && (
              <label className="form-group">
                <span>Confirm Password</span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  minLength={6}
                  required
                />
              </label>
            )}

            {mode === "login" && (
              <div className="auth-links">
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => switchMode("forgot")}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <motion.button
              type="submit"
              className="auth-submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {mode === "login" && "Sign In"}
              {mode === "signup" && "Create Account"}
              {mode === "forgot" && "Send Reset Link"}
            </motion.button>

            {mode === "forgot" && (
              <button
                type="button"
                className="link-btn back-link"
                onClick={() => switchMode("login")}
              >
                Back to Sign In
              </button>
            )}
          </motion.form>
        </AnimatePresence>
      </motion.section>
    </motion.main>
  );
}

export default Auth;
