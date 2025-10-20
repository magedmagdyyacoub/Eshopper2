import React, { useContext, useState, useEffect } from "react";
import { Nav, Table, Button, Form, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const ManageProducts = () => {
  const { darkMode, language } = useContext(ThemeContext);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category_id: "",
  });
  const [newImage, setNewImage] = useState(null);

  const [editingProduct, setEditingProduct] = useState(null);
  const [editData, setEditData] = useState({ name: "", price: "", category_id: "" });
  const [editImage, setEditImage] = useState(null);

  const [userName, setUserName] = useState("");

  // pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const name = localStorage.getItem("userName");
    setUserName(name || "");
    fetchCategories();
    fetchProducts(page);
  }, [page]);

  // 🔹 get categories
  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  // 🔹 get products with pagination
  const fetchProducts = async (pageNum) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products?page=${pageNum}&limit=5`);
      const data = await res.json();
      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // 🔹 add product
  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category_id) return;

    const formData = new FormData();
    formData.append("name", newProduct.name);
    formData.append("price", newProduct.price);
    formData.append("category_id", newProduct.category_id);
    if (newImage) formData.append("image", newImage);

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setNewProduct({ name: "", price: "", category_id: "" });
        setNewImage(null);
        fetchProducts(page);
      } else {
        console.error("Failed to add product");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 delete product
  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchProducts(page);
      } else {
        console.error("Failed to delete product");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 start edit
  const startEdit = (prod) => {
    setEditingProduct(prod.id);
    setEditData({ name: prod.name, price: prod.price, category_id: prod.category_id });
    setEditImage(null);
  };

  // 🔹 save edit
  const saveEdit = async (id) => {
    const formData = new FormData();
    formData.append("name", editData.name);
    formData.append("price", editData.price);
    formData.append("category_id", editData.category_id);
    if (editImage) formData.append("image", editImage);

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        setEditingProduct(null);
        setEditData({ name: "", price: "", category_id: "" });
        setEditImage(null);
        fetchProducts(page);
      } else {
        console.error("Failed to update product");
      }
    } catch (err) {
      console.error(err);
    }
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
          <h5>{language === "ar" ? "قائمة لوحة التحكم" : "Dashboard Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link as={Link} to="/admin/dashboard" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/categories" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/products" className={darkMode ? "text-light active" : "active"}>
              {language === "ar" ? "إدارة المنتجات" : "Manage Products"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/settings" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main */}
        <main className="flex-grow-1 p-4">
          <h1>{language === "ar" ? "مرحباً بك" : "Welcome"}, {userName} 🛠️</h1>
          <h2 className="mt-4">{language === "ar" ? "إدارة المنتجات" : "Manage Products"}</h2>

          {/* Add Product */}
          <div className="d-flex mb-3 mt-3">
            <Form.Control
              type="text"
              value={newProduct.name}
              placeholder={language === "ar" ? "اسم المنتج" : "Product Name"}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <Form.Control
              type="number"
              value={newProduct.price}
              placeholder={language === "ar" ? "السعر" : "Price"}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              className="ms-2"
            />
            <Form.Select
              className="ms-2"
              value={newProduct.category_id}
              onChange={(e) => setNewProduct({ ...newProduct, category_id: e.target.value })}
            >
              <option value="">{language === "ar" ? "اختر الفئة" : "Select Category"}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
            <Form.Control
              type="file"
              className="ms-2"
              onChange={(e) => setNewImage(e.target.files[0])}
            />
            <Button className="ms-2" onClick={addProduct}>
              {language === "ar" ? "إضافة" : "Add"}
            </Button>
          </div>

          {/* Products Table */}
          <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
            <thead>
              <tr>
                <th>ID</th>
                <th>{language === "ar" ? "الاسم" : "Name"}</th>
                <th>{language === "ar" ? "السعر" : "Price"}</th>
                <th>{language === "ar" ? "الفئة" : "Category"}</th>
                <th>{language === "ar" ? "الصورة" : "Image"}</th>
                <th>{language === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.id}</td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Control
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      />
                    ) : (
                      prod.name
                    )}
                  </td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Control
                        type="number"
                        value={editData.price}
                        onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                      />
                    ) : (
                      `$${prod.price}`
                    )}
                  </td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Select
                        value={editData.category_id}
                        onChange={(e) => setEditData({ ...editData, category_id: e.target.value })}
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </Form.Select>
                    ) : (
                      prod.category_name
                    )}
                  </td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Control type="file" onChange={(e) => setEditImage(e.target.files[0])} />
                    ) : (
                      prod.image_url && (
                        <img
                          src={`http://localhost:5000${prod.image_url}`}
                          alt={prod.name}
                          style={{ width: "60px", height: "60px", objectFit: "cover" }}
                        />
                      )
                    )}
                  </td>
                  <td>
                    {editingProduct === prod.id ? (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          className="me-2"
                          onClick={() => saveEdit(prod.id)}
                        >
                          {language === "ar" ? "حفظ" : "Save"}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setEditingProduct(null)}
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
                          onClick={() => startEdit(prod)}
                        >
                          {language === "ar" ? "تعديل" : "Edit"}
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteProduct(prod.id)}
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
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ManageProducts;
