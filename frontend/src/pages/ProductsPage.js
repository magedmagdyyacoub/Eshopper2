import React, { useState, useEffect, useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate, useLocation } from "react-router-dom";
import Products from "../components/Products";
import "../styles/ProductsPage.css";

const ProductsPage = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState("all");

  // pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9;

  // ✅ جلب المنتجات مع pagination
  const fetchProducts = async (pageNum = 1, reset = false) => {
    try {
      const url =
        filter === "all"
          ? `http://localhost:5000/api/products?page=${pageNum}&limit=${limit}`
          : `http://localhost:5000/api/products/category/${filter}?page=${pageNum}&limit=${limit}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.products) {
        setProducts((prev) =>
          reset ? data.products : [...prev, ...data.products]
        );
        setTotalPages(data.totalPages || 1);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    }
  };

  // ✅ جلب الكاتيجوريز
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  // ✅ اقرأ الفلتر من الـ URL أول ما الصفحة تفتح
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category") || "all";
    setFilter(category);
  }, [location.search]);

  // ✅ أول مرة أو تغيير الفلتر
  useEffect(() => {
    setPage(1);
    fetchProducts(1, true); // reset products list
  }, [filter]);

  const handleFilterChange = (value) => {
    setFilter(value);
    if (value === "all") {
      navigate("/products"); // بدون فلتر
    } else {
      navigate(`/products?category=${value}`);
    }
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage);
    }
  };
const handleAddToCart = async (productId) => {
  const userId = localStorage.getItem("user_id"); // جاي من الـ login
  if (!userId) {
    alert("Please login first!");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        product_id: productId,
        quantity: 1,
      }),
    });

    const data = await res.json();
    console.log("Added to cart:", data);
    alert("Product added to cart!");
  } catch (err) {
    console.error("Error:", err);
  }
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
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* المنتجات */}
        <Products products={products} />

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
