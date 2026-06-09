import { useState } from "react";

export default function ContactForm({ setJsonData, setShowPopUp }) {

    const [formData, setFormData] = useState({ "name": "", "email": "", "message": "" });
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault();
        const jsonData = {
            name: formData.name,
            email: formData.email,
            message: formData.message
        };
        setJsonData(jsonData);
        setShowPopUp(true);
        setFormData({
            name: "",
            email: "",
            message: ""
        });
    }

    return (
        <div className="row justify-content-center">
            <div className="col-lg-7 col-md-9">
                <div className="card contact-card shadow rounded-4 p-4 p-md-5">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label htmlFor="name" className="form-label fw-medium">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    name="name"
                                    placeholder="John Doe"
                                    required
                                    onChange={(e) => handleChange(e)}
                                    value={formData.name}
                                />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="email" className="form-label fw-medium">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    required
                                    onChange={(e) => handleChange(e)}
                                    value={formData.email}
                                />
                            </div>
                            <div className="col-12">
                                <label htmlFor="message" className="form-label fw-medium">
                                    Message
                                </label>
                                <textarea
                                    className="form-control"
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message here..."
                                    required
                                    onChange={(e) => handleChange(e)}
                                    value={formData.message}
                                />
                            </div>
                            <div className="col-12 text-center mt-2">
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg rounded-3 px-5"
                                >
                                    Send Message
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}