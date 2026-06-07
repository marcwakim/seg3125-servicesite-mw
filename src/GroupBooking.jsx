import React, { useState } from 'react';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';

function GroupBooking({ setView }) {
  const [step, setStep] = useState(1);
  const [partySize, setPartySize] = useState(8);

  const theme = { bg: '#212529', accent: '#e83e8c', text: '#f8f9fa' };

  return (
    <Container fluid style={{ backgroundColor: theme.bg, color: theme.text, minHeight: '100vh' }} className="p-5 d-flex flex-column align-items-center">
      <Button variant="link" style={{ color: theme.text, position: 'absolute', top: 20, left: 20 }} onClick={() => setView('landing')}>
        ← Back
      </Button>

      {step === 1 && (
        <div className="w-100 d-flex flex-column align-items-center" style={{ maxWidth: '500px', marginTop: '10vh' }}>
          <h1 style={{ color: theme.accent, marginBottom: '50px' }}>Plan Your Night</h1>
          <h3 className="mb-4">Party Size: {partySize}</h3>
          <Form.Range 
            min={2} max={15} 
            value={partySize} 
            onChange={(e) => setPartySize(e.target.value)} 
            className="mb-5"
          />
          <Button variant="secondary" size="lg" className="w-100 mb-5">Saturday Night</Button>
          <Button size="lg" className="w-100" style={{ backgroundColor: theme.accent, border: 'none' }} onClick={() => setStep(2)}>
            Find Tables
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="w-100 d-flex flex-column align-items-center" style={{ maxWidth: '600px', marginTop: '5vh' }}>
          <h2 style={{ color: theme.accent, marginBottom: '30px' }}>Choose Your Package</h2>
          <Card className="w-100 mb-4" style={{ backgroundColor: '#343a40', border: `3px solid ${theme.accent}` }}>
            <Card.Body>
              <Card.Title className="text-white">The Beginner Group Package</Card.Title>
              <Card.Text className="text-light">Includes our most popular smooth flavors, pre-packed and ready.</Card.Text>
              <h4 style={{ color: theme.accent }}>$25 / person</h4>
            </Card.Body>
          </Card>
          <Button size="lg" className="w-100 mt-4" style={{ backgroundColor: theme.accent, border: 'none' }} onClick={() => setStep(3)}>
            Continue
          </Button>
        </div>
      )}

      {step === 3 && (
        <div className="w-100 d-flex flex-column align-items-center" style={{ maxWidth: '500px', marginTop: '5vh' }}>
          <h2 style={{ color: theme.accent, marginBottom: '30px' }}>Reservation Summary</h2>
          <div className="text-center mb-5" style={{ fontSize: '1.2rem' }}>
            <p><strong>Date:</strong> Saturday Night</p>
            <p><strong>Party Size:</strong> {partySize} Guests</p>
            <p><strong>Selection:</strong> The Beginner Group Package</p>
            <h3 className="mt-4 text-white">Total Deposit: ${(partySize * 25) / 2}.00</h3>
          </div>
          <Row className="w-100 mb-4">
            <Col><Button variant="secondary" className="w-100 p-3">Pay Full Deposit</Button></Col>
            <Col><Button className="w-100 p-3" style={{ backgroundColor: theme.accent, border: 'none' }}>Split Bill with Group</Button></Col>
          </Row>
          <p className="text-muted small mb-1">Share this link to split the cost!</p>
          <Form.Control type="text" readOnly value={`lounge.com/split/chloe-${partySize}`} className="text-center mb-5 bg-dark text-light" />
          <Button variant="success" size="lg" className="w-100" onClick={() => alert('Confirmed!')}>Confirm Booking</Button>
        </div>
      )}
    </Container>
  );
}

export default GroupBooking;