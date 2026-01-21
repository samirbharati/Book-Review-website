import { Container, Row, Col, Image } from "react-bootstrap";

export function AboutUs() {
    const teamMembers = [
        { name: "Samir Bharati", role: "Team member 1", img: "/images/Samir.png" },
        { name: "Prajwal Rathod", role: "Team member 2", img: "/images/Prajwal.jpeg" },
        { name: "Amarnath Malpuri", role: "Team member 3", img: "/images/Amarnath.jpg" },
    ];

    return (
        <div
            style={{
                backgroundColor: "#070605ff",
                minHeight: "100vh",
                paddingTop: "80px",
                color: "white",
            }}
        >
            <Container className="py-5">
                {/* About Our Team Section */}
                <Row className="justify-content-center mb-5">
                    <Col lg={8} md={10}>
                        <h2 className="text-center mb-3">About Our Team</h2>
                        <p
                            className="text-center"
                            style={{ color: "#d1d5db", lineHeight: "1.8", fontSize: "1.1rem" }}
                        >
                            We are a passionate team of developers dedicated to creating a seamless and
                            engaging book review platform. Our mission is to help readers explore,
                            share, and discover their favorite books effortlessly. Each member brings
                            unique ideas, technical expertise, and creativity to make this project
                            successful. Together, we believe in innovation, teamwork, and continuous
                            learning to deliver the best user experience possible.
                        </p>
                    </Col>
                </Row>

                {/* Meet Our Team Section */}
                <Row className="justify-content-center">
                    <h3 className="text-center mb-5">Meet Our Team</h3>
                    {teamMembers.map((member, index) => (
                        <Col
                            key={index}
                            xs={6}
                            sm={4}
                            md={3}
                            className="mb-4 text-center d-flex flex-column align-items-center"
                        >
                            <Image
                                src={member.img}
                                roundedCircle
                                style={{
                                    width: "150px",
                                    height: "150px",
                                    objectFit: "cover",
                                    border: "3px solid white",
                                    boxShadow: "0 0 10px rgba(255, 255, 255, 0.3)",
                                }}
                                alt={member.name}
                            />
                            <h5 className="mt-3 fw-bold">{member.name}</h5>
                            <p style={{ color: "#f3f4f6", fontSize: "0.95rem" }}>{member.role}</p>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
}
