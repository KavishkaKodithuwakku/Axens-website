import { useState } from "react";
import "./faq.css";

const faqs = [
    {
        id: "timeline",
        question: "How long does a project take?",
        answer:
            "Most websites are delivered within 2–6 weeks, while larger custom solutions typically take 6–12 weeks. A detailed project timeline will be shared after the initial consultation.",
    },
    {
        id: "pricing",
        question: "What is your pricing?",
        answer:
            "Our pricing depends on the scope and complexity of your project. We offer flexible packages for startups and established businesses alike. Contact us for a custom quote tailored to your needs.",
    },
    {
        id: "support",
        question: "Do you provide support?",
        answer:
            "Yes. We offer ongoing maintenance and support plans after launch. Whether you need bug fixes, updates, or new features, we're here to keep your product running smoothly.",
    },
    {
        id: "custom-software",
        question: "Can you build custom software?",
        answer:
            "Absolutely. We specialize in custom SaaS platforms, internal tools, automation systems, and AI-powered applications built specifically around your business workflows.",
    },
    {
        id: "marketing",
        question: "Do you offer marketing after launch?",
        answer:
            "Yes. We provide digital marketing services including SEO, social media management, Google Ads, and content strategy to help you grow your audience after launch.",
    },
];

/* ── Chevron Icon ─────────────────────────────────────────── */
function ChevronIcon({ open }) {
    return (
        <svg
            className={`faq-chevron ${open ? "faq-chevron--open" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="6 9 12 15 18 9" />
        </svg>
    );
}

/* ── Component ────────────────────────────────────────────── */
function FAQ() {
    const [openId, setOpenId] = useState("timeline");

    const toggle = (id) => setOpenId(openId === id ? null : id);

    return (
        <section id="faq" className="faq">

            {/* Header */}
            <div className="faq-header">
                <p className="faq-tag">SUPPORT</p>
                <h2>
                    Frequently Asked <span>Question</span>
                </h2>
            </div>

            {/* Accordion */}
            <div className="faq-list">
                {faqs.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                        <div
                            key={item.id}
                            className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggle(item.id)}
                                aria-expanded={isOpen}
                            >
                                <span>{item.question}</span>
                                <ChevronIcon open={isOpen} />
                            </button>

                            <div
                                className="faq-answer-wrap"
                                style={{ maxHeight: isOpen ? "200px" : "0px" }}
                            >
                                <p className="faq-answer">{item.answer}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

        </section>
    );
}

export default FAQ;
