import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import logo from "../../assets/logo.png";

const MyNavbar = () => {
  const expand = "lg";
  const [show, setShow] = useState(false);
  const location = useLocation();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Close Offcanvas automatically on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) setShow(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menu on route change
  useEffect(() => {
    handleClose();
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/service" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <Navbar
      key={expand}
      expand={expand}
      bg="light"
      fixed="top"
      className="shadow-sm"
      style={{
        height: "85px",
        fontFamily: "Times New Roman, serif",
        fontStyle: "italic",
      }}
    >
      <Container fluid>
        {/* Brand / Logo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center ms-2">

          <h4
            style={{
              fontStyle: "italic",
              fontWeight: "bold",
              color: "#0054a6",
              fontFamily: "Times New Roman, Times, serif",
              marginBottom: "0",
              display: "inline-flex",
              alignItems: "center", // vertically centers the logo and text
              gap: "5px", // small space between logo and text
            }}
          >
            <img
              src={logo}
              alt="Logo"
              width="200"
              height="180"
              className="img-fluid"
            />
            {/* Apple <span style={{ color: "#FFCC00" }}>Careers</span> */}
          </h4>


        </Navbar.Brand>

        {/* Toggle Button */}
        <Navbar.Toggle aria-controls="offcanvasNavbar" onClick={handleShow} className="me-3" />

        {/* Offcanvas Menu */}
        <Navbar.Offcanvas
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
          placement="start"
          show={show}
          onHide={handleClose}
          className="bg-light"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id="offcanvasNavbarLabel">
              <h5
                style={{
                  fontStyle: "italic",
                  fontWeight: "bold",
                  color: "#f5821f",
                  fontFamily: "Times New Roman, Times, serif",
                  fontSize:"20px"
                }}
              >
                Garuda <span style={{ color: "#0054a6" }}>Careers <br /> 
                <center>World</center> </span>
              </h5>
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 text-center gap-3 fs-5 fw-bold">
              {navLinks.map((link) => (
                <Nav.Link
                  as={Link}
                  to={link.path}
                  key={link.name}
                  className={`nav-link ${location.pathname === link.path ? "active-link" : ""
                    }`}
                  style={{
                    color:
                      location.pathname === link.path ? "#f5821f" : "#0054a6",
                    transition: "color 0.3s ease",
                    fontFamily: "Times New Roman, Times, serif",
                    fontStyle: "italic",
                  }}
                >
                  {link.name}
                </Nav.Link>
              ))}
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
