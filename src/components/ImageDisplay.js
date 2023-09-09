import React, { useState } from 'react';
import { Container, Button } from 'react-bootstrap';

const ImageDisplay = () => {
  const [showImage, setShowImage] = useState(false);

  return (
    <Container>
      <Button
        variant="primary"
        onClick={() => setShowImage(!showImage)}
        className="my-4"
      >
        {showImage ? 'Sembunyikan Gambar' : 'Tampilkan Gambar'}
      </Button>
      {showImage && (
        <img
          src="https://www.example.com/your-image-url.jpg"
          alt="Gambar Eksternal"
          className="img-fluid"
        />
      )}
    </Container>
  );
};

export default ImageDisplay;
