import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { API } from "./api";

const theme = {
  teal: "#007575",
  tealHover: "#005a5a",
  bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  card: "#fff",
  border: "#e0e0e0",
  inputBg: "#fafafa",
};

const S = {
  page: {
    minHeight: "100vh",
    // background: theme.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: theme.card,
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  },
  brand: {
    color: theme.teal,
    textAlign: "center",
    marginBottom: 8,
    fontSize: 32,
    fontWeight: 700,
    letterSpacing: "-0.5px",
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 28,
    fontSize: 15,
  },
  label: {
    fontWeight: 600,
    marginTop: 16,
    marginBottom: 8,
    color: "#333",
    fontSize: 14,
    display: "block",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    border: `2px solid ${theme.border}`,
    borderRadius: 10,
    fontSize: 15,
    outline: "none",
    background: theme.inputBg,
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  inputFocus: {
    borderColor: theme.teal,
    background: "#fff",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  btn: {
    width: "100%",
    marginTop: 24,
    padding: "14px",
    background: theme.teal,
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 600,
    transition: "all 0.2s ease",
    boxShadow: "0 4px 12px rgba(0,117,117,0.2)",
  },
  btnHover: {
    background: theme.tealHover,
    transform: "translateY(-1px)",
    boxShadow: "0 6px 16px rgba(0,117,117,0.3)",
  },
  btnDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
    transform: "none",
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    color: "#666",
    fontSize: 14,
  },
  link: {
    color: theme.teal,
    textDecoration: "none",
    fontWeight: 600,
  },
  errorText: {
    color: "#ef4444",
    fontSize: 13,
    marginTop: 6,
  },
};

function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/builder";

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required.";
    else if (!isValidEmail(email)) e.email = "Enter a valid email.";
    if (!password) e.password = "Password is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const { data } = await API.post("/api/login", { email, password });
      localStorage.setItem("token", data.token);
      navigate(from, { replace: true }); 
    } catch (err) {
      const msg = err?.response?.data?.message || "Invalid credentials";
      alert(msg);
    } finally {
      setBusy(false);
    }
  };

  const getInputStyle = (field) => ({
    ...S.input,
    ...(focusedField === field ? S.inputFocus : {}),
    ...(errors[field] ? S.inputError : {}),
  });

  return (
    <div style={S.page}>
      <div style={S.card} role="main" aria-labelledby="login-title">
        <h1 id="login-title" style={S.brand}>
          BuildMate
        </h1>
        <div style={S.subtitle}>Welcome back. Please Log in.</div>

        <form onSubmit={handleLogin} noValidate>
          <label htmlFor="email" style={S.label}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("email")}
            aria-invalid={!!errors.email}
            required
          />
          {errors.email && <div style={S.errorText}>{errors.email}</div>}

          <label htmlFor="password" style={S.label}>
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("password")}
            aria-invalid={!!errors.password}
            required
          />
          {errors.password && <div style={S.errorText}>{errors.password}</div>}

          <button
            type="submit"
            style={{
              ...S.btn,
              ...(busy ? S.btnDisabled : {}),
              ...(isHovered && !busy ? S.btnHover : {}),
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            disabled={busy}
          >
            {busy ? "Signing in..." : "Login"}
          </button>
        </form>

        <div style={S.footer}>
          New here? <Link to="/signup" style={S.link}>Create an account</Link>
        </div>
      </div>
    </div>
  );
}