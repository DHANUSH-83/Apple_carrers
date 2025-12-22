// src/Pages/Gallery/Gallery.jsx
import React, { useState } from "react";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import { motion } from "framer-motion";
import Navbar from '../../components/Navbar/Navbar';
import { jobGallery } from "./Data";
import Testimonials from '../../components/Testimonial/Testimonial.jsx'
import Footer from '../../components/Footer/Footer.jsx'

const Gallery = () => {
  const categories = ["All", ...new Set(jobGallery.map(item => item.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");


  const filteredItems = selectedCategory === "All"
    ? jobGallery
    : jobGallery.filter(item => item.category === selectedCategory);

  return (
    <>
      <Navbar />
      <Container className="py-5">

        {/* Header */}
        <motion.h2
          className="text-center mb-4 fw-bold"
          style={{ color: "#f5821f", fontStyle: "italic", fontFamily: "Times New Roman", marginTop: "80px", fontSize: "40px" }}
          // initial={{ opacity: 0, y: -20 }}
          // animate={{ opacity: 1, y: 0 }}
          // transition={{ duration: 0.5 }}
        >
          Explore Job Opportunities
        </motion.h2>

        {/* Category Buttons */}
        <div className="text-center mb-5">
          {categories.map((cat, idx) => {
            const isSelected = selectedCategory === cat;
            return (
              <Button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className="mx-2 mb-2 fs-5"
                style={{
                  backgroundColor: isSelected ? "#0054a6" : "transparent",
                  color: isSelected ? "#f5821f" : "#f5821f",
                  border: "1px solid gray",fontFamily:'Times'
                }}
              >
                {cat}
              </Button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <Row className="g-4">
          {filteredItems.map((item, idx) => (
            <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
              <motion.div
                className="card h-100 shadow-sm position-relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ cursor: "pointer", borderRadius: "12px" }}
                onClick={() => setModalData(item)}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover", filter: "brightness(80%)", transition: "0.3s" }}
                />

                {/* Hover overlay */}
                <motion.div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center"
                  style={{ background: "rgba(0,0,0,0.5)", color: "white", opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h6 className="fw-bold">{item.name}</h6>
                </motion.div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      <Testimonials />
      <Footer />
    </>
  );
};

export default Gallery;
