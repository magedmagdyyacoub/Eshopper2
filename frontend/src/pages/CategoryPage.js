import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Products from "../components/Products";
import Filter from "../components/Filter"; // ✅ استدعاء الفلتر
import { ThemeContext } from "../context/ThemeContext";
import { Pagination } from "react-bootstrap";

const CategoryPage = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]); // للفلترة
  const [categoryName, setCategoryName] = useState("");
  const { darkMode, language } = useContext(ThemeContext);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const productsPerPage = 9;

  // 🟢 جلب المنتجات الخاصة بالفئة من السيرفر مع pagination
  const fetchProducts = (page = 1) => {
    fetch(
      `http://localhost:5000/api/products/category/${id}?page=${page}&limit=${productsPerPage}`
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setFilteredProducts(data.products || []); // البداية بدون فلترة
        setTotalPages(data.totalPages || 1);
        setCurrentPage(data.currentPage || 1);
      })
      .catch((err) => console.error("Error fetching products:", err));
  };

  // 🟢 جلب اسم الفئة
  const fetchCategoryName = () => {
    fetch(`http://localhost:5000/api/categories/${id}`)
      .then((res) => res.json())
      .then((data) => setCategoryName(data.name))
      .catch((err) => console.error("Error fetching category name:", err));
  };

  useEffect(() => {
    fetchProducts(1);
    fetchCategoryName();
  }, [id]);

  // ✅ دالة تطبيق خصم أو فلترة
  const applyDiscount = (value) => {
    setFilteredProducts(
      products.map((p) => ({
        ...p,
        price: (p.price - p.price * value).toFixed(2),
      }))
    );
  };

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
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
          <h5>{language === "ar" ? "فلاتر الفئة" : "Category Filters"}</h5>
          <Filter applyDiscount={applyDiscount} />
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h2 className="mb-4">
            {language === "ar" ? "منتجات الفئة:" : "Category Products:"}{" "}
            {categoryName}
          </h2>

          {filteredProducts.length > 0 ? (
            <Products
              products={filteredProducts.map((p) => ({
                ...p,
                image: `/uploads/products/${p.image_url}`,
              }))}
            />
          ) : (
            <p>{language === "ar" ? "لا توجد منتجات." : "No products found."}</p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination className="justify-content-center mt-4">
              {[...Array(totalPages)].map((_, i) => (
                <Pagination.Item
                  key={i + 1}
                  active={i + 1 === currentPage}
                  onClick={() => fetchProducts(i + 1)}
                >
                  {i + 1}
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

export default CategoryPage;
