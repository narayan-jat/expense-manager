import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Header.css';

function Header() {
  return (
    <header className="finlogger-header">
      <Container fluid className="finlogger-header-inner py-3">
        <Row className="align-items-center g-2">
          <Col xs={12} md={6}>
            <h1 className="finlogger-heading mb-0">Finlogger</h1>
          </Col>
          <Col xs={12} md={6}>
            <p className="finlogger-tagline mb-0 text-md-end">
              Your finance diary
            </p>
          </Col>
        </Row>
      </Container>
    </header>
  );
}

export default Header;
