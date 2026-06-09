import { useState } from "react";
import ContactForm from "../components/ContactForm";
import PopUp from "../components/popUp";


export default function Contact() {
    const [showPopup, setShowPopUp] = useState(false);
    const [jsonData, setJsonData] = useState({});

    function onClosePopUp() {
        setShowPopUp(false);
    }
    return (
        <section className="page-section bg-light">
            <div className="container">
                <div className="text-center mb-5">
                    <h1 className="fw-bold mb-3">Contact Us</h1>
                    <p className="text-muted mx-auto" style={{ maxWidth: "550px" }}>
                        Have a question or want to learn more? Fill out the form below
                        and our team will respond within 24 hours.
                    </p>
                </div>
                <ContactForm setJsonData={setJsonData} setShowPopUp={setShowPopUp} />
            </div>
            <PopUp data={jsonData} show={showPopup} onClose={onClosePopUp} />
        </section>
    );
}
