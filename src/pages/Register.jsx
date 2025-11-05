import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container } from 'react-bootstrap';

function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form:', form);
    try {
      const response = await api.post('/auth/register', form);
      console.log('Register response:', response.data);
      alert('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      // Tampilkan pesan error dari server jika tersedia dan catat di console
      console.error('Register error:', err);
      const serverMsg = err?.response?.data?.message || err?.response?.data || err.message;
      alert(`Registrasi gagal: ${serverMsg || 'Terjadi kesalahan'}`);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: '400px' }} className="p-4">
        <h4 className="text-center mb-3">Register</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
          </Form.Group>
          <Button type="submit" className="w-100">Register</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default Register;
