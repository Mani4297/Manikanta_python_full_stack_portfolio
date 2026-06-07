import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        {/* Radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(230,48,48,0.07) 0%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Top corner accent */}
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-10"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(230,48,48,0.4), transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT — Text */}
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Status badge */}
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={item}>
            <h1
              style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: "clamp(3rem, 8vw, 7rem)",
                lineHeight: 0.9,
                letterSpacing: "0.02em",
              }}
            >
              <span className="block text-white">Karibandi</span>
              <span className="block shimmer-text">Manikanta</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div variants={item} className="mt-4 flex items-center gap-3">
            <div className="w-8 h-px bg-[var(--red)]" />
            <p
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Python Full Stack Developer
            </p>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={item}
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--red)",
              marginTop: "0.4rem",
            }}
          >
            ✦ Generative AI Enthusiast
          </motion.p>

          {/* Description */}
          <motion.p
            variants={item}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.45)",
              maxWidth: "520px",
              marginTop: "1.5rem",
            }}
          >
            Passionate about building scalable web applications and exploring
            AI-powered solutions through modern full-stack technologies. B.Tech IT
            Graduate · ANITS, Visakhapatnam · 2026.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-red">View Projects</a>
            <a
              href="https://drive.google.com/file/d/1ZAnqR10jfKtiQa4u3WbVet9eKdBiEpPN/view?usp=drivesdk"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Download Resume
            </a>
            <a
              href="https://github.com/Mani4297"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ padding: "0.72rem 1rem" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/karibandi-manikanta-124859395"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ padding: "0.72rem 1rem" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div variants={item} className="mt-10 flex gap-8">
            {[
              { val: "3+", label: "Projects Built" },
              { val: "8+", label: "Certifications" },
              { val: "7.31", label: "B.Tech CGPA" },
            ].map((s) => (
              <div key={s.label}>
                <p
                  style={{
                    fontFamily: "'Bebas Neue', cursive",
                    fontSize: "2rem",
                    color: "var(--red)",
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </p>
                <p
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.35)",
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — Photo card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative">
            {/* Decorative ring */}
            <div
              className="absolute inset-0 rounded-full opacity-20 animate-spin-slow"
              style={{
                border: "1px dashed var(--red)",
                borderRadius: "50%",
                width: "110%",
                height: "110%",
                top: "-5%",
                left: "-5%",
              }}
            />
            {/* Corner accents */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-[var(--red)]" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[var(--red)]" />

            {/* Photo */}
            <div
              className="relative overflow-hidden"
              style={{
                width: "340px",
                height: "420px",
                clipPath:
                  "polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px)",
                border: "1px solid rgba(230,48,48,0.2)",
              }}
            >
              <img
                src="/profile.jpeg"
                alt="Karibandi Manikanta"
                className="w-full h-full object-cover"
                style={{ filter: "contrast(1.05) saturate(0.9)" }}
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(2,2,2,0.6) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-4 left-4 right-4 glass p-3 flex items-center gap-3"
              style={{ borderRadius: "4px" }}
            >
              <div
                className="w-8 h-8 flex items-center justify-center text-sm"
                style={{
                  background: "var(--red)",
                  clipPath: "polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)",
                }}
              >
                🤖
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Rajdhani',sans-serif",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  Python Full Stack
                </p>
                <p
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: "0.65rem",
                    color: "var(--red)",
                  }}
                >
                  Gen AI Enthusiast
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[var(--red)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
