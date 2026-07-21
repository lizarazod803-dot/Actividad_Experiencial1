import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';


const HeroSection = () => {
  return (
    <div className="bg-light py-5 mb-5 border-bottom">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-4 mb-md-0">
            <h1 className="display-4 fw-bold text-dark">El verdadero sabor tradicional</h1>
            <p className="lead text-muted">
              Panes artesanales, almojábanas y amasijos horneados frescos cada mañana para endulzar tus días.
            </p>
            <Button variant="danger" size="lg" href="#productos">
              Ver Menú
            </Button>
          </Col>
          <Col md={6} className="text-center">
            <img 
              src="/Pananderia.png" 
              alt="Panadería Hornitos" 
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroSection;