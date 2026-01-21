import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { Alert, Button, Container, Form, Modal, Table } from "react-bootstrap";
import { addPublisher, deletePublisher, getAllPublisher } from "../services/PublisherServices";



export function Publisher() {
  const [publishers, setPublishers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    Publisher_Id: "",
    Publisher_Name: "",
    Email: "",
    Phone: "",
  });

  

  const fetchPublishers = async () => {
    try {
      const response = await getAllPublisher();
      setPublishers(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching publisher:", error);
      toast.error("Failed to load publisher");
    }
  };

  useEffect(() => {
    fetchPublishers();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new publisher
  const handleAddPublisher = async (e) => {
    e.preventDefault();
    try {
      await addPublisher(formData);
      toast.success("Publisher added successfully!");
      setShowModal(false);
      setFormData({ Publisher_Id: "", Publisher_Name: "", Email: "", Phone: "" });
      fetchPublishers(); // refresh list
    } catch (error) {
      console.error("Error adding publisher:", error);
      toast.error("Failed to add publisher");
    }
  };

  // Delete publisher
  
    const handleDelete = async (id) => {
      console.log(id);
    if (window.confirm("Are you sure you want to delete this publisher?")) {
      try {
        console.log(formData);
          console.log(id);
        await deletePublisher(id);
        toast.success("publisher deleted");
        fetchPublishers();
      } catch (error) {
        console.error("Error deleting publisher:", error);
        toast.error("Failed to delete publisher");
      }
    }
  };

  return (
    <div style={{ backgroundColor: "#0a0907ff", minHeight: "100vh", color: "white" }}>
      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-light">📖 Publisher List</h3>
          <Button
            variant="outline-light"
            onClick={() => setShowModal(true)}
            style={{ borderRadius: "10px" }}
          >
            + Add Publisher
          </Button>
        </div>

        {/* Publisher Table */}
        {publishers.length > 0 ? (
          <Table striped bordered hover variant="dark" className="shadow">
            <thead>
              <tr>
                <th>ID</th>
                <th>Publisher Name</th>
                <th>Email</th>
                <th>Phone</th>
                {localStorage.getItem("role") === "admin" && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {publishers.map((publisher) => (
                <tr key={publisher.Publisher_Id}>
                  <td>{publisher.Publisher_Id}</td>
                  <td>{publisher.Publisher_Name}</td>
                  <td>{publisher.Email}</td>
                  <td>{publisher.Phone}</td>
                  {localStorage.getItem("role") === "admin" && (
                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => {
                        console.log(publisher);
                        handleDelete(publisher.Publisher_Id)}}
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
            No publishers found
          </Alert>
        )}
      </Container>

      {/* Add Publisher Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#1d2431", color: "white" }}>
          <Modal.Title>Add New Publisher</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#1d2431", color: "white" }}>
          <Form onSubmit={handleAddPublisher}>
            <Form.Group className="mb-3">
              <Form.Label>Publisher ID</Form.Label>
              <Form.Control
                type="number"
                name="Publisher_Id"
                value={formData.Publisher_Id}
                onChange={handleChange}
                placeholder="Enter Publisher ID"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Publisher Name</Form.Label>
              <Form.Control
                type="text"
                name="Publisher_Name"
                value={formData.Publisher_Name}
                onChange={handleChange}
                placeholder="Enter publisher name"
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
                Add Publisher
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
