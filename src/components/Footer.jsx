export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid rgba(255,255,255,0.04)", padding: "2rem 1.5rem" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "1.4rem", color: "var(--red)", letterSpacing: "0.05em" }}>KM</span>
          <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
            Karibandi Manikanta
          </span>
        </div>
        <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem", color: "rgba(255,255,255,0.2)", textAlign: "center" }}>
          Python Full Stack Developer · Generative AI Enthusiast · Visakhapatnam, India
        </p>
        <div className="flex gap-5">
          {[
            { label: "GitHub", href: "https://github.com/Mani4297" },
            { label: "LinkedIn", href: "https://linkedin.com/in/karibandi-manikanta-124859395" },
            { label: "Email", href: "mailto:karibandimanikanta@gmail.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: "'Rajdhani',sans-serif",
                fontWeight: 600,
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--red)")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.25)")}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
