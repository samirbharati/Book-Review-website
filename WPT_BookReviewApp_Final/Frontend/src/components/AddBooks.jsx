import { useState } from "react";
import { Alert, Button, Col, Container, Form, Card } from "react-bootstrap";
import { saveBook } from "../services/BookServices";
import { Bounce, toast } from "react-toastify";

export function AddBooks() {
    const [formData, setFormData] = useState({ Title: '', Genre: '', Published_Date: '', Author_id: '', Publisher_Id: '' });

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            const response = await saveBook(formData);
            if (response.status === 200) {
                toast.success("Book Added", {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "colored",
                    transition: Bounce,
                });
                setFormData({ Title: '', Genre: '', Published_Date: '', Author_id: '', Publisher_Id: '' });
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored",
                transition: Bounce,
            });
        }
    }

    return (
        <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px" }}>
            <Container className="py-4 d-flex justify-content-center">
                <Col lg={6} md={8}>
                    <Card className="p-4 shadow-sm" style={{ backgroundColor: "#1d2032ff", color: "white" }}>
                        <Alert variant="info" className="text-center fw-bold py-2 mb-4" style={{ fontSize: "1.2rem" }}>
                            Add a Book
                        </Alert>

                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Title</Form.Label>
                                <Form.Control type="text" placeholder="Enter title" name="Title" value={formData.Title} onChange={handleChange} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Genre</Form.Label>
                                <Form.Control type="text" placeholder="Enter genre" name="Genre" value={formData.Genre} onChange={handleChange} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Published Date</Form.Label>
                                <Form.Control type="date" name="Published_Date" value={formData.Published_Date} onChange={handleChange} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Author ID</Form.Label>
                                <Form.Control type="text" placeholder="Enter author id" name="Author_id" value={formData.Author_id} onChange={handleChange} />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Publisher ID</Form.Label>
                                <Form.Control type="text" placeholder="Enter publisher id" name="Publisher_Id" value={formData.Publisher_Id} onChange={handleChange} />
                            </Form.Group>

                            <Button variant="primary" type="submit" className="w-100">
                                Add Book
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Container>
        </div>
    );
}
