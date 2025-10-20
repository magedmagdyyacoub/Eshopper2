import React, { useContext, useState, useEffect } from "react";
import { Nav, Table, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const ManageCategories = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [userName, setUserName] = useState("");

  // for editing
  const [editingCategory, setEditingCategory] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5);

  // fetch categories
  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    const name = localStorage.getItem("userName");
    setUserName(name || "");
    fetchCategories();
  }, []);

  // add category
  const addCategory = async () => {
    if (!newCategory) return;

    const formData = new FormData();
    formData.append("name", newCategory);
    if (newImage) formData.append("image", newImage);

    try {
      const res = await fetch("http://localhost:5000/api/categories", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setNewCategory("");
        setNewImage(null);
        fetchCategories();
      } else {
        console.error("Failed to add category");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // delete category
  const deleteCategory = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/categories/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setCategories(categories.filter((cat) => cat.id !== id));
      } else {
        console.error("Failed to delete category");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // start edit
  const startEdit = (cat) => {
    setEditingCategory(cat.id);
    setEditName(cat.name);
    setEditImage(null);
  };

  // save edit
  const saveEdit = async (id) => {
    const formData = new FormData();
    formData.append("name", editName);
    if (editImage) formData.append("image", editImage);

    try {
      const res = await fetch(`http://localhost:5000/api/categories/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        setEditingCategory(null);
        setEditName("");
        setEditImage(null);
        fetchCategories();
      } else {
        console.error("Failed to update category");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // pagination calculations
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = categories.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(categories.length / recordsPerPage);

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : ""
      }`}
    >
      <Header />

      {/* Flex row: Sidebar + Main */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
          style={{ width: "250px" }}
        >
          <h5>
            {language === "ar" ? "قائمة لوحة التحكم" : "Dashboard Menu"}
          </h5>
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
            <Nav.Link
              as={Link}
              to="/admin/settings"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>
            {language === "ar" ? "مرحباً بك" : "Welcome"}, {userName} 🛠️
          </h1>
          <h2 className="mt-4">
            {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
          </h2>

          {/* Add Category */}
          <div className="d-flex mb-3 mt-3">
            <Form.Control
              type="text"
              value={newCategory}
              placeholder={
                language === "ar" ? "أدخل اسم الفئة" : "Enter category name"
              }
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <Form.Control
              type="file"
              className="ms-2"
              onChange={(e) => setNewImage(e.target.files[0])}
            />
            <Button className="ms-2" onClick={addCategory}>
              {language === "ar" ? "إضافة" : "Add"}
            </Button>
          </div>

          {/* Categories Table */}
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
                          src={`http://localhost:5000${cat.image_url}`}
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
                          onClick={() => saveEdit(cat.id)}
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
                          onClick={() => startEdit(cat)}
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

          {/* Pagination Controls */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              <Form.Select
                value={recordsPerPage}
                onChange={(e) => {
                  setRecordsPerPage(Number(e.target.value));
                  setCurrentPage(1); // reset to first page
                }}
              >
                <option value={5}>5 {language === "ar" ? "سجلات" : "records"}</option>
                <option value={10}>10 {language === "ar" ? "سجلات" : "records"}</option>
                <option value={20}>20 {language === "ar" ? "سجلات" : "records"}</option>
              </Form.Select>
            </div>
            <div>
              <Button
                variant="secondary"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="me-2"
              >
                {language === "ar" ? "السابق" : "Previous"}
              </Button>
              <span>
                {language === "ar" ? "الصفحة" : "Page"} {currentPage}{" "}
                {language === "ar" ? "من" : "of"} {totalPages}
              </span>
              <Button
                variant="secondary"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="ms-2"
              >
                {language === "ar" ? "التالي" : "Next"}
              </Button>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ManageCategories;
