import { useState } from "react";
import { Container, Form, Button, Alert, Col, Card } from "react-bootstrap";
import axios from "axios";
import { API_BASE_URL } from "../constants/APIConstants";
import { useNavigate } from "react-router-dom";
import { toast, Bounce } from "react-toastify";

export function Login() {
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    role: "user",
  });

  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear individual error as user types
  };

  const handleRoleChange = (event) => {
    setFormData({ ...formData, role: event.target.value });
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
      const response = await axios.post(`${API_BASE_URL}/`, formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", formData.role);
     // localStorage.setItem("userId", response.data.userId);

      toast.success("Login successful", { theme: "colored", transition: Bounce });
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      setError("Invalid credentials. Please try again.");
      toast.error("Login failed", { theme: "colored", transition: Bounce });
    }
  };

  return (
    <div style={{ backgroundColor: "#0a0907ff", minHeight: "100vh", paddingTop: "80px" }}>
      <Container className="d-flex justify-content-center align-items-center py-5">
        <Col lg={5} md={7} sm={10}>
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
              Login to BookReview App
            </Alert>

            <Form noValidate onSubmit={handleSubmit}>
              {/* Role Selection */}
              <Form.Group className="mb-3 text-center">
                <Form.Label className="fw-bold me-3">Login as:</Form.Label>
                <Form.Check
                  inline
                  label="User"
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === "user"}
                  onChange={handleRoleChange}
                />
                <Form.Check
                  inline
                  label="Admin"
                  type="radio"
                  name="role"
                  value="admin"
                  checked={formData.role === "admin"}
                  onChange={handleRoleChange}
                />
              </Form.Group>

              {/* Phone */}
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  isInvalid={!!errors.phone}
                  style={{
                    backgroundColor: "#fcfeffff",
                    color: "black",
                    border: "1px solid #a4b4caff",
                  }}
                />
                <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  isInvalid={!!errors.password}
                  style={{
                    backgroundColor: "#fcfeffff",
                    color: "black",
                    border: "1px solid #445368ff",
                  }}
                />
                <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
              </Form.Group>

              {error && <Alert variant="danger">{error}</Alert>}

              <div className="d-flex justify-content-center mt-4">
                <Button
                  type="submit"
                  variant="outline-light"
                  className="w-75 fw-bold login-btn"
                  style={{
                    border: "2px solid white",
                    backgroundColor: "transparent",
                    color: "white",
                    transition: "all 0.3s ease",
                  }}
                >
                  Login
                </Button>
              </div>

              <div className="text-center mt-3">
                <small>
                  Need account?{" "}
                  <span
                    onClick={() => navigate("/register")}
                    style={{
                      color: "#0dcaf0",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    Register
                  </span>
                </small>
              </div>
            </Form>
          </Card>
        </Col>
      </Container>

      {/* Inline hover styling */}
      <style>
        {`
          .login-btn:hover {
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

