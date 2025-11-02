import { useState } from "react";
import { Link, useNavigate } from "react-router";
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
    maxWidth: 440,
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
  inputWrap: { position: "relative" },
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
  hint: {
    fontSize: 13,
    color: "#666",
    marginTop: 12,
    display: "flex",
    alignItems: "center",
    gap: 6,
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

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required.";
    else if (!isValidEmail(email)) e.email = "Enter a valid email.";
    if (!password1) e.password1 = "Password is required.";
    else if (password1.length < 6) e.password1 = "Minimum 6 characters.";
    if (password2 !== password1) e.password2 = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      await API.post("/api/signup", { email, password: password1 });
      alert("Account created. Please log in.");
      navigate("/login");
    } catch (err) {
      const msg = err?.response?.data?.message || "Signup failed.";
      if (msg.toLowerCase().includes("exists")) {
        alert(
          "This email is already registered. Try logging in or use a different email."
        );
      } else {
        alert(msg);
      }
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
      <div style={S.card} role="main" aria-labelledby="signup-title">
        <h1 id="signup-title" style={S.brand}>
          BuildMate
        </h1>
        <div style={S.subtitle}>Create your account</div>

        <form onSubmit={handleSubmit} noValidate>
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
          <div style={S.inputWrap}>
            <input
              id="password"
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password1}
              onChange={(e) => setPassword1(e.target.value)}
              onFocus={() => setFocusedField("password1")}
              onBlur={() => setFocusedField(null)}
              style={getInputStyle("password1")}
              aria-invalid={!!errors.password1}
              required
            />
          </div>
          {errors.password1 && (
            <div style={S.errorText}>{errors.password1}</div>
          )}

          <label htmlFor="confirm" style={S.label}>
            Confirm Password
          </label>
          <input
            id="confirm"
            type={showPw ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Repeat password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            onFocus={() => setFocusedField("password2")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("password2")}
            aria-invalid={!!errors.password2}
            required
          />
          {errors.password2 && (
            <div style={S.errorText}>{errors.password2}</div>
          )}

          <div style={S.hint}>
            <label style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                onChange={(e) => setShowPw(e.target.checked)}
                style={{ cursor: "pointer" }}
              />
              Show passwords
            </label>
          </div>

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
            {busy ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <div style={S.footer}>
          Already have an account? <Link to="/login" style={S.link}>Login</Link>
        </div>
      </div>
    </div>
  );
}