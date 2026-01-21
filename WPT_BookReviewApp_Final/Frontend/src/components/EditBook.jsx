import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert, Button, Col, Container, Form, Row, Card, Spinner } from "react-bootstrap";
import { getBookById, updateBook } from "../services/BookServices";
import { toast } from "react-toastify";

export function EditBook() {
  const { Book_id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Title: "",
    Genre: "",
    Published_Date: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBook() {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("You must be logged in to edit a book");
        setLoading(false);
        return;
      }

      try {
        const response = await getBookById(Book_id);
        const { Title, Genre, Published_Date } = response.data;
        const formattedDate = Published_Date
          ? new Date(Published_Date).toISOString().split("T")[0]
          : "";
        setFormData({ Title, Genre, Published_Date: formattedDate });
      } catch (error) {
        console.error("Error fetching book:", error);
        toast.error(error.message || "Failed to fetch book details");
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [Book_id]);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You must be logged in to update a book");
      return;
    }

    try {
      const response = await updateBook(Book_id, formData);
      if (response.status === 200) {
        toast.success("Book updated successfully!");
        navigate("/books");
      }
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.message || "Something went wrong while updating the book");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh", backgroundColor: "#070605ff" }}
      >
        <Spinner animation="border" variant="light" />
        <span className="text-light ms-2">Loading book details...</span>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px" }}>
      <Container className="d-flex justify-content-center align-items-center py-5">
        <Col lg={6} md={8} sm={10}>
          <Card
            className="p-4 shadow-lg"
            style={{
              backgroundColor: "rgba(22, 30, 30, 0.85)",
              color: "white",
              borderRadius: "12px",
            }}
          >
            <Alert
              variant="primary"
              className="text-center fw-bold py-1 mb-4"
              style={{ fontSize: "1.2rem" }}
            >
              Edit Book Details
            </Alert>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Title</Form.Label>
                <Form.Control
                  type="text"
                  name="Title"
                  placeholder="Enter title"
                  value={formData.Title}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#ffffffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Genre</Form.Label>
                <Form.Control
                  type="text"
                  name="Genre"
                  placeholder="Enter genre"
                  value={formData.Genre}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#ffffffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Published Date</Form.Label>
                <Form.Control
                  type="date"
                  name="Published_Date"
                  value={formData.Published_Date}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#ffffffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              <div className="d-flex justify-content-center">
                <Button
                  variant="outline-light"
                  type="submit"
                  className="w-75 fw-bold edit-btn"
                  style={{
                    border: "2px solid white",
                    backgroundColor: "transparent",
                    color: "white",
                    transition: "all 0.3s ease",
                  }}
                >
                  Update Book
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Container>

      {/* Inline hover styling */}
      <style>
        {`
          .edit-btn:hover {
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
