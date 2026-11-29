import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Container,
  Form,
  InputGroup,
  Card,
  Row,
  Col,
  Badge,
  Button,
  Spinner,
  Alert,
} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch,
  faUserDoctor,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';

const JADWAL_RTDB_URL =
  'https://caritau-22a5b-default-rtdb.firebaseio.com/jadwal_praktek_dokter.json';

const DAYS_ORDER = [
  { key: 'senin', label: 'Senin' },
  { key: 'selasa', label: 'Selasa' },
  { key: 'rabu', label: 'Rabu' },
  { key: 'kamis', label: 'Kamis' },
  { key: 'jumat', label: 'Jumat' },
  { key: 'sabtu', label: 'Sabtu' },
];

const DoctorScheduleSearch = () => {
  const [query, setQuery] = useState('');
  const [selectedClinic, setSelectedClinic] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchSchedule = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(JADWAL_RTDB_URL);
        const data = response.data;

        if (!isMounted) return;

        if (data && data.jadwal_dokter) {
          setMetadata(data.metadata || null);
          const list = Object.entries(data.jadwal_dokter)
            .filter(([, item]) => item && item.nama_dokter)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([id, item]) => ({
              id,
              ...item,
            }));
          setDoctors(list);
        } else {
          setDoctors([]);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError('Gagal memuat jadwal dokter dari database.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSchedule();

    return () => {
      isMounted = false;
    };
  }, []);

  const clinics = useMemo(() => {
    const unique = new Set(
      doctors.map((doc) => doc.klinik).filter(Boolean)
    );
    return Array.from(unique);
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((doc) => {
      if (selectedClinic && doc.klinik !== selectedClinic) {
        return false;
      }
      if (!q) return true;
      const nameMatch = String(doc.nama_dokter || '')
        .toLowerCase()
        .includes(q);
      const clinicMatch = String(doc.klinik || '')
        .toLowerCase()
        .includes(q);
      return nameMatch || clinicMatch;
    });
  }, [doctors, query, selectedClinic]);

  const renderScheduleValue = (value) => {
    const text = value || '-';
    if (text === '-') {
      return <span className="text-muted">-</span>;
    }
    if (text.toUpperCase() === 'PERJANJIAN') {
      return <Badge bg="info" text="dark">PERJANJIAN</Badge>;
    }
    return <span className="fw-semibold text-dark">{text}</span>;
  };

  return (
    <Container className="pb-5">
      <div className="mb-3">
        <h5 className="mb-1 fw-bold">
          {metadata?.judul || 'Jadwal Praktek Dokter Pelayanan Rawat Jalan'}
        </h5>
        <div className="text-muted small">
          {metadata?.rumah_sakit || 'RS Bayukarta'}
          {metadata?.edisi ? ` • Edisi ${metadata.edisi}` : ''}
        </div>
      </div>

      <Row className="g-2 mb-3">
        <Col xs={12} md={8}>
          <InputGroup>
            <InputGroup.Text>
              <FontAwesomeIcon icon={faSearch} />
            </InputGroup.Text>
            <Form.Control
              type="text"
              value={query}
              placeholder="Ketik nama dokter atau klinik (contoh: Arief, Obgyn, Mata)..."
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            {query && (
              <Button
                variant="outline-secondary"
                onClick={() => setQuery('')}
                aria-label="Hapus pencarian"
              >
                <FontAwesomeIcon icon={faXmark} />
              </Button>
            )}
          </InputGroup>
        </Col>
        <Col xs={12} md={4}>
          <Form.Select
            value={selectedClinic}
            onChange={(e) => setSelectedClinic(e.target.value)}
            aria-label="Filter klinik"
          >
            <option value="">Semua Klinik ({clinics.length})</option>
            {clinics.map((clinic) => (
              <option key={clinic} value={clinic}>
                {clinic}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-4">
          <Spinner animation="border" role="status" variant="danger" />
          <p className="mt-2 text-muted">Memuat jadwal dokter...</p>
        </div>
      ) : (
        <>
          <div className="text-muted small mb-3">
            Menampilkan <strong>{filteredDoctors.length}</strong> dari{' '}
            <strong>{doctors.length}</strong> jadwal dokter
          </div>

          {filteredDoctors.length === 0 ? (
            <Alert variant="light" className="text-center border">
              Jadwal dokter untuk "{query}" tidak ditemukan.
            </Alert>
          ) : (
            <Row xs={1} lg={2} className="g-3">
              {filteredDoctors.map((doc) => (
                <Col key={doc.id}>
                  <Card className="h-100 doctor-schedule-card">
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <div>
                          <Badge bg="danger" className="mb-2">
                            {doc.klinik}
                          </Badge>
                          <Card.Title className="h6 fw-bold mb-0">
                            <FontAwesomeIcon
                              icon={faUserDoctor}
                              className="me-2 text-danger"
                            />
                            {doc.nama_dokter}
                          </Card.Title>
                        </div>
                      </div>

                      <div className="schedule-grid mt-3">
                        {DAYS_ORDER.map((day) => (
                          <div key={day.key} className="schedule-day-row">
                            <span className="schedule-day-label">
                              {day.label}
                            </span>
                            <span className="schedule-day-time">
                              {renderScheduleValue(doc.jadwal?.[day.key])}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}

          {metadata?.catatan && (
            <p className="text-muted small mt-4 mb-0">{metadata.catatan}</p>
          )}
        </>
      )}
    </Container>
  );
};

export default DoctorScheduleSearch;
