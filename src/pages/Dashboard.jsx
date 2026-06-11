import React, { useState } from "react";

const Dashboard = ({ driver, onLogout }) => {
    const { allocation } = driver;
    const [tripStarted, setTripStarted] = useState(false);
    const [currentKm, setCurrentKm] = useState(allocation?.end_km || 0);
    const [logOpen, setLogOpen] = useState(false);
    const [newKmInput, setNewKmInput] = useState("");

    const handleStartTrip = () => {
        setTripStarted(!tripStarted);
    };

    const handleUpdateKm = (e) => {
        e.preventDefault();
        const kmVal = parseInt(newKmInput);
        if (!isNaN(kmVal) && kmVal > currentKm) {
            setCurrentKm(kmVal);
            setLogOpen(false);
            setNewKmInput("");
        } else {
            alert("New odometer reading must be greater than current reading (" + currentKm + " km).");
        }
    };

    return (
        <div className="container py-4">
            {/* Overview Greeting */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="card glass-card border-0 p-4 text-start">
                        <div className="d-sm-flex align-items-center justify-content-between">
                            <div>
                                <span className="badge bg-primary px-3 py-2 rounded-pill mb-2">Vehicle Management System</span>
                                <h2 className="fw-bold mb-1">Driver Portal</h2>
                                <p className="text-muted mb-0">Manage your assigned vehicle, check route timelines, and record odometer readings.</p>
                            </div>
                            <div className="mt-3 mt-sm-0">
                                <button
                                    className={`btn ${tripStarted ? "btn-danger" : "btn-premium-primary"} px-4 py-2`}
                                    onClick={handleStartTrip}
                                >
                                    {tripStarted ? "End Current Trip" : "Start Today's Trip"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Left Column: Driver Info */}
                <div className="col-12 col-lg-4 text-center">
                    <div className="card glass-card border-0 p-4 h-100">
                        <div className="card-body">
                            <div className="position-relative d-inline-block mb-3">
                                <img
                                    src={driver.photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"}
                                    alt={driver.name}
                                    className="rounded-circle shadow border border-4 border-white"
                                    style={{ width: "130px", height: "130px", objectFit: "cover" }}
                                />
                                <span className={`position-absolute bottom-0 end-0 p-2 border border-2 border-white rounded-circle ${driver.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}></span>
                            </div>

                            <h4 className="fw-bold mb-1">{driver.name}</h4>
                            <p className="text-muted small mb-3">@{driver.username}</p>

                            <span className={`badge ${driver.status === 'Active' ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-secondary-subtle text-secondary border border-secondary-subtle'} px-3 py-2 rounded-pill fw-semibold mb-4`}>
                                {driver.status}
                            </span>

                            <hr className="my-4 text-muted opacity-25" />

                            <div className="text-start">
                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-1">Phone Number</small>
                                    <span className="fw-semibold text-dark">{driver.phone || "N/A"}</span>
                                </div>
                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-1">Email Address</small>
                                    <span className="fw-semibold text-dark">{driver.email || "Not Provided"}</span>
                                </div>
                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-1">Driver ID</small>
                                    <span className="fw-semibold text-dark">DRV-00{driver.driver_id}</span>
                                </div>
                            </div>

                            <div className="d-grid mt-4">
                                <button className="btn btn-premium-outline" onClick={onLogout}>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                </div>



            </div>
        </div>
    );
};

export default Dashboard;
