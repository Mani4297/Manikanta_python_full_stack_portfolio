import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-28 px-6" style={{ background: "var(--bg-card)" }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>04 /</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Certifications</span>
          </div>
          <h2 className="section-heading text-white">
            Proof of <span className="shimmer-text">Mastery</span>
          </h2>
          <hr className="hr-red mt-4" style={{ maxWidth: "120px" }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07 + 0.2 }}
              whileHover={{ y: -4 }}
              className="glass p-5 group relative overflow-hidden"
              style={{ borderRadius: "4px" }}
            >
              <div
                className="absolute top-0 left-0 w-full h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(90deg, var(--red), transparent)" }}
              />

              <div
                className="mb-3 inline-flex items-center justify-center w-8 h-8 text-sm"
                style={{
                  background: "rgba(230,48,48,0.1)",
                  border: "1px solid rgba(230,48,48,0.2)",
                  clipPath: "polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)",
                }}
              >
                🏅
              </div>

              <h3
                style={{
                  fontFamily: "'Rajdhani',sans-serif",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  lineHeight: 1.3,
                  marginBottom: "0.4rem",
                }}
                className="text-white group-hover:text-[var(--red)] transition-colors"
              >
                {cert.name}
              </h3>

              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem", color: "var(--red)", marginBottom: "0.3rem" }}>
                {cert.org}
              </p>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.25)" }}>
                {cert.year}
              </p>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-xs"
                  style={{
                    fontFamily: "'Rajdhani',sans-serif",
                    fontWeight: 600,
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--red)")}
                  onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.3)")}
                >
                  View Credential ↗
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
