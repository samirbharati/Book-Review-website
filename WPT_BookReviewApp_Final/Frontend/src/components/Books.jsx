import { useEffect, useState } from 'react';
import { Alert, Button, Col, Row, Table, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getAllBooks, deleteBook } from '../services/BookServices';
import '../assets/css/Book.css';

export function Books() {
    const [books, setBooks] = useState([]);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [selectedBook, setSelectedBook] = useState(null);

    const navigate = useNavigate();

    const fetchBooks = async () => {
        try {
            const response = await getAllBooks();
            setBooks(response.data);
        } catch (error) {
            console.log("Error fetching books:", error);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const hideConfirmation = () => setShowConfirmation(false);

    const handleBookDelete = async () => {
        try {
            if (selectedBook) {
                const response = await deleteBook(selectedBook.Book_Id);
                if (response.status === 200) {
                    setBooks(books.filter(b => b.Book_Id !== selectedBook.Book_Id));
                    alert("Book deleted successfully");
                }
            }
        } catch (error) {
            console.log(error);
            alert("Error deleting book");
        } finally {
            setShowConfirmation(false);
        }
    };

    return (
        <div style={{ backgroundColor: "#070605ff", minHeight: "100vh", paddingTop: "80px" }}>
            <Row className="justify-content-center">
                <Col lg={8}>
                    <Alert
                        variant="info"
                        className="text-center fw-bold py-1" // small padding top/bottom
                        style={{ fontSize: "1.5rem" }} // large text
                    >
                        Book List
                    </Alert>
                </Col>
            </Row>

            {books.length === 0 ? (
                <Alert
                    variant="dark"
                    className="text-center py-2 px-3 fw-semibold shadow-sm"
                    style={{
                        backgroundColor: "#2a2a2a",
                        color: "#f5c518",
                        border: "1px solid #444",
                        borderRadius: "8px",
                        width: "fit-content",
                        margin: "10px auto",
                        fontSize: "0.95rem",
                    }}
                >
                    😔 No Books Found
                </Alert>

            ) : (
                <Table className="mt-3 text-white" striped bordered hover variant="dark">
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Title</th>
                            <th>Genre</th>
                            <th>Author</th>
                            <th>Publisher</th>
                            <th>Published Date</th>
                            {localStorage.getItem("role") === "admin" && <th>Action</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book, index) => (
                            <tr key={book.Book_Id}>
                                <td>{index + 1}</td>
                                <td>{book.Title}</td>
                                <td>{book.Genre}</td>
                                <td>{book.Author}</td>
                                <td>{book.Publisher}</td>
                                <td>{book.Published_Date}</td>
                                {localStorage.getItem("role") === "admin" && (
                                    <td>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => {
                                                setShowConfirmation(true);
                                                setSelectedBook(book);
                                            }}
                                        >
                                            Delete
                                        </Button>

                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => navigate(`/edit-book/${book.Book_Id}`)}
                                        >
                                            Edit
                                        </Button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            <Modal show={showConfirmation} onHide={hideConfirmation}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmation</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete{' '}
                    <strong>{selectedBook ? selectedBook.Title : ''}</strong>?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={hideConfirmation}>
                        No
                    </Button>
                    <Button variant="success" onClick={handleBookDelete}>
                        Yes
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

