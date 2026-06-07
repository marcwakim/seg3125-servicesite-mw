import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ExpertBooking({ setView }) {
  const [step, setStep] = useState(1);
  const theme = { bg: '#ffffff', sidebar: '#e0f7fa', accent: '#00bcd4', text: '#333' };

  return (
    <Container fluid className="p-0" style={{ backgroundColor: theme.bg, minHeight: '100vh' }}>
      <Row className="m-0 h-100">
        
        <Col md={3} className="p-4" style={{ backgroundColor: theme.sidebar, minHeight: '100vh', borderRight: `1px solid ${theme.accent}` }}>
          <Button variant="link" style={{ color: theme.text, padding: 0, marginBottom: '40px' }} onClick={() => setView('landing')}>
            ← Exit Setup
          </Button>
          <h5 style={{ color: theme.text }}>Filters</h5>
          <Form.Check type="checkbox" label="Blonde Leaf" defaultChecked className="mb-3" />
          <Form.Check type="checkbox" label="Dark Leaf" className="mb-4" />
          <h5 style={{ color: theme.text }}>Zone</h5>
          <Form.Check type="checkbox" label="Quiet Focus" defaultChecked className="mb-3" />
        </Col>

        <Col md={9} className="p-5 d-flex flex-column align-items-center">
          
          {step === 1 && (
            <div className="w-100" style={{ maxWidth: '600px', marginTop: '10vh' }}>
              <div className="p-4 mb-5 text-center text-white" style={{ backgroundColor: theme.accent, borderRadius: '8px' }}>
                <h2 className="m-0">Custom Preparation</h2>
              </div>
              <Form.Select size="lg" className="mb-4" style={{ border: `2px solid ${theme.accent}` }}>
                <option>Flavor: Serbetli Mix</option>
              </Form.Select>
              <Form.Select size="lg" className="mb-5" style={{ border: `2px solid ${theme.accent}` }}>
                <option>Bowl: Japona Mummy</option>
              </Form.Select>
              <div className="d-flex justify-content-end">
                <Button size="lg" style={{ backgroundColor: theme.accent, border: 'none' }} onClick={() => setStep(2)}>
                  Next: Select Seating
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="w-100" style={{ maxWidth: '600px', marginTop: '10vh' }}>
              <h2 className="text-center mb-5" style={{ color: theme.accent }}>Select Your Workspace</h2>
              <Row className="mb-4">
                <Col><Button variant="outline-info" className="w-100">Social Bar</Button></Col>
                <Col><Button variant="info" className="w-100 text-white" style={{ backgroundColor: theme.accent }}>Quiet Focus</Button></Col>
              </Row>
              <Card className="text-center p-5 mb-5" style={{ border: '2px dashed #ccc' }}>
                <div style={{ width: '50px', height: '50px', backgroundColor: theme.accent, margin: '0 auto' }}></div>
                <p className="mt-3 text-muted">Booth 3 - Solo</p>
              </Card>
              <div className="d-flex justify-content-end">
                <Button size="lg" style={{ backgroundColor: theme.accent, border: 'none' }} onClick={() => setStep(3)}>
                  Review Order
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="w-100" style={{ maxWidth: '500px', marginTop: '5vh' }}>
              <h2 className="text-center mb-4" style={{ color: theme.accent }}>Booking Confirmation</h2>
              <Card className="mb-4 shadow-sm" style={{ border: 'none', backgroundColor: '#f8f9fa' }}>
                <Card.Body>
                  <p><strong>Zone:</strong> Solo (Booth 3)</p>
                  <p><strong>Blend Selection:</strong> Blonde Leaf — Serbetli Mix</p>
                  <p><strong>Hardware Selection:</strong> Japona Mummy Bowl</p>
                  <p><strong>Arrival Time:</strong> Sunday, 8:00 PM</p>
                </Card.Body>
              </Card>
              <div className="text-center mb-4">
                <div style={{ width: '150px', height: '150px', backgroundColor: '#e9ecef', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="text-muted">QR Code</span>
                </div>
              </div>
              <Button size="lg" className="w-100" style={{ backgroundColor: theme.accent, border: 'none' }} onClick={() => alert('Session Locked In!')}>
                Confirm & Lock In Session
              </Button>
            </div>
          )}
          
        </Col>
      </Row>
    </Container>
  );
}

export default ExpertBooking;