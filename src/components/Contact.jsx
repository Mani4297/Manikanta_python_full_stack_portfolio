import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real usage, wire to Formspree / EmailJS
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:karibandimanikanta@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 px-6" style={{ background: "var(--bg-card)" }} ref={ref}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>06 /</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Contact</span>
          </div>
          <h2 className="section-heading text-white mb-1">Let's</h2>
          <h2 className="section-heading shimmer-text mb-6">Connect</h2>
          <hr className="hr-red mb-8" style={{ maxWidth: "80px" }} />

          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(255,255,255,0.45)", maxWidth: "400px" }}>
            I'm actively looking for Python Full Stack Developer and AI-related roles.
            Whether it's a full-time position, freelance project, or just a conversation — reach out.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { label: "Email", val: "karibandimanikanta@gmail.com", href: "mailto:karibandimanikanta@gmail.com" },
              { label: "LinkedIn", val: "karibandi-manikanta-124859395", href: "https://linkedin.com/in/karibandi-manikanta-124859395" },
              { label: "GitHub", val: "Mani4297", href: "https://github.com/Mani4297" },
              { label: "Portfolio", val: "portfolio-three-nu-70.vercel.app", href: "https://portfolio-three-nu-70.vercel.app" },
              { label: "LeetCode", val: "Manikanta123411", href: "https://leetcode.com/u/Manikanta123411/" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 group">
                <span
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: "0.65rem",
                    color: "var(--red)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    minWidth: "70px",
                  }}
                >
                  {item.label}
                </span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "white")}
                  onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
                >
                  {item.val} ↗
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="glass p-8 space-y-5" style={{ borderRadius: "4px" }}>
            <h3 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--red)" }}>
              Send a Message
            </h3>

            {[
              { field: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
              { field: "email", label: "Your Email", type: "email", placeholder: "john@company.com" },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <label style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", display: "block", marginBottom: "0.4rem" }}>
                  {label}
                </label>
                <input
                  type={type}
                  required
                  placeholder={placeholder}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "white",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.9rem",
                    padding: "0.75rem 1rem",
                    outline: "none",
                    borderRadius: "2px",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--red)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>
            ))}

            <div>
              <label style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", display: "block", marginBottom: "0.4rem" }}>
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="I'd like to discuss a role / project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "white",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "0.9rem",
                  padding: "0.75rem 1rem",
                  outline: "none",
                  resize: "vertical",
                  borderRadius: "2px",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--red)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
              />
            </div>

            <button type="submit" className="btn-red w-full">
              {sent ? "Message Opened ✓" : "Send Message →"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
