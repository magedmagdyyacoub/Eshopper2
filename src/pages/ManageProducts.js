import React, { useContext, useState } from "react";
import { Nav, Table, Button, Form, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { ProductsContext } from "../context/ProductContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const ManageProducts = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const { products, setProducts } = useContext(ProductsContext); // ✅ من الـ Context

  const [categories] = useState([
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothing" },
    { id: 3, name: "Sports" },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category_id: "",
  });
  const [newImage, setNewImage] = useState(null);

  const [editingProduct, setEditingProduct] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    price: "",
    category_id: "",
  });
  const [editImage, setEditImage] = useState(null);

  const [page, setPage] = useState(1);
  const recordsPerPage = 5;

  // ✅ إضافة منتج
  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category_id) return;

    const newId = products.length + 1;
    const categoryName =
      categories.find((c) => c.id === parseInt(newProduct.category_id))?.name ||
      "";

    const newProd = {
      id: newId,
      name: newProduct.name,
      price: newProduct.price,
      category_id: newProduct.category_id,
      category_name: categoryName,
      image: newImage ? URL.createObjectURL(newImage) : "/images/sample1.jpg",
    };

    setProducts([...products, newProd]);
    setNewProduct({ name: "", price: "", category_id: "" });
    setNewImage(null);
  };

  // ✅ حذف منتج
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // ✅ بدء التعديل
  const startEdit = (prod) => {
    setEditingProduct(prod.id);
    setEditData({
      name: prod.name,
      price: prod.price,
      category_id: prod.category_id,
    });
    setEditImage(null);
  };

  // ✅ حفظ التعديلات
  const saveEdit = (id) => {
    const updated = products.map((p) =>
      p.id === id
        ? {
            ...p,
            name: editData.name,
            price: editData.price,
            category_id: editData.category_id,
            category_name:
              categories.find(
                (c) => c.id === parseInt(editData.category_id)
              )?.name || "",
            image: editImage ? URL.createObjectURL(editImage) : p.image,
          }
        : p
    );
    setProducts(updated);
    setEditingProduct(null);
    setEditData({ name: "", price: "", category_id: "" });
    setEditImage(null);
  };

  // ✅ Pagination
  const totalPages = Math.ceil(products.length / recordsPerPage);
  const startIdx = (page - 1) * recordsPerPage;
  const currentRecords = products.slice(startIdx, startIdx + recordsPerPage);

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
            <Nav.Link as={Link} to="/admin/dashboard" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/categories" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/products" className={darkMode ? "text-light active" : "active"}>
              {language === "ar" ? "إدارة المنتجات" : "Manage Products"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h2 className="mt-4">
            {language === "ar" ? "إدارة المنتجات" : "Manage Products"}
          </h2>

          {/* Add Product */}
          <div className="d-flex mb-3 mt-3 flex-wrap gap-2">
            <Form.Control
              type="text"
              value={newProduct.name}
              placeholder={language === "ar" ? "اسم المنتج" : "Product Name"}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              style={{ width: "200px" }}
            />
            <Form.Control
              type="number"
              value={newProduct.price}
              placeholder={language === "ar" ? "السعر" : "Price"}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              style={{ width: "120px" }}
            />
            <Form.Select
              value={newProduct.category_id}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category_id: e.target.value })
              }
              style={{ width: "180px" }}
            >
              <option value="">
                {language === "ar" ? "اختر الفئة" : "Select Category"}
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
            <Form.Control
              type="file"
              onChange={(e) => setNewImage(e.target.files[0])}
              style={{ width: "220px" }}
            />
            <Button onClick={addProduct}>
              {language === "ar" ? "إضافة" : "Add"}
            </Button>
          </div>

          {/* Table */}
          <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
            <thead>
              <tr>
                <th>ID</th>
                <th>{language === "ar" ? "الاسم" : "Name"}</th>
                <th>{language === "ar" ? "السعر" : "Price"}</th>
                <th>{language === "ar" ? "الفئة" : "Category"}</th>
                <th>{language === "ar" ? "الصورة" : "Image"}</th>
                <th>{language === "ar" ? "الإجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.id}</td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Control
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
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
                        onChange={(e) =>
                          setEditData({ ...editData, price: e.target.value })
                        }
                      />
                    ) : (
                      `$${prod.price}`
                    )}
                  </td>
                  <td>
                    {editingProduct === prod.id ? (
                      <Form.Select
                        value={editData.category_id}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            category_id: e.target.value,
                          })
                        }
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
                      <Form.Control
                        type="file"
                        onChange={(e) => setEditImage(e.target.files[0])}
                      />
                    ) : (
                      prod.image && (
                        <img
                          src={prod.image}
                          alt={prod.name}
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

export default ManageProducts;
