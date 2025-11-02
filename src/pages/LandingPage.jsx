import { useEffect, useState } from "react";
import { Link} from "react-router";

const theme = {
  teal: "#007575",
  tealHover: "#005a5a",
  purple: "#667eea",
  purpleDark: "#764ba2",
  white: "#fff",
};

const S = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    overflow: "hidden",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 32px",
    position: "relative",
    zIndex: 10,
  },
  logo: {
    fontSize: 28,
    fontWeight: 700,
    color: theme.white,
    letterSpacing: "-0.5px",
  },
  navLinks: { display: "flex", gap: 16 },
  navBtn: {
    padding: "10px 24px",
    background: "transparent",
    color: theme.white,
    border: "2px solid rgba(255,255,255,0.3)",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 15,
    fontWeight: 600,
    transition: "all 0.3s ease",
    textDecoration: "none",
  },
  navBtnSolid: {
    background: theme.white,
    color: theme.teal,
    border: "2px solid transparent",
  },
  hero: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "80px 32px",
    textAlign: "center",
    position: "relative",
    zIndex: 10,
  },
  heroTitle: {
    fontSize: 64,
    fontWeight: 800,
    color: theme.white,
    marginBottom: 24,
    lineHeight: 1.1,
    letterSpacing: "-1px",
  },
  heroSubtitle: {
    fontSize: 22,
    color: "rgba(255,255,255,0.9)",
    marginBottom: 40,
    lineHeight: 1.6,
    maxWidth: 700,
    marginInline: "auto",
  },
  ctaButtons: {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 40,
  },
  ctaBtn: {
    padding: "16px 40px",
    fontSize: 18,
    fontWeight: 700,
    borderRadius: 12,
    cursor: "pointer",
    transition: "all 0.3s ease",
    border: "none",
    textDecoration: "none",
    display: "inline-block",
  },
  ctaPrimary: {
    background: theme.white,
    color: theme.teal,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  ctaSecondary: {
    background: "transparent",
    color: theme.white,
    border: "3px solid rgba(255,255,255,0.9)",
  },
  features: {
    maxWidth: 1200,
    margin: "100px auto",
    padding: "0 32px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 32,
    position: "relative",
    zIndex: 10,
  },
  featureCard: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: 32,
    borderRadius: 20,
    border: "2px solid rgba(255,255,255,0.2)",
    transition: "all 0.3s ease",
  },
  featureCardHover: {
    background: "rgba(255,255,255,0.25)",
    transform: "translateY(-8px)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  featureIcon: { fontSize: 48, marginBottom: 20 },
  featureTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: theme.white,
    marginBottom: 12,
  },
  featureDesc: {
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.6,
  },
  decorCircle: {
    position: "absolute",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.1)",
    zIndex: 1,
  },
  footer: {
    textAlign: "center",
    padding: "60px 32px",
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    position: "relative",
    zIndex: 10,
  },
};

