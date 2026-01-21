import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert, Button, Col, Container, Form, Row, Card, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { getReviewById, updateReview } from "../services/ReviewsServices";

export function EditReview() {
  const { Review_Id } = useParams();
  const navigate = useNavigate();

  console.log("id from url", Review_Id);

  const [formData, setFormData] = useState({
    Rating: "",
    Comment: "",
    ReviewDate:""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetcReview() {
     
    try {
        const response = await getReviewById(Review_Id);
        const { Rating, Comment, ReviewDate } = response.data;
        const formattedDate = ReviewDate
          ? new Date(ReviewDate).toISOString().split("T")[0]
          : "";
        setFormData({ Rating, Comment, ReviewDate: formattedDate });
      } catch (error) {
        console.error("Error fetching Review:", error);
        toast.error(error.message || "Failed to fetch Review");
      } finally {
        setLoading(false);
      }
    }

    fetcReview();
  }, [Review_Id]);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await updateReview(Review_Id, formData);
      if (response.status === 200) {
        toast.success("Review updated successfully!");
        navigate("/reviews");
      }
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.message || "Something went wrong while updating the review");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh", backgroundColor: "#070605ff" }}
      >
        <Spinner animation="border" variant="light" />
        <span className="text-light ms-2">Loading review details...</span>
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
              Edit Review
            </Alert>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Rating</Form.Label>
                <Form.Control
                  type="number"
                  name="Rating"
                  placeholder="Enter Rating"
                  value={formData.Rating}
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
                <Form.Label className="fw-semibold">Comment</Form.Label>
                <Form.Control
                  type="testAreas"
                  name="Comment"
                  placeholder="Enter comment"
                  value={formData.Comment}
                  onChange={handleChange}
                  required
                  style={{
                    backgroundColor: "#ffffffff",
                    color: "black",
                    border: "1px solid #4b5563",
                  }}
                />
              </Form.Group>

              {/* <Form.Group className="mb-3">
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
              </Form.Group> */}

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
                  Update Review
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



// import { useEffect, useState } from "react";
// import { Form, useNavigate, useParams } from "react-router-dom";
// import { Alert, Button, Col, Container, Row } from "react-bootstrap";
// import { Bounce, toast } from "react-toastify";
// import { getReviewsByBookId, updateReview } from "../services/ReviewsServices";



// export function EditReview() {

//     const { id } = useParams();
//     console.log("id from url", id);

//     const navigate = useNavigate();

//     const [formData, setFormData] = useState({ Rating: '', Comment:''});
    
//     const fetchReviewById = async () => {
//         try {
//             console.log(formData);
//             const response = await getReviewsByBookId(id);
//             if (response.status === 200) {
//                 setFormData(response.data);
//             }
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     useEffect(() => {
//         fetchReviewById();
//     }, []);

//     const handleChange = (event) => {
//         setFormData({ ...formData, [event.target.name]: event.target.value });
//     }

//     const handleSubmit = async (event) => {
//         try {
//             event.preventDefault();
//             console.log(formData);
//             const response = await updateReview(id, formData);
//             console.log(response);
//             if (response.status === 200) {
//                 // show success message
//                 navigate("/reviews");
//             }
//         } catch (error) {
//             console.log(error);
//             if (error.response.status === 500) {
//                 // show failure message
//                 toast.error("Something went wrong", {
//                     position: "top-right",
//                     autoClose: 5000,
//                     hideProgressBar: false,
//                     closeOnClick: true,
//                     pauseOnHover: true,
//                     draggable: true,
//                     progress: undefined,
//                     theme: "colored",
//                     transition: Bounce,
//                 });
//             }
//         }

//     }

//     return (
//         <Container className="mt-4">

//             <Row>
//                 <Col lg={8}>
//                     <Alert variant="primary">Update Review</Alert>
//                 </Col>
//             </Row>
//             <Row className="mt-3">
//                 <Col lg={6}>
//                     <Form onSubmit={handleSubmit}>
//                         <Form.Group className="mb-3">
//                             <Form.Label>Review_Id</Form.Label>
//                             <Form.Control 
//                                 type="number" 
//                                 placeholder="Enter review id" 
//                                 name="Review_Id" 
//                                 onChange={handleChange} 
//                                 value={formData.Review_Id}
//                              />
//                         </Form.Group> 
//                         <Form.Group className="mb-3">
//                             <Form.Label>Rating</Form.Label>
//                             <Form.Control type="number" placeholder="Enter Rating" name="Rating" onChange={handleChange} value={formData.Rating} />
//                         </Form.Group>

//                         <Form.Group className="mb-3">
//                             <Form.Label>Comment</Form.Label>
//                             <Form.Control type="textArea" placeholder="Add Review" name="Comment" onChange={handleChange} value={formData.Comment} />
//                         </Form.Group>                       

//                         <Button variant="primary" type="submit">
//                             Update Review
//                         </Button>
//                     </Form>
//                 </Col>
//             </Row>
//         </Container>
//     )
// }