import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, FormControl, Carousel, Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactSearch = () => {
  const [query, setQuery] = useState('');
  const [contacts, setContacts] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://caritau-22a5b-default-rtdb.firebaseio.com/produk.json`
        );
        const data = response.data;

        if (data) {
          const filteredContacts = Object.values(data).filter((item) =>
            item.title.toLowerCase().includes(query.toLowerCase())
          );
          setContacts(filteredContacts);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [query]);

  return (
    <Container>
      <FormControl
        type="text"
        placeholder="Cari Nama Ruangan..."
        className="my-4"
        onChange={(e) => setQuery(e.target.value)}
      />
      <Row xs={1} sm={2} md={3}> {/* Menyesuaikan jumlah card per baris */}
        {contacts.map((contact, index) => (
          <Col key={index}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>{contact.title}</Card.Title>
                <Card.Text>Nomor Extension: {contact.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ContactSearch;
