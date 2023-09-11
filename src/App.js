import React, { useState } from 'react';
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Row, Col } from 'react-bootstrap';
import ContactSearch from './../src/components/ContactSearch';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPhone, // Ikon telepon
  faCalendarAlt, // Ikon kalender
  faClock, // Ikon jam
} from '@fortawesome/free-solid-svg-icons'; // Mengimpor ikon dari FontAwesome
import './App.css'; // Impor file CSS Anda

function App() {
  const [showContactSearch, setShowContactSearch] = useState(false);
  const [showImage1, setShowImage1] = useState(false);
  const [showImage2, setShowImage2] = useState(false);

  const toggleContactSearch = () => {
    setShowContactSearch(!showContactSearch);
    setShowImage1(false);
    setShowImage2(false);
  };

  const toggleImage1 = () => {
    setShowImage1(!showImage1);
    setShowContactSearch(false);
    setShowImage2(false);
  };

  const toggleImage2 = () => {
    setShowImage2(!showImage2);
    setShowContactSearch(false);
    setShowImage1(false);
  };

  return (
    <Router>
      <div className="text-center mt-5">
        <h3>RAJAL APP</h3>
      </div>

      <div className="container mt-4">
        <Row>
          {/* Card Menu - Tampil di semua perangkat */}
          <Col xs={12} className="mb-4">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title className="text-center mb-4">Menu</Card.Title>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faPhone}
                    size="lg"
                    className={`icon ${
                      showContactSearch ? 'text-primary' : 'text-secondary'
                    }`}
                  />
                  <button
                    className={`btn-card ${
                      showContactSearch ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={toggleContactSearch}
                  >
                    Cari No Ext Ruangan
                  </button>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    size="lg"
                    className={`icon ${
                      showImage1 ? 'text-danger' : 'text-secondary'
                    }`}
                  />
                  <button
                    className={`btn-card ${
                      showImage1 ? 'btn-danger' : 'btn-secondary'
                    }`}
                    onClick={toggleImage1}
                  >
                    Jadwal Dokter
                  </button>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <FontAwesomeIcon
                    icon={faClock}
                    size="lg"
                    className={`icon ${
                      showImage2 ? 'text-warning' : 'text-secondary'
                    }`}
                  />
                  <button
                    className={`btn-card ${
                      showImage2 ? 'btn-warning' : 'btn-secondary'
                    }`}
                    onClick={toggleImage2}
                  >
                    Jam Dinas
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      <div className="container mt-4">
        {showContactSearch && <ContactSearch />}

        {showImage1 && (
          <div className="text-center mt-3">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/caritau-22a5b.appspot.com/o/Jadwal%20dokter%20edisi%20Juni%202023.jpg?alt=media&token=8b4901e3-289c-40b8-95dd-bde4a199e560"
              alt="Gambar 1"
              style={{ maxWidth: '100%' }}
            />
          </div>
        )}

        {showImage2 && (
          <div className="text-center mt-3">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/caritau-22a5b.appspot.com/o/Jam%20Dinas%20Rajal.jpg?alt=media&token=e9c7b3c3-8d09-4614-835f-5028f6c55fcd"
              alt="Gambar 2"
              style={{ maxWidth: '100%' }}
            />
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
