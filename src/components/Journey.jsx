import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { timeline } from "../data/portfolio";

const typeColors = {
  education: "🎓",
  cert: "🏅",
  work: "💼",
};

export default function Journey() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="journey" className="py-28 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>05 /</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Journey</span>
          </div>
          <h2 className="section-heading text-white">
            The <span className="shimmer-text">Timeline</span>
          </h2>
          <hr className="hr-red mt-4" style={{ maxWidth: "120px" }} />
        </motion.div>

        <div className="relative pl-8">
          {/* Vertical line */}
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.3 }}
              className="relative mb-10 last:mb-0 group"
            >
              {/* Dot */}
              <div
                className="absolute -left-8 top-1 w-3 h-3 flex items-center justify-center"
                style={{ marginLeft: "-1px" }}
              >
                <div
                  className="w-3 h-3 rounded-full border-2 border-[var(--red)] group-hover:bg-[var(--red)] transition-colors"
                  style={{ background: "var(--bg)" }}
                />
              </div>

              <div
                className="glass p-5 group-hover:border-[rgba(230,48,48,0.2)] transition-colors"
                style={{ borderRadius: "4px" }}
              >
                <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span>{typeColors[item.type]}</span>
                    <h3
                      style={{
                        fontFamily: "'Rajdhani',sans-serif",
                        fontWeight: 700,
                        fontSize: "1rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                      className="text-white"
                    >
                      {item.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontFamily: "'Bebas Neue',cursive",
                      fontSize: "1.1rem",
                      color: "var(--red)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                <p
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: "0.7rem",
                    color: "var(--red)",
                    marginBottom: "0.5rem",
                    opacity: 0.8,
                  }}
                >
                  {item.org}
                </p>

                <p
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
