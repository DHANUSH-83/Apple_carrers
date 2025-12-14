// MainServicesPage.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  Palmtree,
  Heart,
  Home,
  MapPin,
  Globe,
  Check,
  Wrench
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar/Navbar.jsx";

import ser1 from "../../assets/services/1.jpg";
import ser2 from "../../assets/services/2.jpg";
import ser3 from "../../assets/services/3.jpg";
import ser4 from "../../assets/services/4.jpg";
import ser5 from "../../assets/services/5.jpg";
import ser6 from "../../assets/services/6.jpg";


const WHATSAPP_NUMBER = "9629175331";

// ---------------------- SERVICE DATA ----------------------
const servicesData = [
  {
    key: "plumbing_electrical",
    icon: Palmtree,
    title: "Plumbing & Electrical Works",
    subtitle: "Certified technical trades",
    description:
      "Skilled technicians for plumbing, electrical installations, repairs, and maintenance with verified employers.",
    features: [
      "Electrical installations & repairs",
      "Plumbing services & maintenance",
      "Short-term & long-term roles",
      "Domestic & international opportunities",
    ],
    image: ser1,
    whatsappMsg: "Hi! I want info about Plumbing & Electrical Works.",
  },
  {
    key: "warehouse_logistics",
    icon: Heart,
    title: "Warehouse & Logistics",
    subtitle: "Efficient handling & operations",
    description:
      "Jobs in inventory management, packing, loading/unloading, and logistics operations with trusted employers.",
    features: [
      "Inventory management",
      "Packing & shipping",
      "Loading & unloading",
      "Forklift & machine operations",
    ],
    image: ser2,
    whatsappMsg: "Hi! I want info about Warehouse & Logistics Jobs.",
  },
  {
    key: "office_admin",
    icon: Home,
    title: "Office & Administrative Staff",
    subtitle: "Admin, clerical & support roles",
    description:
      "Positions in administration, accounting, PA support, HR, and clerical work across industries.",
    features: [
      "Accounting & bookkeeping",
      "PA & office support",
      "HR & clerical roles",
      "Domestic & international placements",
    ],
    image: ser3,
    whatsappMsg: "Hi! I want info about Office & Administrative Jobs.",
  },
  {
    key: "industrial_construction",
    icon: MapPin,
    title: "Industrial & Construction Jobs",
    subtitle: "Construction, fabrication & machinery work",
    description:
      "Opportunities in construction sites, fabrication, heavy machinery, and industrial operations with safety ensured.",
    features: [
      "Construction & labor work",
      "Machinery operation",
      "Industrial helpers & assistants",
      "Safe workplace guaranteed",
    ],
    image: ser4,
    whatsappMsg: "Hi! I want info about Industrial & Construction Jobs.",
  },
  {
    key: "skilled_unskilled",
    icon: Globe,
    title: "Skilled & Unskilled Labor",
    subtitle: "Helpers, cleaners & multi-category workers",
    description:
      "Helpers, cleaners, operators, and multi-category workers for domestic and international placements.",
    features: [
      "General helpers & support staff",
      "Cleaners & maintenance staff",
      "Skilled & unskilled operators",
      "Flexible job durations",
    ],
    image: ser5,
    whatsappMsg: "Hi! I want info about Skilled & Unskilled Labor Jobs.",
  },
  {
  key: "domestic_technical_services",
  icon: Wrench,
  title: "Domestic Technical Works",
  subtitle: "Electricians, mechanics & maintenance staff",
  description:
    "Certified and experienced electricians, mechanics, plumbers, and maintenance technicians for residential and commercial domestic works.",
  features: [
    "Electricians & wiring technicians",
    "Mechanics & equipment repair staff",
    "Plumbers & sanitary workers",
    "AC, HVAC & maintenance technicians",
  ],
  image: ser6, // update image name if needed
  whatsappMsg: "Hi! I want info about Domestic Technical Worker jobs.",
},


];



// ---------------------- ANIMATION VARIANTS ----------------------
const imageVariants = {
  left: {
    hidden: { opacity: 0, x: -120 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  },
  right: {
    hidden: { opacity: 0, x: 120 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  },
};

const textVariants = {
  left: {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  },
};

// ---------------------- MAIN COMPONENT ----------------------
const MainServicesPage = () => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="flex-grow-1">
        {/* Hero Section */}
        <Container className="py-5 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lead text-muted mx-auto"
            style={{ maxWidth: 760 }}
          >Premium career services — skilled & unskilled jobs, warehouse & logistics, office & admin roles, industrial & construction jobs, overseas placements, and training programs.
          </motion.p>
        </Container>

        {/* Services Section */}
        <Container>
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            const isReverse = idx % 2 === 1;

            return (
              <section key={service.key} className="py-5">
                <Row className="align-items-center gy-4">
                  {/* IMAGE SECTION */}
                  <Col lg={6} className={isReverse ? "order-lg-2" : ""}>
                    <motion.div
                      variants={imageVariants[isReverse ? "right" : "left"]}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.2 }}
                    >
                      <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div style={{ height: 420 }}>
                          <img
                            src={service.image}
                            alt={service.title}
                            className="img-fluid w-100"
                            style={{ objectFit: "cover", height: "420px" }}
                          />
                        </div>
                      </Card>
                    </motion.div>
                  </Col>

                  {/* TEXT SECTION */}
                  <Col lg={6} className={isReverse ? "order-lg-1" : ""}>
                    <motion.div
                      variants={textVariants[isReverse ? "left" : "right"]}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.2 }}
                    >
                      <div style={{ maxWidth: 720 }}>
                        <div className="d-flex align-items-center mb-3">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center me-3"
                            style={{
                              width: 60,
                              height: 60,
                              background:
                                "linear-gradient(135deg,#e6f5ff,#f0fbff)",
                            }}
                          >
                            <Icon size={28} className="text-primary" />
                          </div>

                          <div>
                            <h3 className="mb-0 fw-bold" style={{color:'#0054a6'}}>{service.title}</h3>
                            <small className="text-muted">
                              {service.subtitle}
                            </small>
                          </div>
                        </div>

                        <p className="text-secondary">
                          {service.description}
                        </p>

                        <Row>
                          <Col md={6}>
                            <ul className="list-unstyled">
                              {service.features.slice(0, 2).map((f, i) => (
                                <li
                                  key={i}
                                  className="mb-2 d-flex align-items-center"
                                >
                                  <Check
                                    size={16}
                                    className="me-2 text-success"
                                  />{" "}
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </Col>

                          <Col md={6}>
                            <ul className="list-unstyled">
                              {service.features.slice(2).map((f, i) => (
                                <li
                                  key={i}
                                  className="mb-2 d-flex align-items-center"
                                >
                                  <Check
                                    size={16}
                                    className="me-2 text-success"
                                  />{" "}
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </Col>
                        </Row>

                        {/* WhatsApp Button */}
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            service.whatsappMsg
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-success px-4 mt-3"
                        >
                          Enquire via WhatsApp
                        </a>
                      </div>
                    </motion.div>
                  </Col>
                </Row>
              </section>
            );
          })}
        </Container>
      </main>
    </div>
  );
};

export default MainServicesPage;
