import React, { useState, useEffect, useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { ProductsContext } from "../context/ProductContext";
import { useNavigate, useLocation } from "react-router-dom";
import Products from "../components/Products";
import "../styles/ProductsPage.css";

const ProductsPage = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const { products: allProducts, categories: allCategories } = useContext(ProductsContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  // pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9;

  // ✅ قراءة الفلتر من URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category") || "all";
    setFilter(category);
  }, [location.search]);

  // ✅ تصفية المنتجات حسب الفئة
  useEffect(() => {
    if (!allProducts || allProducts.length === 0) return;

    const filtered =
      filter === "all"
        ? allProducts
        : allProducts.filter((p) => p.category_id === parseInt(filter));

    setTotalPages(Math.ceil(filtered.length / limit));
    setProducts(filtered.slice(0, limit));
    setPage(1);
  }, [filter, allProducts]);

  // ✅ زر "المزيد"
  const handleLoadMore = () => {
    const filtered =
      filter === "all"
        ? allProducts
        : allProducts.filter((p) => p.category_id === parseInt(filter));

    const nextPage = page + 1;
    const newProducts = filtered.slice(0, nextPage * limit);
    setProducts(newProducts);
    setPage(nextPage);
  };

  // ✅ تغيير الفئة
  const handleFilterChange = (value) => {
    setFilter(value);
    if (value === "all") navigate("/products");
    else navigate(`/products?category=${value}`);
  };

  // ✅ إضافة المنتج للسلة (محاكاة)
  const handleAddToCart = (productId) => {
    const product = allProducts.find((p) => p.id === productId);
    alert(
      language === "ar"
        ? `تمت إضافة ${product.name} إلى السلة ✅`
        : `${product.name} added to cart ✅`
    );
  };

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        {/* الفلتر */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>{language === "ar" ? "المنتجات" : "Products"}</h2>
          <select
            className="form-select"
            style={{ width: "200px" }}
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="all">{language === "ar" ? "الكل" : "All"}</option>
            {allCategories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* المنتجات */}
        <Products products={products} onAddToCart={handleAddToCart} />

        {/* زرار "More" */}
        {page < totalPages && (
          <div className="text-center mt-4">
            <button className="btn btn-danger px-4" onClick={handleLoadMore}>
              {language === "ar" ? "المزيد" : "More"}
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductsPage;
