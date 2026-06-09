import { NavLink } from "react-router-dom";
import logo from "../assets/mini-logo.svg";

const navLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " active" : ""}`;

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light site-navbar sticky-top shadow-sm py-3">
            <div className="container">
                <NavLink className="navbar-brand d-flex align-items-center" to="/">
                    <img
                        src={logo}
                        alt="Car World logo"
                        className="me-2"
                    />
                    <span className="fw-bold fs-5">Car World</span>
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-lg-1">
                        <li className="nav-item">
                            <NavLink to="/" className={navLinkClass} end>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/about" className={navLinkClass}>
                                About Us
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/contact" className={navLinkClass}>
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
