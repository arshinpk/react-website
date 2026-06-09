import { Link } from "react-router-dom";
import banner from "../assets/banner.webp";

export default function Home() {
    return (
        <>
            <section className="hero-section position-relative">
                <img
                    src={banner}
                    alt="Car World hero banner"
                    className="hero-image w-100"
                />
                <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100" />
                <div className="hero-content position-absolute top-50 start-50 translate-middle text-center text-white px-3">
                    <h1 className="display-4 fw-bold mb-3">
                        Welcome to Car World
                    </h1>
                    <p className="lead mb-4 mx-auto" style={{ maxWidth: "600px" }}>
                        Explore timeless design blended with forward-thinking innovation —
                        propelling a beloved classic confidently into the electric age.
                    </p>
                    <Link to="/about" className="btn btn-primary btn-lg rounded-3 px-4">
                        Learn More
                    </Link>
                </div>
            </section>

            <section className="page-section bg-light">
                <div className="container text-center">
                    <h2 className="fw-bold mb-3">Why Choose Us</h2>
                    <p className="text-muted mb-5 mx-auto" style={{ maxWidth: "600px" }}>
                        We combine craftsmanship, technology, and sustainability to deliver
                        an exceptional driving experience for the modern world.
                    </p>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="p-4">
                                <i className="bi bi-lightning-charge-fill text-primary fs-1 mb-3 d-block" />
                                <h5 className="fw-semibold">Electric Performance</h5>
                                <p className="text-muted mb-0">
                                    Powerful, efficient motors designed for the road ahead.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4">
                                <i className="bi bi-shield-check text-primary fs-1 mb-3 d-block" />
                                <h5 className="fw-semibold">Built to Last</h5>
                                <p className="text-muted mb-0">
                                    Premium materials and rigorous safety standards you can trust.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4">
                                <i className="bi bi-gear-wide-connected text-primary fs-1 mb-3 d-block" />
                                <h5 className="fw-semibold">Smart Technology</h5>
                                <p className="text-muted mb-0">
                                    Intuitive features that keep you connected on every journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
