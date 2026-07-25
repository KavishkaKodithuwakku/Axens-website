import { useEffect, useRef, useState } from "react";
import "./home.css";

/* ─────────────────────────────────────────────────────────────
   Count-up hook
───────────────────────────────────────────────────────────── */
function useCountUp(end, duration = 2000, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start || end == null) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);

  return value;
}

/* ─────────────────────────────────────────────────────────────
   Stat item
───────────────────────────────────────────────────────────── */
function StatItem({ end, suffix, label, started }) {
  const count = useCountUp(end, 2000, started);
  const display = end != null ? count : "24";
  return (
    <div className="stat-item">
      <span className="stat-number">{display}<span className="stat-suffix">{suffix}</span></span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Home
───────────────────────────────────────────────────────────── */
function Home() {
  const statsRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); io.disconnect(); } },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stats = [
    { end: 10,   suffix: "+",  label: "Projects Completed" },
    { end: 20,   suffix: "+",  label: "Services"           },
    { end: 10,   suffix: "+",  label: "Technologies"       },
    { end: null, suffix: "/7", label: "Support"            },
  ];

  return (
    <section id="home" className="home">

      {/* Ambient glows */}
      <div className="home-glow home-glow--blue"   aria-hidden="true" />
      <div className="home-glow home-glow--teal"   aria-hidden="true" />

      {/* ── Hero copy ── */}
      <div className="home-content">

        {/* Tagline */}
        <p className="home-tagline">
          SaaS&nbsp;•&nbsp;Web Development&nbsp;•&nbsp;Digital Marketing&nbsp;•&nbsp;AI Solutions
        </p>

        {/* Heading */}
        <h1 className="home-heading">
          Building Digital Experiences That
          <span className="home-heading__teal"> Drive Business Growth</span>
        </h1>

        {/* Sub-heading */}
        <p className="home-subheading">
          We help startups, businesses, and growing brands build modern websites, scalable software, and high-performing<br />
          digital experiences through strategy, design, and technology.
        </p>

        {/* CTAs */}
        <div className="home-ctas">
          <a href="#contact"   className="cta cta--primary">Start Your Project</a>
          <a href="#portfolio" className="cta cta--ghost">View Portfolio</a>
        </div>

      </div>

      {/* ── Stats ── */}
      <div className="home-stats" ref={statsRef}>
        {stats.map((s, i) => (
          <StatItem key={i} end={s.end} suffix={s.suffix} label={s.label} started={started} />
        ))}
      </div>

    </section>
  );
}

export default Home;
