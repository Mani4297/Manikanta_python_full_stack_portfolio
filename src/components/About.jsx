import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: "0.7rem",
                color: "var(--red)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              01 /
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: "0.7rem",
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              About Me
            </span>
          </div>

          <h2 className="section-heading text-white mb-2">
            Building the
          </h2>
          <h2 className="section-heading shimmer-text mb-6">
            Future with Code
          </h2>
          <hr className="hr-red mb-8" />

          <div
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.55)",
            }}
            className="space-y-4"
          >
            <p>
              I'm <strong className="text-white">Karibandi Manikanta</strong>, a B.Tech IT graduate from ANITS, Visakhapatnam
              (2026), specialising in Python Full Stack Development and Generative AI.
            </p>
            <p>
              My journey began with a Diploma in Computer Engineering, progressed through industry
              certifications in networking (CCNA), cybersecurity, and machine learning, and culminated
              in building production-grade projects that blend backend engineering with intelligent AI tooling.
            </p>
            <p>
              I'm currently enrolled in NxtWave's CCBP 4.0 Python Full Stack + Generative AI program
              and actively targeting roles in software development, AI, and data-driven product companies.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {["B.Tech IT · 2026", "CCNA Certified", "Python Developer", "GenAI Enthusiast", "Open to Remote"].map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </motion.div>

        {/* Right — highlight cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { icon: "🐍", title: "Python Backend", desc: "FastAPI, REST APIs, automation scripts, ML pipelines" },
            { icon: "⚛️", title: "Frontend React", desc: "React, JavaScript, Tailwind CSS, responsive UI" },
            { icon: "🤖", title: "Generative AI", desc: "Prompt engineering, LLM tools, AI-powered content generation" },
            { icon: "🗃️", title: "Data & SQL", desc: "MySQL, data analysis, Excel dashboards, KPI tracking" },
            { icon: "🌐", title: "Networking", desc: "CCNA certified — TCP/IP, routing, switching, network security" },
            { icon: "🛠️", title: "Dev Tools", desc: "Git, GitHub, Jira, Streamlit, VS Code" },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3 }}
              whileHover={{ y: -4 }}
              className="glass p-4 group cursor-default"
              style={{ borderRadius: "4px" }}
            >
              <div className="text-2xl mb-2">{c.icon}</div>
              <p
                style={{
                  fontFamily: "'Rajdhani',sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
                className="text-white group-hover:text-[var(--red)] transition-colors mb-1"
              >
                {c.title}
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.35)",
                  lineHeight: 1.5,
                }}
              >
                {c.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
