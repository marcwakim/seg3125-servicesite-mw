import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';

function LandingPage({ setView }) {
  return (
    <Container className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <h1 className="mb-5" style={{ fontWeight: 'bold', color: '#333' }}>Premium Hookah Lounge</h1>
      <Row className="w-100" style={{ maxWidth: '800px' }}>
        <Col md={6} className="mb-3">
          <Button 
            variant="dark" 
            size="lg" 
            className="w-100 py-5" 
            style={{ backgroundColor: '#212529', border: '2px solid #e83e8c' }}
            onClick={() => setView('group')}
          >
            <h3 style={{ color: '#e83e8c' }}>Night Out (Groups)</h3>
            <p className="text-light m-0">Frictionless booking & bill splitting</p>
          </Button>
        </Col>
        <Col md={6}>
          <Button 
            variant="light" 
            size="lg" 
            className="w-100 py-5" 
            style={{ backgroundColor: '#ffffff', border: '2px solid #00bcd4' }}
            onClick={() => setView('expert')}
          >
            <h3 style={{ color: '#00bcd4' }}>Expert Interface</h3>
            <p className="text-muted m-0">Advanced preparation & quiet zones</p>
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default LandingPage;