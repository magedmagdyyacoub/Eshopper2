import React, { useEffect, useState, useContext } from "react";
import { Table, Button, Modal, Form, Nav } from "react-bootstrap";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from '../context/ThemeContext';
import '../styles/Dashboard.css'; // إضافة CSS للـ dark sidebar

const ManageUsers = () => {
  const { darkMode } = useContext(ThemeContext);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/roles");
      setRoles(res.data.map(r => r.role_name));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    try {
      await axios.delete(`http://localhost:5000/api/user/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/api/user/${selectedUser.id}`, {
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role
      });
      setUsers(users.map(u => u.id === selectedUser.id ? res.data : u));
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
      <Header />
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav className={`p-3 d-flex flex-column ${darkMode ? 'sidebar-dark' : 'bg-light'}`} style={{ width: "250px" }}>
          <h5>Dashboard Menu</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link href="/super-admin/dashboard" className={darkMode ? 'text-light' : ''}>Home</Nav.Link>
            <Nav.Link href="/super-admin/users" className={darkMode ? 'text-light' : ''}>Manage Users</Nav.Link>
            <Nav.Link href="/super-admin/products" className={darkMode ? 'text-light' : ''}>Manage Products</Nav.Link>
            <Nav.Link href="/super-admin/settings" className={darkMode ? 'text-light' : ''}>Settings</Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>Manage Users</h1>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <Button variant="warning" size="sm" onClick={() => handleEdit(user)}>Edit</Button>{" "}
                    <Button variant="danger" size="sm" onClick={() => handleDelete(user.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </main>
      </div>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedUser.name}
                  onChange={(e) => setSelectedUser({...selectedUser, name: e.target.value})}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                >
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </Form.Select>
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </div>
  );
};

export default ManageUsers;
