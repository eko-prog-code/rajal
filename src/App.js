import React, { useState } from 'react';
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Card, Row, Col } from 'react-bootstrap';
import ContactSearch from './../src/components/ContactSearch';
import Zoom from 'react-image-zoom';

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
          {/* Card Menu - Hanya tampil di tampilan mobile */}
          <Col xs={12} className="mb-4 d-md-none">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title>Menu</Card.Title>
                <Button
                  variant="primary"
                  size="lg"
                  className={`mt-3 ${showContactSearch ? 'w-100' : ''}`}
                  onClick={toggleContactSearch}
                >
                  {showContactSearch ? 'Sembunyikan' : 'Cari No Ext Ruangan'}
                </Button>
                <Button
                  variant="danger"
                  size="lg"
                  className={`mt-3 ${showImage1 ? 'w-100' : ''}`}
                  onClick={toggleImage1}
                >
                  {showImage1 ? 'Sembunyikan' : 'Jadwal Dokter'}
                </Button>
                <Button
                  variant="warning"
                  size="lg"
                  className={`mt-3 ${showImage2 ? 'w-100' : ''}`}
                  onClick={toggleImage2}
                >
                  {showImage2 ? 'Sembunyikan' : 'Jam Dinas'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row>
          {/* Card 1 - Hanya tampil di tampilan desktop */}
          <Col xs={12} md={4} className="mb-4 d-none d-md-block">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title>Cari no extension ruangan</Card.Title>
                <Button
                  variant="primary"
                  size="lg"
                  className={`mt-3 ${showContactSearch ? 'w-100' : ''}`}
                  onClick={toggleContactSearch}
                >
                  {showContactSearch ? 'Sembunyikan' : 'Tampilkan'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
          {/* Card 2 - Hanya tampil di tampilan desktop */}
          <Col xs={12} md={4} className="mb-4 d-none d-md-block">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title>Melihat Jadwal Dokter</Card.Title>
                <Button
                  variant="danger"
                  size="lg"
                  className={`mt-3 ${showImage1 ? 'w-100' : ''}`}
                  onClick={toggleImage1}
                >
                  {showImage1 ? 'Sembunyikan' : 'Tampilkan'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
          {/* Card 3 - Hanya tampil di tampilan desktop */}
          <Col xs={12} md={4} className="mb-4 d-none d-md-block">
            <Card className="mobile-card">
              <Card.Body>
                <Card.Title>Melihat Jam Dinas</Card.Title>
                <Button
                  variant="warning"
                  size="lg"
                  className={`mt-3 ${showImage2 ? 'w-100' : ''}`}
                  onClick={toggleImage2}
                >
                  {showImage2 ? 'Sembunyikan' : 'Tampilkan'}
                </Button>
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
