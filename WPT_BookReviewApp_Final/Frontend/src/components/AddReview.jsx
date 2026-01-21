import { useState } from "react";
import { Container, Form, Button, Alert, Row, Col, Card } from "react-bootstrap";
import { addReview } from "../services/ReviewsServices";
import { toast } from "react-toastify";

export function AddReview() {
  const [formData, setFormData] = useState({
    User_id: "",
    Book_Id: "Book_Id",
    Rating: "",
    Comment: "",
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await addReview(formData);
      if (response.status === 200) {
        toast.success("Review added successfully!");
        setFormData({ User_id: "", Book_Id: "", Rating: "", Comment: "" });
      } else {
        toast.error("Failed to add review.");
      }
    } catch (error) {
      console.error("Error adding review:", error);
      toast.error("Something went wrong while adding the review.");
    }
  };

  return (
    <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px" }}>
      <Container className="d-flex justify-content-center align-items-center py-5">
        <Col lg={5} md={7} sm={10}>
          <Card
            className="p-4 shadow-lg"
            style={{
              backgroundColor: "rgba(38, 46, 60, 0.85)",
              color: "white",
              borderRadius: "12px",
            }}
          >
            <Alert
              variant="primary"
              className="text-center fw-bold py-1 mb-4"
              style={{ fontSize: "1.2rem" }}
            >
              Add a Book Review
            </Alert>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">User ID</Form.Label>
                <Form.Control
                  type="number"
                  name="User_id"
                  placeholder="Enter your user ID"
                  value={formData.User_id}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#f7faffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Book ID</Form.Label>
                <Form.Control
                  type="number"
                  name="Book_Id"
                  placeholder="Enter book ID"
                  //value={formData.Book_Id}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#f8fbffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Rating (1–5)</Form.Label>
                <Form.Control
                  type="number"
                  name="Rating"
                  placeholder="Enter rating"
                  min="1"
                  max="5"
                  value={formData.Rating}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#f9fbffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Comment</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="Comment"
                  placeholder="Write your thoughts..."
                  value={formData.Comment}
                  onChange={handleChange}
                  style={{
                    backgroundColor: "#f5f9ffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <div className="d-flex justify-content-center">
                <Button
                  variant="outline-light"
                  type="submit"
                  className="w-75 fw-bold submit-btn"
                  style={{
                    border: "2px solid white",
                    backgroundColor: "transparent",
                    color: "white",
                    transition: "all 0.3s ease",
                  }}
                >
                  Submit Review
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Container>

      {/* Inline hover styling */}
      <style>
        {`
          .submit-btn:hover {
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
