import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  Container,
  FormControl,
  InputGroup,
  Card,
  Row,
  Col,
  Button,
  Modal,
  Form,
  Alert,
  Spinner,
} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPencil,
  faTrash,
  faPlus,
  faSearch,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';

const RTDB_BASE_URL =
  'https://caritau-22a5b-default-rtdb.firebaseio.com/produk';

const ContactSearch = () => {
  const [query, setQuery] = useState('');
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${RTDB_BASE_URL}.json`);
      const data = response.data;

      if (data) {
        const list = Object.entries(data)
          .filter(([, item]) => item && item.title !== undefined)
          .map(([key, item]) => ({
            ...item,
            key,
          }));
        setContacts(list);
      } else {
        setContacts([]);
      }
    } catch (error) {
      console.error(error);
      setFeedback({
        type: 'danger',
        message: 'Gagal memuat data nomor extension.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const filteredContacts = contacts.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const titleMatch = String(item.title ?? '')
      .toLowerCase()
      .includes(q);
    const descMatch = String(item.desc ?? '')
      .toLowerCase()
      .includes(q);
    return titleMatch || descMatch;
  });

  const openAddModal = () => {
    setEditingContact(null);
    setFormTitle('');
    setFormDesc('');
    setFormError('');
    setShowFormModal(true);
  };

  const openEditModal = (contact) => {
    setEditingContact(contact);
    setFormTitle(String(contact.title ?? ''));
    setFormDesc(String(contact.desc ?? ''));
    setFormError('');
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    if (saving) return;
    setShowFormModal(false);
    setEditingContact(null);
    setFormError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const trimmedTitle = formTitle.trim();
    const trimmedDesc = formDesc.trim();

    if (!trimmedTitle || !trimmedDesc) {
      setFormError('Nama ruangan dan nomor extension wajib diisi.');
      return;
    }

    const parsedDesc = /^\d+$/.test(trimmedDesc)
      ? Number(trimmedDesc)
      : trimmedDesc;

    setSaving(true);
    setFormError('');
    try {
      if (editingContact) {
        await axios.patch(`${RTDB_BASE_URL}/${editingContact.key}.json`, {
          title: trimmedTitle,
          desc: parsedDesc,
        });
        setContacts((prev) =>
          prev.map((item) =>
            item.key === editingContact.key
              ? { ...item, title: trimmedTitle, desc: parsedDesc }
              : item
          )
        );
        setFeedback({
          type: 'success',
          message: `Nomor extension "${trimmedTitle}" berhasil diperbarui.`,
        });
      } else {
        const newPayload = {
          id: Date.now(),
          title: trimmedTitle,
          desc: parsedDesc,
        };
        const response = await axios.post(`${RTDB_BASE_URL}.json`, newPayload);
        const newKey = response.data?.name || String(Date.now());
        setContacts((prev) => [{ key: newKey, ...newPayload }, ...prev]);
        setFeedback({
          type: 'success',
          message: `Nomor extension "${trimmedTitle}" berhasil ditambahkan.`,
        });
      }
      setShowFormModal(false);
      setEditingContact(null);
    } catch (error) {
      console.error(error);
      setFormError(
        'Gagal menyimpan perubahan ke server. Silakan coba lagi.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await axios.delete(`${RTDB_BASE_URL}/${deleteTarget.key}.json`);
      setContacts((prev) =>
        prev.filter((item) => item.key !== deleteTarget.key)
      );
      setFeedback({
        type: 'success',
        message: `Nomor extension "${deleteTarget.title}" berhasil dihapus.`,
      });
      setDeleteTarget(null);
    } catch (error) {
      console.error(error);
      setFeedback({
        type: 'danger',
        message: 'Gagal menghapus nomor extension. Silakan coba lagi.',
      });
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container className="pb-5 px-0">
      {feedback && (
        <Alert
          variant={feedback.type}
          dismissible
          onClose={() => setFeedback(null)}
          className="mt-2"
        >
          {feedback.message}
        </Alert>
      )}

      <div className="d-flex flex-column flex-sm-row gap-2 align-items-stretch align-items-sm-center my-4">
        <InputGroup>
          <InputGroup.Text className="bg-white">
            <FontAwesomeIcon icon={faSearch} className="text-muted" />
          </InputGroup.Text>
          <FormControl
            type="text"
            value={query}
            placeholder="Cari Nama Ruangan atau No Ext..."
            onChange={(e) => setQuery(e.target.value)}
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
        <Button
          variant="success"
          className="text-nowrap d-flex align-items-center justify-content-center px-3"
          onClick={openAddModal}
        >
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Add No Ext
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-4">
          <Spinner animation="border" role="status" variant="primary" />
          <p className="mt-2 text-muted">Memuat data extension...</p>
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="text-center py-4 text-muted">
          Tidak ada data ruangan yang sesuai.
        </div>
      ) : (
        <Row xs={1} sm={2} md={3}>
          {filteredContacts.map((contact) => (
            <Col key={contact.key} className="mb-3">
              <Card className="h-100 extension-card">
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title className="fs-6 fw-bold mb-2">
                      {contact.title}
                    </Card.Title>
                    <Card.Text className="text-secondary mb-3">
                      Nomor Extension:{' '}
                      <strong className="text-primary font-mono-tabular">
                        {contact.desc}
                      </strong>
                    </Card.Text>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => openEditModal(contact)}
                      title="Edit No Ext"
                      aria-label={`Edit ${contact.title}`}
                    >
                      <FontAwesomeIcon icon={faPencil} />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => setDeleteTarget(contact)}
                      title="Hapus No Ext"
                      aria-label={`Hapus ${contact.title}`}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Modal Add / Edit No Ext */}
      <Modal show={showFormModal} onHide={closeFormModal} centered>
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton={!saving}>
            <Modal.Title>
              {editingContact ? 'Edit No Extension' : 'Add No Ext'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Form.Group className="mb-3" controlId="extRoomTitle">
              <Form.Label>Nama Ruangan</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan nama ruangan"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                disabled={saving}
                autoFocus
              />
            </Form.Group>
            <Form.Group controlId="extRoomDesc">
              <Form.Label>Nomor Extension</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan nomor extension (contoh: 105)"
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                disabled={saving}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={closeFormModal}
              disabled={saving}
            >
              Batal
            </Button>
            <Button variant="primary" type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Modal Konfirmasi Hapus */}
      <Modal
        show={Boolean(deleteTarget)}
        onHide={() => !saving && setDeleteTarget(null)}
        centered
      >
        <Modal.Header closeButton={!saving}>
          <Modal.Title>Hapus Nomor Extension</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Apakah Anda yakin ingin menghapus nomor extension{' '}
          <strong>{deleteTarget?.title}</strong> (Ext:{' '}
          <strong>{deleteTarget?.desc}</strong>)?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setDeleteTarget(null)}
            disabled={saving}
          >
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirmDelete}
            disabled={saving}
          >
            {saving ? 'Menghapus...' : 'Hapus'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ContactSearch;
