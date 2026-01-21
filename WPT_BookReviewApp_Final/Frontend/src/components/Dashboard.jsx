import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";

export function Dashboard() {
    const [bookId, setBookId] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!bookId.trim()) return;
        navigate(`/book-reviews/${bookId}`);
    };

    return (
        <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px", color: "white" }}>
            <Container className="d-flex flex-column align-items-center py-5">
                <Card
                    className="p-4 shadow-lg"
                    style={{
                        backgroundColor: "rgba(22, 30, 30, 0.85)",
                        color: "white",
                        borderRadius: "12px",
                        width: "60%",
                        textAlign: "center",
                    }}
                >
                    <Alert
                        variant="primary"
                        className="fw-bold mb-4"
                        style={{ fontSize: "1.4rem", backgroundColor: "#cae4ffff", color: "black" }}
                    >
                        Welcome to the Book Review Dashboard
                    </Alert>

                    <p style={{ fontSize: "1.1rem", color: "#f1f1f1" }}>
                        Enter a <strong>Book ID</strong> below to view all its reviews.
                    </p>

                    <Form onSubmit={handleSearch} className="d-flex justify-content-center mt-3">
                        <Form.Control
                            type="number"
                            placeholder="Enter Book ID..."
                            value={bookId}
                            onChange={(e) => setBookId(e.target.value)}
                            required
                            style={{
                                width: "60%",
                                backgroundColor: "#f8f9fa",
                                color: "#000",
                                border: "1px solid #ccc",
                                borderRadius: "6px 0 0 6px",
                            }}
                        />
                        <Button
                            type="submit"
                            variant="outline-light"
                            style={{
                                borderRadius: "0 6px 6px 0",
                                border: "2px solid white",
                                backgroundColor: "transparent",
                                color: "white",
                                fontWeight: "bold",
                                transition: "all 0.3s ease",
                            }}
                            className="search-btn"
                        >
                            View Reviews
                        </Button>
                    </Form>
                </Card>

                <style>
                    {`
            .search-btn:hover {
              background-color: white !important;
              color: black !important;
              transform: scale(1.03);
            }
          `}
                </style>
            </Container>
        </div>
    );
}
