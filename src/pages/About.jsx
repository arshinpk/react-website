const features = [
    {
        icon: "bi-bullseye",
        title: "Our Mission",
        description:
            "To redefine automotive excellence by merging iconic design with sustainable electric innovation for drivers everywhere.",
    },
    {
        icon: "bi-eye",
        title: "Our Vision",
        description:
            "A future where every vehicle on the road is cleaner, smarter, and built with the driver in mind.",
    },
    {
        icon: "bi-heart",
        title: "Our Values",
        description:
            "Integrity, craftsmanship, and a relentless pursuit of quality guide everything we create.",
    },
];

export default function About() {
    return (
        <section className="page-section">
            <div className="container">
                <div className="text-center mb-5">
                    <h1 className="fw-bold mb-3">About Us</h1>
                    <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
                        Car World is a forward-thinking automotive brand dedicated to bringing
                        classic elegance into the electric era. Since our founding, we have
                        pushed boundaries to create vehicles that inspire passion and respect
                        the planet.
                    </p>
                </div>

                <div className="row g-4 mb-5">
                    {features.map((feature) => (
                        <div className="col-md-4" key={feature.title}>
                            <div className="card feature-card h-100 shadow-sm rounded-4 p-4">
                                <div className="feature-icon mb-3">
                                    <i className={`bi ${feature.icon}`} />
                                </div>
                                <h5 className="fw-semibold mb-2">{feature.title}</h5>
                                <p className="text-muted mb-0">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row align-items-center g-4 bg-light rounded-4 p-4 p-lg-5 shadow-sm">
                    <div className="col-lg-6">
                        <h3 className="fw-bold mb-3">Crafted for the Future</h3>
                        <p className="text-muted mb-3">
                            Every model in our lineup is engineered with precision and care.
                            From aerodynamic silhouettes to cutting-edge battery technology,
                            we leave no detail overlooked.
                        </p>
                        <p className="text-muted mb-0">
                            Our team of designers, engineers, and enthusiasts work together
                            to deliver a driving experience that feels both familiar and
                            refreshingly new.
                        </p>
                    </div>
                    <div className="col-lg-6">
                        <div className="row g-3 text-center">
                            <div className="col-6">
                                <div className="bg-white rounded-4 shadow-sm p-4">
                                    <i className="bi bi-award text-primary fs-2 mb-2 d-block" />
                                    <h4 className="fw-bold mb-0">15+</h4>
                                    <small className="text-muted">Industry Awards</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="bg-white rounded-4 shadow-sm p-4">
                                    <i className="bi bi-people text-primary fs-2 mb-2 d-block" />
                                    <h4 className="fw-bold mb-0">50K+</h4>
                                    <small className="text-muted">Happy Customers</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="bg-white rounded-4 shadow-sm p-4">
                                    <i className="bi bi-globe text-primary fs-2 mb-2 d-block" />
                                    <h4 className="fw-bold mb-0">30+</h4>
                                    <small className="text-muted">Countries Served</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="bg-white rounded-4 shadow-sm p-4">
                                    <i className="bi bi-recycle text-primary fs-2 mb-2 d-block" />
                                    <h4 className="fw-bold mb-0">100%</h4>
                                    <small className="text-muted">Electric Fleet</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
