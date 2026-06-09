const socialLinks = [
    { icon: "bi-facebook", label: "Facebook", href: "#" },
    { icon: "bi-twitter-x", label: "Twitter", href: "#" },
    { icon: "bi-linkedin", label: "LinkedIn", href: "#" },
    { icon: "bi-instagram", label: "Instagram", href: "#" },
];

export default function Footer() {
    return (
        <footer className="site-footer text-white text-center py-5 mt-auto">
            <div className="container">
                <p className="fw-semibold fs-5 mb-3">Car World</p>
                <p className="text-white-50 mb-4 mx-auto" style={{ maxWidth: "500px" }}>
                    Driving innovation forward with design, technology, and sustainability.
                </p>
                <div className="d-flex justify-content-center gap-3 mb-4">
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="social-link"
                            aria-label={link.label}
                        >
                            <i className={`bi ${link.icon}`} />
                        </a>
                    ))}
                </div>
                <hr className="border-secondary opacity-25 mx-auto" style={{ maxWidth: "400px" }} />
                <p className="text-white-50 mb-0 mt-3 small">
                    &copy; {new Date().getFullYear()} Car World. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
