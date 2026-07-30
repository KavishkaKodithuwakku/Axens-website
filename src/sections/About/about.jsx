import "./about.css";

function About() {
    return (
        <section id="about" className="about">

            <div className="about-container">

                {/* Left Side — Visual Panel */}
                <div className="about-visual">
                    <div className="about-image-placeholder">
                        {/* Replace with <img> when ready */}
                    </div>
                </div>

                {/* Right Content */}
                <div className="about-content">

                    <p className="about-tag">WHO WE ARE</p>

                    <h2>
                        Your Digital Growth
                        <br />
                        <span>Partner</span>
                    </h2>

                    <p className="about-description">
                        Axens Solutions is a modern digital agency helping
                        businesses build, launch, and grow through innovative
                        technology.
                        <br />
                        From custom websites and SaaS platforms to UI/UX design,
                        digital marketing, AI automation, and creative media—we
                        create complete digital solutions under one roof.
                    </p>

                </div>

            </div>

        </section>
    );
}


export default About;