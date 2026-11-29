import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Card, Row, Col } from 'react-bootstrap';
import ContactSearch from './components/ContactSearch';
import DoctorScheduleSearch from './components/DoctorScheduleSearch';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPhone,
  faCalendarAlt,
} from '@fortawesome/free-solid-svg-icons';
import './App.css';

function App() {
  const [showContactSearch, setShowContactSearch] = useState(true);
  const [showImage1, setShowImage1] = useState(false);

  const toggleContactSearch = () => {
    setShowContactSearch(!showContactSearch);
    setShowImage1(false);
  };

  const toggleImage1 = () => {
    setShowImage1(!showImage1);
    setShowContactSearch(false);
  };

  return (
    <Router>
      <div className="text-center mt-5">
        <h3 className="fw-bold mb-1">RAJAL APP</h3>
        <p className="text-muted small mb-0">
          RS Bayukarta · Pelayanan Rawat Jalan
        </p>
      </div>

      <div className="container mt-4">
        <Row>
          <Col xs={12} className="mb-4">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title className="text-center fw-bold mb-4">
                  Menu
                </Card.Title>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faPhone}
                    size="lg"
                    className={`icon ${
                      showContactSearch ? 'text-primary' : 'text-secondary'
                    }`}
                  />
                  <button
                    type="button"
                    className={`btn btn-card ${
                      showContactSearch ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={toggleContactSearch}
                  >
                    Cari No Ext Ruangan
                  </button>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    size="lg"
                    className={`icon ${
                      showImage1 ? 'text-danger' : 'text-secondary'
                    }`}
                  />
                  <button
                    type="button"
                    className={`btn btn-card ${
                      showImage1 ? 'btn-danger' : 'btn-secondary'
                    }`}
                    onClick={toggleImage1}
                  >
                    Jadwal Dokter
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      <div className="container mt-4">
        {showContactSearch && <ContactSearch />}

        {showImage1 && <DoctorScheduleSearch />}
      </div>
    </Router>
  );
}

export default App;
