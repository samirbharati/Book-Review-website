import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReviewsByBookId } from "../services/ReviewsServices";
import { Container, Alert, Table, Card, Spinner } from "react-bootstrap";

export function BookReview() {
  const { Book_Id } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await getReviewsByBookId(Book_Id);
        setReviews(response.data);
        console.log(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [Book_Id]);

  return (
    <div
      style={{
        backgroundColor: "#070605ff",
        minHeight: "100vh",
        paddingTop: "80px",
        color: "white",
      }}
    >
      <Container className="d-flex flex-column align-items-center py-5">
        <Card
          className="p-4 shadow-lg"
          style={{
            backgroundColor: "rgba(22, 30, 30, 0.9)",
            color: "white",
            borderRadius: "12px",
            width: "80%",
          }}
        >
          <Alert
            variant="primary"
            className="fw-bold text-center"
            style={{
              fontSize: "1.4rem",
              backgroundColor: "#cae4ffff",
              color: "black",
            }}
          >
            Reviews for Book ID: {Book_Id}
          </Alert>

          {loading ? (
            <div className="text-center py-4">
              <Spinner animation="border" variant="light" />
              <p className="mt-2">Loading reviews...</p>
            </div>
          ) : reviews.length === 0 ? (
            <Alert
              variant="warning"
              className="text-center fw-bold"
              style={{
                backgroundColor: "#ffc107",
                color: "#000",
                borderRadius: "8px",
              }}
            >
              No reviews found for this book.
            </Alert>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <Table
                striped
                bordered
                hover
                responsive
                className="text-center align-middle mt-3"
                style={{
                  backgroundColor: "#1e1e1e",
                  color: "white",
                  borderColor: "#444",
                }}
              >
                <thead
                  style={{
                    backgroundColor: "#007bff",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  <tr>
                    <th>S.No</th>
                    <th>User</th>
                    <th>Rating ⭐</th>
                    <th>Comment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((r, i) => (
                    <tr key={r.Review_Id} style={{ backgroundColor: "#2c2c2c" }}>
                      <td>{i + 1}</td>
                      <td>{r.UserName}</td>
                      <td>{r.Rating}</td>
                      <td>{r.Comment}</td>
                      <td>{r.ReviewDate}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card>
      </Container>

      {/* Hover effect for rows */}
      <style>
        {`
          table tbody tr:hover {
            background-color: #444 !important;
            transform: scale(1.01);
            transition: all 0.2s ease-in-out;
          }
        `}
      </style>
    </div>
  );
}
