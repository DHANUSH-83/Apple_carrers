import React from "react";
import { Card, Container, Row, Col, Button } from "react-bootstrap";
import { Building2,Settings, MapPin, Users, Calendar, Globe2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar.jsx";
import MainServices from "./MainServices.jsx";
import Footer from "../../components/Footer/Footer.jsx";

const Services = () => {

 const navigate = useNavigate();

  const services = [
  {
    icon: Settings,
    title: "Plumbing & Electrical Works",
    description:
      "Skilled technicians for plumbing, electrical repairs, maintenance, and trusted placements.",
    features: [
      "Electrical installations & repairs",
      "Plumbing services & maintenance",
      "Short-term & long-term roles",
      "Domestic & international opportunities",
    ],
  },
  {
    icon: Building2,
    title: "Warehouse & Logistics",
    description:
      "Logistics roles including packing, loading, inventory handling, and warehouse operations.",
    features: [
      "Inventory management",
      "Packing & shipping",
      "Loading & unloading",
      "Forklift & machine operations",
    ],
  },
  {
    icon: Users,
    title: "Office & Administrative Staff",
    description:
      "Admin roles in accounting, HR, clerical tasks, documentation, and office support.",
    features: [
      "Accounting & bookkeeping",
      "PA & office support",
      "HR & clerical roles",
      "Domestic & international placements",
    ],
  },
  {
    icon: MapPin,
    title: "Industrial & Construction Jobs",
    description:
      "Construction and industrial roles involving machinery, fabrication, and on-site operations.",
    features: [
      "Construction & labor work",
      "Machinery operation",
      "Industrial helpers & assistants",
      "Safe workplace guaranteed",
    ],
  },
  {
    icon: Globe2,
    title: "Skilled & Unskilled Labor",
    description:
      "Workers for cleaning, helping, operating, and general labor across industries.",
    features: [
      "General helpers & support staff",
      "Cleaners & maintenance staff",
      "Skilled & unskilled operators",
      "Flexible job durations",
    ],
  },
  {
    icon: Calendar,
    title: "Training & Skill Development",
    description:
      "Training programs offering certifications, practical skill development, and job support.",
    features: [
      "Technical & soft skills training",
      "Certification programs",
      "Practical & hands-on sessions",
      "Placement support after training",
    ],
  },
];


  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="flex-grow-1 pt-5 pb-5">
        {/* Hero Section */}
        <Container className="text-center py-5">
          <motion.h1
            className="display-4 fw-bold mb-3"
            style={{
              fontSize: "70px",
              color: "#f5821f",
              fontStyle: "italic",
              fontFamily: "Times",
            }}
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h1>

          <MainServices />

          <motion.p
            className="lead text-muted"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            From technical trades to office jobs, we provide career opportunities for all.
          </motion.p>
        </Container>

        {/* Services Grid */}
        <Container className="py-5">
          <Row className="g-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Col key={index} xs={12} md={6} lg={4}>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-100 shadow-sm border-0">
                      <Card.Body className="text-center">
                        <div
                          className="mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10"
                          style={{ width: "50px", height: "50px" }}
                        >
                          <Icon className="text-primary" size={24} />
                        </div>

                        <Card.Title className="fw-bold">{service.title}</Card.Title>

                        <Card.Text className="text-muted">{service.description}</Card.Text>

                        {/* Feature List with Tick Icons */}
                        <ul className="list-unstyled mt-3 text-start">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="mb-2 d-flex align-items-center">
                              <Check size={16} className="me-2 text-success fw-bold" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </Container>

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
            <Button onClick={() => navigate('/contact')} size="lg" className="px-4">
              Contact Us Now
            </Button>
          </motion.div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
