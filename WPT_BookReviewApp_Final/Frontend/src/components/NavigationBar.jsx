import React from "react";
import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

export function NavigationBar() {
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Handle logout and redirect to login
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    // Check active route
    const isActive = (path) => location.pathname === path;

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
            <Container>
                {/* App Logo / Brand */}
                <Navbar.Brand href="/" className="fw-bold">
                    📚 BookReview App
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    {/* Left-side links */}
                    <Nav className="me-auto">
                        <LinkContainer to="/dashboard">
                            <Nav.Link className="fw-bold" active={isActive("/dashboard")}>
                                Dashboard
                            </Nav.Link>
                        </LinkContainer>

                        <LinkContainer to="/books">
                            <Nav.Link className="fw-bold" active={isActive("/books")}>
                                Books
                            </Nav.Link>
                        </LinkContainer>

                        {/* Only Admin */}
                        {role === "admin" && (
                            <LinkContainer to="/add-books">
                                <Nav.Link className="fw-bold" active={isActive("/add-books")}>
                                    Add Books
                                </Nav.Link>
                            </LinkContainer>
                        )}

                        
                            <LinkContainer to="/authors">
                                <Nav.Link className="fw-bold" active={isActive("/authors")}>
                                    Author
                                </Nav.Link>
                            </LinkContainer>
                    
                            <LinkContainer to="/publishers">
                                <Nav.Link className="fw-bold" active={isActive("/publishers")}>
                                    Publisher
                                </Nav.Link>
                            </LinkContainer>

                             <LinkContainer to="/reviews">
                                <Nav.Link className="fw-bold" active={isActive("/reviews")}>
                                    Review
                                </Nav.Link>
                            </LinkContainer>

                        {/* Only User */}
                        {role === "user" && (
                            <LinkContainer to="/add-review">
                                <Nav.Link className="fw-bold" active={isActive("/add-review")}>
                                    Add Review
                                </Nav.Link>
                            </LinkContainer>
                        )}                                      

                        <LinkContainer to="/about-us">
                            <Nav.Link className="fw-bold" active={isActive("/about-us")}>
                                About Us
                            </Nav.Link>
                        </LinkContainer>

                        <LinkContainer to="/contact">
                            <Nav.Link className="fw-bold" active={isActive("/contact")}>
                                Contact Us
                            </Nav.Link>
                        </LinkContainer>

                        {/* Only Superadmin */}
                        {role === "superadmin" && (
                            <LinkContainer to="/register-admin">
                                <Nav.Link className="fw-bold" active={isActive("/register-admin")}>
                                    Register Admin
                                </Nav.Link>
                            </LinkContainer>
                        )}
                    </Nav>

                    {/* Right-side: Login, Register, or Logout */}
                    <Nav className="d-flex align-items-center gap-2">
                        {!token ? (
                            <>
                                {/* Login Button (left) */}
                                <LinkContainer to="/login">
                                    <Button
                                        variant="outline-light"
                                        className="fw-bold px-3"
                                        style={{ borderRadius: "8px" }}
                                    >
                                        Login
                                    </Button>
                                </LinkContainer>

                                {/* Register Button (right) */}
                                <LinkContainer to="/register">
                                    <Button
                                        variant="outline-light"
                                        className="fw-bold px-3"
                                        style={{ borderRadius: "8px" }}
                                    >
                                        Register
                                    </Button>
                                </LinkContainer>
                            </>
                        ) : (
                            <Button
                                variant="outline-light"
                                className="fw-bold px-3"
                                style={{ borderRadius: "8px" }}
                                onClick={handleLogout}
                            >
                                Logout
                            </Button>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavigationBar;


