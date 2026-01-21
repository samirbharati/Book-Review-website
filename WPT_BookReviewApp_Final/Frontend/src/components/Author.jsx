import { useEffect, useState } from "react";
import { Container, Table, Button, Modal, Form, Alert } from "react-bootstrap";
import { getAllAuthors, addAuthor, deleteAuthor } from "../services/AuthorServices";
import { toast } from "react-toastify";

export function Author() {
  const [authors, setAuthors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    Author_id: "",
    Author_name: "",
    Email: "",
    Phone: "",
  });

  

  const fetchAuthors = async () => {
    try {
      const response = await getAllAuthors();
      setAuthors(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching authors:", error);
      toast.error("Failed to load authors");
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new author
  const handleAddAuthor = async (e) => {
    e.preventDefault();
    try {
      await addAuthor(formData);
      toast.success("Author added successfully!");
      setShowModal(false);
      setFormData({ Author_id: "", Author_name: "", Email: "", Phone: "" });
      fetchAuthors(); // refresh list
    } catch (error) {
      console.error("Error adding author:", error);
      toast.error("Failed to add author");
    }
  };

  // Delete author
  
    const handleDelete = async (id) => {
      console.log(id);
    if (window.confirm("Are you sure you want to delete this author?")) {
      try {
        await deleteAuthor(id);
        toast.success("Author deleted");
        fetchAuthors();
      } catch (error) {
        console.error("Error deleting author:", error);
        toast.error("Failed to delete author");
      }
    }
  };

  return (
    <div style={{ backgroundColor: "#0a0907ff", minHeight: "100vh", color: "white" }}>
      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-light">📖 Author List</h3>
          <Button
            variant="outline-light"
            onClick={() => setShowModal(true)}
            style={{ borderRadius: "10px" }}
          >
            + Add Author
          </Button>
        </div>

        {/* Author Table */}
        {authors.length > 0 ? (
          <Table striped bordered hover variant="dark" className="shadow">
            <thead>
              <tr>
                <th>ID</th>
                <th>Author Name</th>
                <th>Email</th>
                <th>Phone</th>
                 {localStorage.getItem("role") === "admin" && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {authors.map((author) => (
                <tr key={author.Author_id}>
                  <td>{author.Author_id}</td>
                  <td>{author.Author_name}</td>
                  <td>{author.Email}</td>
                  <td>{author.Phone}</td>
                   {localStorage.getItem("role") === "admin" && (
                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() =>{
                          console.log(author);
                          handleDelete(author.Author_id)}}
                    >
                      Delete
                    </Button>
                  </td>
                   )}
                </tr>
              ))}
            </tbody>

          </Table>
        ) : (
          <Alert variant="secondary" className="text-center text-dark bg-light">
            No authors found
          </Alert>
        )}
      </Container>

      {/* Add Author Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#1d2431", color: "white" }}>
          <Modal.Title>Add New Author</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#1d2431", color: "white" }}>
          <Form onSubmit={handleAddAuthor}>
            <Form.Group className="mb-3">
              <Form.Label>Author ID</Form.Label>
              <Form.Control
                type="number"
                name="Author_id"
                value={formData.Author_id}
                onChange={handleChange}
                placeholder="Enter author ID"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Author Name</Form.Label>
              <Form.Control
                type="text"
                name="Author_name"
                value={formData.Author_name}
                onChange={handleChange}
                placeholder="Enter author name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="Email"
                value={formData.Email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="Phone"
                value={formData.Phone}
                onChange={handleChange}
                placeholder="Enter phone"
                required
              />
            </Form.Group>

            <div className="text-center">
              <Button variant="outline-light" type="submit">
                Add Author
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
