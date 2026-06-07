import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../data/portfolio";

const categoryColors = {
  Frontend: "#e63030",
  Backend: "#e63030",
  Database: "#e63030",
  Tools: "#e63030",
  "AI & ML": "#e63030",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-28 px-6" ref={ref} style={{ background: "var(--bg-card)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>02 /</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Skills</span>
          </div>
          <h2 className="section-heading text-white">Tech <span className="shimmer-text">Arsenal</span></h2>
          <hr className="hr-red mt-4" style={{ maxWidth: "120px" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1 + 0.2 }}
              className="glass p-6"
              style={{ borderRadius: "4px" }}
            >
              <h3
                style={{
                  fontFamily: "'Rajdhani',sans-serif",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--red)",
                  marginBottom: "1.2rem",
                }}
              >
                {category}
              </h3>
              <div className="space-y-4">
                {items.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.75)" }}>
                        {skill.name}
                      </span>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)" }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ delay: ci * 0.1 + i * 0.05 + 0.5, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tags cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-2"
        >
          {["Python", "FastAPI", "React", "Tailwind", "SQL", "Git", "Streamlit", "Scikit-learn", "Jira", "CCNA", "REST APIs", "HTML5", "CSS3", "Pandas", "Excel", "Prompt Engineering"].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