export default function LandingPage() {
  const [hoverStates, setHoverStates] = useState({});
  const [btnHover, setBtnHover] = useState({});
  const [authed, setAuthed] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const sync = () => setAuthed(!!localStorage.getItem("token"));
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const setHover = (key, val) => setHoverStates((s) => ({ ...s, [key]: val }));
  const setBtnHoverState = (key, val) =>
    setBtnHover((s) => ({ ...s, [key]: val }));

  const features = [
    {
      icon: "✨",
      title: "Simple & Intuitive",
      desc: "Build your professional resume in minutes with our easy-to-use interface. No design skills required.",
    },
    {
      icon: "🎨",
      title: "Beautiful Templates",
      desc: "Choose from professionally designed templates that make you stand out from the crowd.",
    },
    {
      icon: "📄",
      title: "Export to PDF",
      desc: "Download your resume as a polished PDF ready to send to employers instantly.",
    },
    {
      icon: "💾",
      title: "Auto-Save",
      desc: "Never lose your work. Your resume is automatically saved as you build it.",
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      desc: "Your data is protected with industry-standard security. Only you have access to your resume.",
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      desc: "Built with modern technology for a smooth, responsive experience on any device.",
    },
  ];

  return (
    <div style={S.page}>
      {/* Decorative Elements */}
      <div
        style={{
          ...S.decorCircle,
          width: 400,
          height: 400,
          top: -200,
          right: -200,
        }}
      />
      <div
        style={{
          ...S.decorCircle,
          width: 300,
          height: 300,
          bottom: -150,
          left: -150,
        }}
      />
      <div
        style={{
          ...S.decorCircle,
          width: 200,
          height: 200,
          top: "50%",
          right: "10%",
        }}
      />

      <nav style={S.nav}>
        <div style={S.logo}>BuildMate</div>
        <div style={S.navLinks}>
          {!authed ? (
            <>
              <Link
                to="/login"
                style={{
                  ...S.navBtn,
                  ...(hoverStates.loginNav
                    ? { background: "rgba(255,255,255,0.1)" }
                    : {}),
                }}
                onMouseEnter={() => setHover("loginNav", true)}
                onMouseLeave={() => setHover("loginNav", false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                style={{
                  ...S.navBtn,
                  ...S.navBtnSolid,
                  ...(hoverStates.signupNav
                    ? {
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                      }
                    : {}),
                }}
                onMouseEnter={() => setHover("signupNav", true)}
                onMouseLeave={() => setHover("signupNav", false)}
              >
                Sign Up
              </Link>
            </>
          ) : (
            <Link
              to="/builder"
              style={{ ...S.navBtn, ...S.navBtnSolid }}
              onMouseEnter={() => setHover("dashNav", true)}
              onMouseLeave={() => setHover("dashNav", false)}
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </nav>

      <section style={S.hero}>
        <h1 style={S.heroTitle}>
          Build Your Dream Resume
          <br />
          In Minutes
        </h1>
        <p style={S.heroSubtitle}>
          Create a professional, ATS-friendly resume that gets you noticed.
          Simple, powerful, and completely free to start.
        </p>
        <div style={S.ctaButtons}>
          {!authed ? (
            <>
              <Link
                to="/signup"
                style={{
                  ...S.ctaBtn,
                  ...S.ctaPrimary,
                  ...(btnHover.primary
                    ? {
                        transform: "translateY(-4px)",
                        boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                      }
                    : {}),
                }}
                onMouseEnter={() => setBtnHoverState("primary", true)}
                onMouseLeave={() => setBtnHoverState("primary", false)}
              >
                Get Started Free
              </Link>
              <Link
                to="/login"
                style={{
                  ...S.ctaBtn,
                  ...S.ctaSecondary,
                  ...(btnHover.secondary
                    ? {
                        background: "rgba(255,255,255,0.1)",
                        transform: "translateY(-4px)",
                      }
                    : {}),
                }}
                onMouseEnter={() => setBtnHoverState("secondary", true)}
                onMouseLeave={() => setBtnHoverState("secondary", false)}
              >
                View Demo
              </Link>
            </>
          ) : (
            <Link
              to="/builder"
              style={{
                ...S.ctaBtn,
                ...S.ctaPrimary,
                ...(btnHover.dashboard
                  ? {
                      transform: "translateY(-4px)",
                      boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                    }
                  : {}),
              }}
              onMouseEnter={() => setBtnHoverState("dashboard", true)}
              onMouseLeave={() => setBtnHoverState("dashboard", false)}
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>

      {/* Features */}
      <section style={S.features}>
        {features.map((feature, i) => (
          <div
            key={i}
            style={{
              ...S.featureCard,
              ...(hoverStates[`feature${i}`] ? S.featureCardHover : {}),
            }}
            onMouseEnter={() => setHover(`feature${i}`, true)}
            onMouseLeave={() => setHover(`feature${i}`, false)}
          >
            <div style={S.featureIcon}>{feature.icon}</div>
            <h3 style={S.featureTitle}>{feature.title}</h3>
            <p style={S.featureDesc}>{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section style={{ ...S.hero, paddingTop: 60, paddingBottom: 60 }}>
        <h2 style={{ ...S.heroTitle, fontSize: 48, marginBottom: 20 }}>
          Ready to Land Your Dream Job?
        </h2>
        <p style={{ ...S.heroSubtitle, fontSize: 18, marginBottom: 32 }}>
          Join thousands of professionals who've built their resumes with
          BuildMate
        </p>
        {!authed ? (
          <Link
            to="/signup"
            style={{
              ...S.ctaBtn,
              ...S.ctaPrimary,
              ...(btnHover.ctaFinal
                ? {
                    transform: "translateY(-4px)",
                    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                  }
                : {}),
            }}
            onMouseEnter={() => setBtnHoverState("ctaFinal", true)}
            onMouseLeave={() => setBtnHoverState("ctaFinal", false)}
          >
            Start Building Now
          </Link>
        ) : (
          <Link
            to="/builder"
            style={{
              ...S.ctaBtn,
              ...S.ctaPrimary,
              ...(btnHover.ctaDash
                ? {
                    transform: "translateY(-4px)",
                    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                  }
                : {}),
            }}
            onMouseEnter={() => setBtnHoverState("ctaDash", true)}
            onMouseLeave={() => setBtnHoverState("ctaDash", false)}
          >
            Open Dashboard
          </Link>
        )}
      </section>

      <footer style={S.footer}>
        <p>© 2025 BuildMate. Crafted with care for job seekers everywhere.</p>
      </footer>
    </div>
  );
}
