import "./whyus.css";

const reasons = [
    {
        id: "innovation",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
        ),
        title: "Innovation First",
        desc: "Modern technologies for future-ready businesses.",
    },
    {
        id: "business",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
        ),
        title: "Business Focused",
        desc: "Solutions built around your business goals.",
    },
    {
        id: "quality",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: "Quality Guaranteed",
        desc: "Reliable, scalable, and secure digital products.",
    },
    {
        id: "partnership",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        title: "Long-Term Partnership",
        desc: "Continuous support and continuous improvement.",
    },
];

function WhyUs() {
    return (
        <section id="why-us" className="whyus">

            {/* Header Row */}
            <div className="whyus-header">
                <div className="whyus-title">
                    <h2>
                        Why Choose
                        <br />
                        <span>AXENS</span>
                    </h2>
                </div>
                <p className="whyus-header-desc">
                    We combine creativity, technology, and strategy to deliver
                    digital solutions that help businesses grow faster, work
                    smarter, and achieve lasting success.
                </p>
            </div>

            {/* Cards Row */}
            <div className="whyus-cards">
                {reasons.map((r) => (
                    <div className="whyus-card" key={r.id}>
                        <div className="whyus-card-icon">{r.icon}</div>
                        <div className="whyus-card-body">
                            <h3>{r.title}</h3>
                            <p>{r.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default WhyUs;
