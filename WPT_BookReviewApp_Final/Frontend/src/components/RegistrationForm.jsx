import { useEffect, useState } from "react";
import { Container, Form, Button, Alert, Col, Card } from "react-bootstrap";
import { getToken, storeToken } from "../services/TokenServices";
import { registerAdmin, registerUser } from "../services/RegisterServices";
import { useNavigate } from "react-router-dom";
import { storeRole } from "../services/RoleServices";
import { Bounce, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function RegistrationForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "user",
        adminKey: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const SECRET_ADMIN_KEY = "ADMIN123";

    useEffect(() => {
        const token = getToken();
        if (token) navigate("/");
    }, [navigate]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });

        // clear error for that field as user types
        setErrors({ ...errors, [name]: "" });
    };

    // Validation function
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Enter a valid 10-digit phone number";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (formData.role === "admin" && formData.adminKey !== SECRET_ADMIN_KEY) {
            newErrors.adminKey = "Invalid Admin Key";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // true if no errors
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            toast.error("Please fix the errors before submitting.", {
                theme: "colored",
                transition: Bounce,
            });
            return;
        }

        try {
            if (formData.role === "admin") {
                const response = await registerAdmin(formData);
                if (response.status === 200) {
                    storeToken(response.data.token);
                    storeRole(formData.role);
                    toast.success("Admin Registered!", { theme: "colored", transition: Bounce });
                    navigate("/");
                }
            } else {
                const response = await registerUser(formData);
                if (response.status === 200) {
                    storeToken(response.data.token);
                    storeRole(formData.role);
                    toast.success("User Registered!", { theme: "colored", transition: Bounce });
                    navigate("/");
                }
            }
        } catch (error) {
            if (error.response) {
                toast.error(error.response.data.message, { theme: "colored", transition: Bounce });
            }
        }
    };

    return (
        <div style={{ backgroundColor: "#0a0907ff", minHeight: "100vh", paddingTop: "80px" }}>
            <Container className="d-flex justify-content-center align-items-center py-5">
                <Col lg={6} md={8} sm={10}>
                    <Card
                        className="p-4 shadow-lg"
                        style={{
                            backgroundColor: "rgba(29, 36, 49, 0.85)",
                            color: "white",
                            borderRadius: "12px",
                        }}
                    >
                        <Alert
                            variant="primary"
                            className="text-center fw-bold py-1 mb-4"
                            style={{ fontSize: "1.2rem" }}
                        >
                            Register for BookReview App
                        </Alert>

                        <Form noValidate onSubmit={handleSubmit}>
                            {/* Name */}
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    onChange={handleChange}
                                    isInvalid={!!errors.name}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.name}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Email */}
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    onChange={handleChange}
                                    isInvalid={!!errors.email}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.email}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Phone */}
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">Phone</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    onChange={handleChange}
                                    isInvalid={!!errors.phone}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.phone}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Password */}
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    placeholder="Enter password"
                                    onChange={handleChange}
                                    isInvalid={!!errors.password}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.password}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Role Selection */}
                            <Form.Group className="mb-3 text-center">
                                <Form.Label className="fw-bold me-3">Register as:</Form.Label>
                                <Form.Check
                                    inline
                                    label="User"
                                    type="radio"
                                    name="role"
                                    value="user"
                                    checked={formData.role === "user"}
                                    onChange={handleChange}
                                />
                                <Form.Check
                                    inline
                                    label="Admin"
                                    type="radio"
                                    name="role"
                                    value="admin"
                                    checked={formData.role === "admin"}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            {/* Admin Key */}
                            {formData.role === "admin" && (
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Admin Key</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="adminKey"
                                        placeholder="Enter Admin Key"
                                        onChange={handleChange}
                                        isInvalid={!!errors.adminKey}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.adminKey}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            )}

                            {/* Submit Button */}
                            <div className="d-flex justify-content-center mt-4">
                                <Button
                                    type="submit"
                                    variant="outline-light"
                                    className="w-75 fw-bold register-btn"
                                    style={{
                                        border: "2px solid white",
                                        backgroundColor: "transparent",
                                        color: "white",
                                        transition: "all 0.3s ease",
                                    }}
                                >
                                    Register
                                </Button>
                            </div>

                            <div className="text-center mt-3">
                                <small>
                                    Already have an account?{" "}
                                    <span
                                        onClick={() => navigate("/login")}
                                        style={{
                                            color: "#0dcaf0",
                                            cursor: "pointer",
                                            textDecoration: "underline",
                                        }}
                                    >
                                        Login
                                    </span>
                                </small>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Container>

            <style>
                {`
          .register-btn:hover {
            background-color: white !important;
            color: black !important;
            border-color: white !important;
            transform: scale(1.02);
          }
        `}
            </style>
        </div>
    );
}

