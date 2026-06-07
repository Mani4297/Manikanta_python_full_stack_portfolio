import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "../data/portfolio";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>03 /</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Projects</span>
          </div>
          <h2 className="section-heading text-white">Selected <span className="shimmer-text">Work</span></h2>
          <hr className="hr-red mt-4" style={{ maxWidth: "120px" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.2 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden"
              style={{
                borderRadius: "4px",
                border: p.highlight ? "1px solid rgba(230,48,48,0.3)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {p.highlight && (
                <div
                  className="absolute top-3 right-3"
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: "0.6rem",
                    color: "var(--red)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    background: "rgba(230,48,48,0.1)",
                    padding: "0.2rem 0.5rem",
                    border: "1px solid rgba(230,48,48,0.2)",
                  }}
                >
                  Featured
                </div>
              )}

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at top left, rgba(230,48,48,0.05), transparent 70%)" }}
              />

              <div className="p-8">
                {/* Icon + title */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="text-2xl flex-shrink-0 w-12 h-12 flex items-center justify-center"
                    style={{
                      background: "rgba(230,48,48,0.08)",
                      border: "1px solid rgba(230,48,48,0.15)",
                      clipPath: "polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)",
                    }}
                  >
                    {p.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Rajdhani',sans-serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        lineHeight: 1.2,
                      }}
                      className="text-white group-hover:text-[var(--red)] transition-colors"
                    >
                      {p.title}
                    </h3>
                  </div>
                </div>

                <p
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.88rem",
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "1.2rem",
                  }}
                >
                  {p.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-red text-xs"
                      style={{ padding: "0.45rem 1rem", fontSize: "0.75rem" }}
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline text-xs"
                      style={{ padding: "0.45rem 1rem", fontSize: "0.75rem" }}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Bottom accent line */}
              <div
                className="h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "linear-gradient(90deg, var(--red), transparent)" }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center"
        >
          <a
            href="https://github.com/Mani4297"
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-block"
          >
            View All on GitHub ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
}
