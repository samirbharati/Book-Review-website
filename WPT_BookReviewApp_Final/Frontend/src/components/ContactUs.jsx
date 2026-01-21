import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { CONTACT_API_URL } from "../constants/APIConstants";

export function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${CONTACT_API_URL}/add`, formData);
      toast.success(response.data.message || "Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(error.response?.data?.message || "Failed to send your message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px" }}>
      <Container className="d-flex justify-content-center align-items-center py-5">
        <Col lg={6} md={8}>
          <Card
            className="p-4 shadow-lg"
            style={{
              backgroundColor: "rgba(28, 34, 45, 0.85)",
              color: "white",
              borderRadius: "12px",
            }}
          >
            <Alert
              variant="primary"
              className="text-center fw-bold py-1 mb-4"
              style={{ fontSize: "1.2rem" }}
            >
              Contact Us
            </Alert>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#e9f2ffff",
                    color: "black",
                    border: "1px solid #19202aff",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#eff6ffff",
                    color: "black",
                    border: "1px solid #1e242eff",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#ebf3ffff",
                    color: "black",
                    border: "1px solid #0e1318ff",
                  }}
                />
              </Form.Group>

              <Button
                variant="outline-light"
                type="submit"
                disabled={loading}
                className="w-100 fw-bold"
                style={{
                  border: "2px solid white",
                  backgroundColor: "transparent",
                  color: "white",
                }}
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </Form>
          </Card>
        </Col>
      </Container>
    </div>
  );
}
