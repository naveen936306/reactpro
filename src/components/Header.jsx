import React from "react";

const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
                <div className="container">
                    {/* Logo */}
                    <a className="navbar-brand fw-bold" href="/">
                        Vehicle Management
                    </a>

                    {/* Mobile Toggle */}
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

                    {/* Menu */}
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" href="/">
                                    Home
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/dashboard">
                                    Dashboard
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/vehicles">
                                    Vehicles
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/drivers">
                                    Drivers
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/trips">
                                    Trips
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/reports">
                                    Reports
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/contact">
                                    Contact
                                </a>
                            </li>
                        </ul>

                        {/* Login Button */}
                        <div className="d-flex">
                            <a
                                href="/login"
                                className="btn btn-light fw-bold px-4"
                            >
                                Login
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Header;