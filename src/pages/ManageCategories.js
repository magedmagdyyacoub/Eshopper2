import React, { useContext, useState } from "react";
import { Nav, Table, Button, Form, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { CategoryContext } from "../context/CategoryContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const ManageCategories = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const { categories, addCategory, deleteCategory, updateCategory } =
    useContext(CategoryContext);

  const [newCategory, setNewCategory] = useState("");
  const [newImage, setNewImage] = useState(null);

  const [editingCategory, setEditingCategory] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);

  // ✅ Pagination
  const [page, setPage] = useState(1);
  const recordsPerPage = 5;
  const totalPages = Math.ceil(categories.length / recordsPerPage);
  const startIdx = (page - 1) * recordsPerPage;
  const currentRecords = categories.slice(startIdx, startIdx + recordsPerPage);

  // ✅ Add Category
  const handleAdd = () => {
    if (!newCategory.trim()) return;
    addCategory(newCategory, newImage);
    setNewCategory("");
    setNewImage(null);
  };

  // ✅ Save Edit
  const handleSaveEdit = (id) => {
    updateCategory(id, editName, editImage);
    setEditingCategory(null);
    setEditName("");
    setEditImage(null);
  };

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : ""
      }`}
    >
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
          style={{ width: "250px" }}
        >
          <h5>{language === "ar" ? "قائمة لوحة التحكم" : "Dashboard Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link
              as={Link}
              to="/admin/dashboard"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/admin/categories"
              className={darkMode ? "text-light active" : "active"}
            >
              {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/admin/products"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "إدارة المنتجات" : "Manage Products"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h2 className="mt-4">
            {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
          </h2>

          {/* Add Category */}
          <div className="d-flex mb-3 mt-3 flex-wrap gap-2">
            <Form.Control
              type="text"
              value={newCategory}
              placeholder={
                language === "ar" ? "أدخل اسم الفئة" : "Enter category name"
              }
              onChange={(e) => setNewCategory(e.target.value)}
              style={{ width: "220px" }}
            />
            <Form.Control
              type="file"
              onChange={(e) => setNewImage(e.target.files[0])}
              style={{ width: "220px" }}
            />
            <Button onClick={handleAdd}>
              {language === "ar" ? "إضافة" : "Add"}
            </Button>
          </div>

          {/* Table */}
          <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
            <thead>
              <tr>
                <th>ID</th>
                <th>{language === "ar" ? "الاسم" : "Name"}</th>
                <th>{language === "ar" ? "الصورة" : "Image"}</th>
                <th>{language === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.map((cat) => (
                <tr key={cat.id}>
                  <td>{cat.id}</td>
                  <td>
                    {editingCategory === cat.id ? (
                      <Form.Control
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    ) : (
                      cat.name
                    )}
                  </td>
                  <td>
                    {editingCategory === cat.id ? (
                      <Form.Control
                        type="file"
                        onChange={(e) => setEditImage(e.target.files[0])}
                      />
                    ) : (
                      cat.image_url && (
                        <img
                          src={cat.image_url}
                          alt={cat.name}
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                          }}
                        />
                      )
                    )}
                  </td>
                  <td>
                    {editingCategory === cat.id ? (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          className="me-2"
                          onClick={() => handleSaveEdit(cat.id)}
                        >
                          {language === "ar" ? "حفظ" : "Save"}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setEditingCategory(null)}
                        >
                          {language === "ar" ? "إلغاء" : "Cancel"}
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="warning"
                          size="sm"
                          className="me-2"
                          onClick={() => {
                            setEditingCategory(cat.id);
                            setEditName(cat.name);
                          }}
                        >
                          {language === "ar" ? "تعديل" : "Edit"}
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteCategory(cat.id)}
                        >
                          {language === "ar" ? "حذف" : "Delete"}
                        </Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination>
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

      <Footer />
    </div>
  );
};

export default ManageCategories;
