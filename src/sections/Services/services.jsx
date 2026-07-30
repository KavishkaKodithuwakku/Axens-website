import "./services.css";

const services = [
    {
        id: "web-development",
        title: "Web Development",
        description:
            "Responsive, high-performance websites built to engage visitors and convert them into customers.",
        items: [
            "Business Websites",
            "Landing Pages",
            "E-Commerce",
            "Custom Web Apps",
        ],
        visual: "web",
    },
    {
        id: "saas-development",
        title: "SaaS Development",
        description:
            "Scalable cloud-based software designed to automate processes and support business growth.",
        items: [
            "Dashboards",
            "Booking Platforms",
            "SaaS MVPs",
            "Custom Software",
        ],
        visual: "saas",
        reverse: true,
    },
    {
        id: "ui-ux-design",
        title: "UI / UX Design",
        description:
            "Beautiful, intuitive digital experiences designed around real users.",
        items: [
            "Mobile Apps",
            "Web Apps",
            "Design Systems",
            "Prototypes",
        ],
        visual: "design",
    },
    {
        id: "digital-marketing",
        title: "Digital Marketing",
        description:
            "Marketing strategies that attract, convert, and retain customers.",
        items: [
            "Social Media Marketing",
            "Google Ads",
            "SEO",
            "Content Strategy",
        ],
        visual: "marketing",
        reverse: true,
    },
    {
        id: "creative-media",
        title: "Creative Media",
        description:
            "Professional visual content that strengthens your brand and tells your story.",
        items: [
            "Brand Videos",
            "Commercials",
            "Product Photography",
            "Documentary Production",
        ],
        visual: "media",
    },
];

/* ── Visual Panels ───────────────────────────────────────── */

function WebVisual() {
    return (
        <div className="svc-visual svc-visual--web">
            <div className="visual-browser">
                <div className="browser-bar">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <div className="browser-url" />
                </div>
                <div className="browser-body">
                    <div className="browser-row">
                        <span className="gh-icon">⬡</span>
                        <div className="bar bar--long" />
                    </div>
                    <div className="browser-row">
                        <span className="gh-icon">◎</span>
                        <div className="bar bar--med" />
                    </div>
                    <div className="browser-row">
                        <div className="bar bar--short" />
                    </div>
                    <div className="browser-row">
                        <div className="bar bar--shorter" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function SaasVisual() {
    return (
        <div className="svc-visual svc-visual--saas">
            <div className="cmd-palette">
                <div className="cmd-search">
                    <span className="cmd-icon">⌘</span>
                    <div className="bar bar--long" />
                </div>
                <div className="cmd-results">
                    <div className="cmd-item cmd-item--active">
                        <div className="bar bar--med" />
                    </div>
                    <div className="cmd-item">
                        <div className="bar bar--short" />
                    </div>
                    <div className="cmd-item">
                        <div className="bar bar--shorter" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function DesignVisual() {
    return (
        <div className="svc-visual svc-visual--design">
            <div className="icon-grid">
                {["⊕", "✕", "↻", "⊞", "▤"].map((icon, i) => (
                    <div className="icon-bubble" key={i}>
                        <span>{icon}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function MarketingVisual() {
    return (
        <div className="svc-visual svc-visual--marketing">
            <div className="chart-wrap">
                <div className="chart-bars">
                    {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
                        <div
                            className="chart-bar"
                            key={i}
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
                <div className="chart-line" />
                <div className="chart-dot" />
            </div>
        </div>
    );
}

function MediaVisual() {
    return (
        <div className="svc-visual svc-visual--media">
            <div className="icon-grid">
                {["⊕", "✕", "↻", "⊞", "▤"].map((icon, i) => (
                    <div className="icon-bubble icon-bubble--media" key={i}>
                        <span>{icon}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

const visuals = {
    web: <WebVisual />,
    saas: <SaasVisual />,
    design: <DesignVisual />,
    marketing: <MarketingVisual />,
    media: <MediaVisual />,
};

/* ── Component ───────────────────────────────────────────── */

function Services() {
    return (
        <section id="services" className="services">

            {/* Section Header */}
            <div className="svc-header">
                <div className="svc-header-left">
                    <p className="svc-tag">WHAT WE DO</p>
                    <h2>
                        Everything You Need
                        <br />
                        To <span>Grow Digitally</span>
                    </h2>
                </div>
                <p className="svc-header-desc">
                    Whether you're launching a startup or scaling an established
                    business, we provide end-to-end digital solutions designed
                    for measurable growth.
                </p>
            </div>

            {/* Service Blocks */}
            <div className="svc-list">
                {services.map((svc) => (
                    <div
                        key={svc.id}
                        className={`svc-block ${svc.reverse ? "svc-block--reverse" : ""}`}
                    >
                        {/* Visual Panel */}
                        <div className="svc-panel">
                            {visuals[svc.visual]}
                        </div>

                        {/* Text Content */}
                        <div className="svc-info">
                            <h3>{svc.title}</h3>
                            <p className="svc-desc">{svc.description}</p>
                            <ul className="svc-items">
                                {svc.items.map((item) => (
                                    <li key={item}>
                                        <span className="svc-bullet">›</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default Services;
