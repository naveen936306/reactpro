import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = ({ onLoginSuccess }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.get(
                "/vehicle-management/api/login",
                {
                    params: {
                        username: formData.username,
                        password: formData.password,
                    },
                }
            );

            console.log(response.data);

            if (response.data.status === "success") {   
                // Store token
                localStorage.setItem("token", response.data.token);
                // Store driver details
                localStorage.setItem(
                    "driver",
                    JSON.stringify(response.data.driver)
                );

                toast.success("Login Successful");

                // Navigate to Dashboard
                setTimeout(() => {
                    if (onLoginSuccess) {
                        onLoginSuccess(response.data.driver);
                    }
                    navigate("/dashboard");
                }, 1000);

            } else {
                toast.error(response.data.message || "Invalid credentials");
            }
        } catch (error) {
            console.error("Login Error:", error);
            toast.error("Login Failed. Please check if server is running and accessible.");
        }

    };

    return (
        <div
            className="d-flex align-items-center justify-content-center min-vh-100"
            style={{
                background:
                    "linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%)",
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-4 col-md-6">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-5">
                                <div className="text-center mb-4">
                                    <h2 className="fw-bold text-primary">
                                        🚗 Vehicle Management
                                    </h2>
                                    <p className="text-muted">
                                        Login to your account
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Username
                                        </label>
                                        <input
                                            type="text"
                                            name="username"
                                            className="form-control"
                                            placeholder="Enter Username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Password
                                        </label>
                                        <input
                                            type="password"
                                            name="password"
                                            className="form-control"
                                            placeholder="Enter Password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="d-grid">
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg"
                                        >
                                            Login
                                        </button>
                                    </div>
                                </form>

                                <div className="text-center mt-4">
                                    <small className="text-muted">
                                        © 2026 Vehicle Management System
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;