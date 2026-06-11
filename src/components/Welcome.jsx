import React from "react";

const Welcome = () => {
    return (
        <>
 

            {/* Hero Section */}
            <section
                className="py-5"
                style={{
                    minHeight: "50vh",
                    background:
                        "linear-gradient(to right, #0d6efd, #0dcaf0)",
                }}
            >
                <div className="container">
                    <div className="row align-items-center">
                        
                        <div className="col-lg-6 text-white">
                            <h1 className="display-3 fw-bold">
                                Vehicle Management System
                            </h1>

                            <p className="lead mt-4">
                                Manage your vehicles, drivers, trips,
                                maintenance, fuel expenses and reports
                                from one powerful dashboard.
                            </p>

                            <div className="mt-4">
                                <a
                                    href="/login"
                                    className="btn btn-light btn-lg me-3"
                                >
                                    Login
                                </a>

                                <button className="btn btn-outline-light btn-lg">
                                    Learn More
                                </button>
                            </div>
                        </div>

                        <div className="col-lg-6 text-center">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                                alt="Vehicle"
                                className="img-fluid"
                                style={{ maxHeight: "400px" }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">
                            System Features
                        </h2>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-3">
                            <div className="card shadow border-0 h-100">
                                <div className="card-body text-center">
                                    <h1>🚘</h1>
                                    <h5>Vehicle Tracking</h5>
                                    <p>
                                        Manage all vehicle details in one place.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow border-0 h-100">
                                <div className="card-body text-center">
                                    <h1>👨‍✈️</h1>
                                    <h5>Driver Management</h5>
                                    <p>
                                        Maintain driver records and licenses.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow border-0 h-100">
                                <div className="card-body text-center">
                                    <h1>⛽</h1>
                                    <h5>Fuel Monitoring</h5>
                                    <p>
                                        Track fuel usage and expenses.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow border-0 h-100">
                                <div className="card-body text-center">
                                    <h1>📊</h1>
                                    <h5>Reports</h5>
                                    <p>
                                        Generate detailed vehicle reports.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 
        </>
    );
};

export default Welcome;