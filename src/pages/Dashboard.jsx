import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Container } from 'react-bootstrap';
import api from '../api/api';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ 
    username: '', 
    email: '', 
    password: '',  // Tambahkan field password
    role: 'user'
  });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    try {
      console.log('Fetching data from:', '/users');
      const token = localStorage.getItem('token');
      console.log('Using token:', token ? 'Yes' : 'No');
      const res = await api.get('/users');
      console.log('Dashboard data:', res.data);
      
      // Handle berbagai format response yang mungkin
      let userData = [];
      if (Array.isArray(res.data)) {
        userData = res.data;
      } else if (typeof res.data === 'object') {
        // Jika response adalah object, coba ambil data dari property yang mungkin
        userData = res.data.users || res.data.data || res.data.items || [];
      }
      
      console.log('Processed user data:', userData);
      setItems(userData);
    } catch (err) {
      console.error('Error fetching dashboard data:', {
        status: err.response?.status,
        message: err.response?.data?.message || err.message,
        url: err.config?.url
      });
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
  };

  const handleSave = async () => {
    try {
      if (!form.username || !form.email) {
        alert('Username dan Email harus diisi');
        return;
      }

      // Jika menambah data baru, password harus diisi
      if (!editId && !form.password) {
        alert('Password harus diisi untuk user baru');
        return;
      }

      // Data yang akan dikirim
      const payload = {
        username: form.username,
        email: form.email,
        role: form.role || 'user'
      };

      // Tambahkan password hanya jika diisi
      if (form.password && form.password.trim() !== '') {
        payload.password = form.password;
      }

      console.log('Saving data:', {
        isEdit: !!editId,
        editId: editId,
        endpoint: editId ? `/users/${editId}` : '/users',
        method: editId ? 'PUT' : 'POST',
        payload
      });

      if (editId) {
        // Untuk update user
        await api.put(`/users/${editId}`, payload);
        alert('Data berhasil diperbarui!');
      } else {
        // Untuk tambah user baru
        await api.post('/users', payload);
        alert('Data berhasil ditambahkan!');
      }
      
      // Refresh data setelah sukses
      await fetchData();
      
      setForm({ username: '', email: '', password: '', role: 'user' });
      setEditId(null);
      setShow(false);
      fetchData();
    } catch (err) {
      console.error('Error saving data:', {
        status: err.response?.status,
        message: err.response?.data?.message || err.message
      });
      alert('Gagal menyimpan data: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      try {
        console.log('Attempting to delete user with ID:', id);
        const token = localStorage.getItem('token');
        console.log('Token available:', !!token);
        
        // Untuk delete user
        await api.delete('/users/me');
        alert('Data berhasil dihapus!');
        
        // Setelah hapus, redirect ke login
        localStorage.removeItem('token');
        window.location.href = '/login';
        fetchData();
      } catch (err) {
        console.error('Error deleting data:', {
          status: err.response?.status,
          message: err.response?.data?.message || err.message,
          url: err.config?.url,
          headers: err.config?.headers
        });
        alert('Gagal menghapus data: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleEdit = (item) => {
    setForm({ 
      username: item.username, 
      email: item.email, 
      role: item.role || 'user',
      avatar_url: item.avatar_url 
    });
    setEditId(item.id);
    setShow(true);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Dashboard</h3>
        <Button onClick={() => setShow(true)}>Tambah Data</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id}>
              <td>{i + 1}</td>
              <td>{item.username}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
              <td>
                <Button
                  size="sm"
                  variant="warning"
                  className="me-2"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? 'Edit User' : 'Tambah User'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Masukkan email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>{editId ? 'Password (kosongkan jika tidak diubah)' : 'Password'}</Form.Label>
              <Form.Control
                type="password"
                placeholder={editId ? 'Kosongkan jika tidak diubah' : 'Masukkan password'}
                value={form.password || ''}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required={!editId}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Batal
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Simpan
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Dashboard;
