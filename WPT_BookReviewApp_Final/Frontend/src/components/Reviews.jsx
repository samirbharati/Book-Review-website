import { useEffect, useState } from "react";
import { Alert, Col, Container, Row, Table, Button, Modal } from "react-bootstrap";
import { deleteReview, getAllReviews} from "../services/ReviewsServices"; // Backend fetch
import "../assets/css/Review.css";
import { useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";

export function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);

    const navigate = useNavigate();

    const fetchReviews = async () => {
        try {
            const response = await getAllReviews();
            console.log(response.data);
            setReviews(response.data);
        } catch (error) {
            console.error(error);
        }
    };
    

    useEffect(() => {
        fetchReviews();
    }, []);

    const hideConfirmation = () => {
        setShowConfirmation(false);
    };

    const showSuccessToast = () => {
        toast.success("Review deleted successfully!", {
            position: "top-right",
            autoClose: 4000,
            theme: "colored",
            transition: Bounce,
        });
    };

    const showErrorToast = () => {
        toast.error("Failed to delete review!", {
            position: "top-right",
            autoClose: 4000,
            theme: "colored",
            transition: Bounce,
        });
    };

    const handleReviewDelete = async () => {
        try {
            if (selectedReview) {
                console.log(selectedReview.Review_Id);
                const response = await deleteReview(selectedReview.Review_Id);
                if (response.status === 200) {
                    showSuccessToast();
                    setReviews(reviews.filter(r => r.id !== selectedReview.id));
                }
            }
        } catch (error) {
            console.error(error);
            showErrorToast();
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

            {
                reviews.length === 0 ? (
                    <Alert variant="warning">No Reviews Found</Alert>
                ) : (
                    <Table className="mt-3 text-white" striped bordered hover variant="dark">
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>User Name</th>
                                <th>Book Name</th>
                                <th>Comment </th>
                                <th>Ratings</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                reviews.map((review, index) => (
                                    <tr>
                                        <td>{index + 1}</td>
                                        <td>{review.UserName}</td>
                                        <td>{review.BookName}</td>
                                        <td>{review.Comment}</td>
                                        <td>{review.Rating}</td>
                                        <td>{review.ReviewDate}</td>
                                        <td>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                className="action-button me-2"
                                                onClick={() => {
                                                    console.log(review.Review_Id);
                                                    setShowConfirmation(true);
                                                    setSelectedReview(review);
                                                }}>
                                                Delete
                                            </Button>

                                            <Button
                                                variant="primary"
                                                size="sm"
                                                className="action-button"
                                                onClick={() => {
                                                    console.log(review.Review_Id);
                                                    navigate(`/edit-review/${review.Review_Id}`)}}>
                                                Edit
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </Table>
                )
            }

            <Modal show={showConfirmation} onHide={hideConfirmation}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmation</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete the review for{" "}
                    <b>{selectedReview ? selectedReview.bookTitle : ""}</b>?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={hideConfirmation}>No</Button>
                    <Button variant="success" onClick={handleReviewDelete}>Yes</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}