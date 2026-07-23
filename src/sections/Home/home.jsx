import "./home.css";

function Home() {
  return (
    <section id="home" className="home">

      {/* Background radial glow blobs */}
      <div className="home-blob home-blob--blue"  aria-hidden="true" />
      <div className="home-blob home-blob--teal"  aria-hidden="true" />

      {/* Hero Content */}
      <div className="home-content">

        {/* Tag line */}
        <p className="home-tagline">
          <span>SaaS</span>
          <span className="dot">•</span>
          <span>Web Development</span>
          <span className="dot">•</span>
          <span>Digital Marketing</span>
          <span className="dot">•</span>
          <span>AI Solutions</span>
        </p>

        {/* Heading */}
        <h1 className="home-heading">
          Building Digital Experiences That <br />
          <span className="home-heading--highlight">Drive Business Growth</span>
        </h1>

        {/* Sub-heading */}
        <p className="home-subheading">
          We help startups, businesses, and growing brands build modern websites,
          scalable software, and high-performing digital experiences through
          strategy, design, and technology.
        </p>

        {/* CTAs */}
        <div className="home-cta-group">
          <a href="#contact" className="btn btn--primary">Start Your Project</a>
          <a href="#portfolio" className="btn btn--outline">View Portfolio</a>
        </div>

      </div>

      {/* Stats Bar */}
      <div className="home-stats">

        <div className="stat-item">
          <span className="stat-number">10+</span>
          <span className="stat-label">Projects Completed</span>
        </div>

        <div className="stat-divider" aria-hidden="true" />

        <div className="stat-item">
          <span className="stat-number">20+</span>
          <span className="stat-label">Services</span>
        </div>

        <div className="stat-divider" aria-hidden="true" />

        <div className="stat-item">
          <span className="stat-number">10+</span>
          <span className="stat-label">Technologies</span>
        </div>

        <div className="stat-divider" aria-hidden="true" />

        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Support</span>
        </div>

      </div>

    </section>
  );
}

export default Home;
