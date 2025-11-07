import React, { useEffect, useState, useContext } from "react";
import { Table, Button, Modal, Form, Nav, Pagination } from "react-bootstrap";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/Dashboard.css";

const ManageUsers = () => {
  const { darkMode } = useContext(ThemeContext);
  const [users, setUsers] = useState([]);
  const [roles] = useState(["Admin", "Customer Service", "User"]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [page, setPage] = useState(1);
  const recordsPerPage = 5;

  // ✅ بيانات تجريبية
  useEffect(() => {
    const dummyUsers = [
      { id: 1, name: "Maged Yacoub", email: "maged@example.com", role: "Admin" },
      { id: 2, name: "Omar Ali", email: "omar@example.com", role: "Customer Service" },
      { id: 3, name: "Sara Ahmed", email: "sara@example.com", role: "User" },
      { id: 4, name: "Ali Hassan", email: "ali@example.com", role: "User" },
      { id: 5, name: "Nora Said", email: "nora@example.com", role: "Customer Service" },
      { id: 6, name: "Hana Khaled", email: "hana@example.com", role: "User" },
      { id: 7, name: "Khaled Adel", email: "khaled@example.com", role: "Admin" },
      { id: 8, name: "Rania Mostafa", email: "rania@example.com", role: "User" },
      { id: 9, name: "Mohamed Tarek", email: "mohamed@example.com", role: "User" },
      { id: 10, name: "Laila Fathi", email: "laila@example.com", role: "Customer Service" },
      { id: 11, name: "Youssef Emad", email: "youssef@example.com", role: "User" },
      { id: 12, name: "Ahmed Mansour", email: "ahmed@example.com", role: "Admin" },
      { id: 13, name: "Fatma Reda", email: "fatma@example.com", role: "Customer Service" },
    ];
    setUsers(dummyUsers);
  }, []);

  // ✅ Pagination logic
  const totalPages = Math.ceil(users.length / recordsPerPage);
  const startIdx = (page - 1) * recordsPerPage;
  const currentRecords = users.slice(startIdx, startIdx + recordsPerPage);

  const handleDelete = (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleSave = () => {
    setUsers(users.map((u) => (u.id === selectedUser.id ? selectedUser : u)));
    setShowModal(false);
  };

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : ""}`}>
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${darkMode ? "sidebar-dark" : "bg-light"}`}
          style={{ width: "250px" }}
        >
          <h5>Dashboard Menu</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link href="/super-admin/dashboard" className={darkMode ? "text-light" : ""}>
              Home
            </Nav.Link>
            <Nav.Link href="/super-admin/users" className={darkMode ? "text-light active" : "active"}>
              Manage Users
            </Nav.Link>
          
            <Nav.Link href="/super-admin/settings" className={darkMode ? "text-light" : ""}>
              Settings
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>Manage Users</h1>

          <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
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
              {currentRecords.length > 0 ? (
                currentRecords.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(user.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* ✅ Pagination */}
          {totalPages > 1 && (
            <Pagination className="justify-content-center">
              {[...Array(totalPages)].map((_, idx) => (
                <Pagination.Item
                  key={idx + 1}
                  active={idx + 1 === page}
                  onClick={() => setPage(idx + 1)}
                >
                  {idx + 1}
                </Pagination.Item>
              ))}
            </Pagination>
          )}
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
                  onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </div>
  );
};

export default ManageUsers;
