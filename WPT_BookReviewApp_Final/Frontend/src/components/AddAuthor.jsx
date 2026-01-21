import { useState } from "react";
import { addAuthor } from "../services/AuthorServices";
import { Button, Container, Form, Card } from "react-bootstrap";
import { toast } from "react-toastify";

export function AddAuthor() {
  const [formData, setFormData] = useState({
    author_id: "",
    author_name: "",
    email: "",
    phone: "",
  });

  const role = localStorage.getItem("role");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (role !== "admin") {
      toast.error("Access denied! Only admin can add authors.");
      return;
    }

    try {
      const response = await addAuthor(formData);
      toast.success(response.data.message);
      setFormData({ author_id: "", author_name: "", email: "", phone: "" });
    } catch (error) {
      console.log(error);
      toast.error("Failed to add author.");
    }
  };

  return (
    <div style={{ backgroundColor: "#0a0907", minHeight: "100vh", paddingTop: "80px" }}>
      <Container className="d-flex justify-content-center align-items-center py-5">
        <Card
          className="p-4 shadow-lg"
          style={{
            backgroundColor: "rgba(29, 36, 49, 0.85)",
            color: "white",
            borderRadius: "12px",
            width: "400px",
          }}
        >
          <h3 className="text-center mb-4 text-info">Add Author</h3>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Author ID</Form.Label>
              <Form.Control
                type="text"
                name="author_id"
                placeholder="Enter Author ID"
                value={formData.author_id}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="author_name"
                placeholder="Enter Author Name"
                value={formData.author_name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter Author Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                placeholder="Enter phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <div className="d-flex justify-content-center mt-3">
              <Button variant="outline-light" type="submit">
                Add Author
              </Button>
            </div>
          </Form>
        </Card>
      </Container>
    </div>
  );
}
