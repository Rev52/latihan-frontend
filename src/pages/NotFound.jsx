import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <Row className="justify-content-center text-center">
        <Col md={6}>
          <h1 style={{ fontSize: '6rem', color: '#dc3545' }}>404</h1>
          <h2 className="mb-4">Halaman Tidak Ditemukan</h2>
          <p className="mb-4 text-muted">
            Maaf, halaman yang Anda cari tidak dapat ditemukan. 
            Halaman mungkin telah dipindahkan atau dihapus.
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <Button 
              variant="primary" 
              onClick={() => navigate(-1)}
            >
              Kembali
            </Button>
            <Button 
              variant="outline-primary" 
              onClick={() => navigate('/')}
            >
              Ke Beranda
            </Button>
          </div>
        </Col>
      </Row>

      {/* Ilustrasi error 404 dengan CSS */}
      <div className="text-center mt-5">
        <div style={{
          fontSize: '120px',
          fontWeight: 'bold',
          position: 'relative',
          display: 'inline-block',
          padding: '20px',
        }}>
          <span style={{
            color: '#f8f9fa',
            textShadow: '2px 2px 0 #dc3545, -2px -2px 0 #dc3545, 2px -2px 0 #dc3545, -2px 2px 0 #dc3545'
          }}>
            404
          </span>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '24px',
            color: '#6c757d'
          }}>
            Page Not Found
          </div>
        </div>
      </div>
    </Container>
  );
}

export default NotFound;