import "./about.css";

function About() {

    return (
        <section id="about" className="about">

            <div className="about-container">

                {/* Left Content */}
                <div className="about-content">

                    <p className="about-tag">
                        ABOUT AXENS SOLUTIONS
                    </p>

                    <h2>
                        Transforming Ideas Into
                        <span> Digital Solutions</span>
                    </h2>

                    <p className="about-description">
                        Axens Solutions is a technology-driven company focused on
                        building modern websites, scalable software solutions,
                        SaaS platforms, and AI-powered digital experiences that
                        help businesses grow.
                    </p>


                    <p className="about-description">
                        We combine creativity, technology, and strategic thinking
                        to deliver high-quality digital solutions tailored to
                        each client's needs.
                    </p>


                    <button className="about-btn">
                        Learn More
                    </button>

                </div>


                {/* Right Side */}
                <div className="about-card">

                    <div className="info-card">
                        <h3>Our Mission</h3>
                        <p>
                            To empower businesses with innovative technology
                            solutions that create real impact.
                        </p>
                    </div>


                    <div className="info-card">
                        <h3>Our Vision</h3>
                        <p>
                            To become a leading digital solutions provider
                            delivering future-ready experiences.
                        </p>
                    </div>

                </div>


            </div>

        </section>
    );
}


export default About;