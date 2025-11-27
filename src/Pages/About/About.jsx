import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { Users, Award, Globe, HeartHandshake } from "lucide-react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Testimonial from "../../components/Testimonial/Testimonial.jsx";
import Aboutimg from "../../assets/aboutbanner.jpg";

const About = () => {
  const navigate = useNavigate();


  const values = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced consultants connecting candidates with the right job opportunities.",
    },
    {
      icon: Award,
      title: "Trusted & Verified",
      description: "Recognized for reliable placements and verified employers across industries",
    },
    {
      icon: Globe,
      title: "Global Opportunities",
      description: "Access to domestic and international job openings in multiple sectors",
    },
    {
      icon: HeartHandshake,
      title: "Candidate First",
      description: "Your career growth and safety are our top priorities in every placement",
    },
  ];


  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      {/* About Section */}
      <Container fluid className="bg-light py-5" style={{ marginTop: "100px" }}>
        <motion.h1
          className="text-center fw-bold mb-5"
          style={{ fontSize: "70px", color: "#FFCC00", fontStyle: "italic", fontFamily: "Times" }}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About Us
        </motion.h1>

        <Row className="align-items-center">
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h2 className="fw-bold mb-3 text-muted" style={{ fontSize: "50px", fontFamily: "Times" }}>
                Our Story
              </h2>
              <p>
                Founded in 2014, Apple Careers started with a simple mission: to make reliable job opportunities accessible to everyone. What began as a small team of dedicated career consultants has grown into a trusted recruitment agency, helping thousands of candidates every year.
              </p>
              <p>
                Our founders believed that careers have the power to transform lives, broaden horizons, and create lasting opportunities. This belief continues to guide everything we do today.
              </p>
              <p>
                Over the years, we’ve built strong relationships with employers, training providers, and global partners. These connections allow us to offer diverse job opportunities, skill development, and trusted career support — helping candidates build successful futures across India and abroad.
              </p>
            </motion.div>
          </Col>
          <Col md={6}>
            <motion.img
              src={Aboutimg}
              alt="About"
              className="img-fluid rounded shadow"
              style={{ height: "400px" }}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            />
          </Col>
        </Row>
      </Container>

      {/* Values Section */}
      <Container fluid className="py-5 bg-light">
        <motion.h2
          className="text-center mb-5 fw-bold"
          style={{ fontSize: "50px", fontFamily: "Times", color: '#FFCC00' }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our Values
        </motion.h2>

        <Row className="g-4 justify-content-center text-center">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Col xs={12} md={6} lg={3} key={index}>
                <motion.div
                  className="bg-white p-4 rounded shadow-sm hover:shadow-lg transition-shadow"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center rounded-circle mx-auto"
                    style={{
                      width: "64px",
                      height: "64px",
                      backgroundColor: "rgba(56, 182, 255, 0.1)",
                    }}
                  >
                    <Icon size={28} color="#38b6ff" />
                  </div>
                  <h5 className="fw-bold">{value.title}</h5>
                  <p className="text-muted">{value.description}</p>
                </motion.div>
              </Col>
            );
          })}
        </Row>
      </Container>




      <Testimonial />

      {/* CTA Section */}
      <Container className="text-center py-5 bg-light rounded-3">
        <motion.h2
          className="mb-3 fw-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Ready to Start Your Career?
        </motion.h2>

        <motion.p
          className="mb-4 text-muted"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Contact us today and let our experts guide you to the right job opportunities.
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button onClick={() => navigate('/contact')}  size="lg" className="px-4">
            Contact Us Now
          </Button>
        </motion.div>
      </Container>


      <Footer />
    </div>
  );
};

export default About;

