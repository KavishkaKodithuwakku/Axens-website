import "./cta.css";

function CTA() {
    return (
        <section id="cta" className="cta">

            {/* Decorative lettermark — left */}
            <div className="cta-deco cta-deco--left" aria-hidden="true">
                <span>A</span>
            </div>

            {/* Main content */}
            <div className="cta-content">
                <h2>
                    Ready To Build Something
                    <br />
                    Extraordinary?
                </h2>

                <p className="cta-desc">
                    Whether you need a website, custom software, digital
                    marketing, or AI-powered solutions, we're here to help bring
                    your vision to life.
                </p>

                <div className="cta-actions">
                    <a href="#contact" className="cta-btn cta-btn--primary">
                        Start Your Project
                    </a>
                    <a href="#portfolio" className="cta-btn cta-btn--outline">
                        View Portfolio
                    </a>
                </div>
            </div>

            {/* Decorative lettermark — right */}
            <div className="cta-deco cta-deco--right" aria-hidden="true">
                <span>A</span>
            </div>

        </section>
    );
}

export default CTA;
