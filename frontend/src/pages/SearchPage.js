import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Filter from "../components/Filter"; 
import { ThemeContext } from "../context/ThemeContext";

const SearchPage = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [discount, setDiscount] = useState(0);

  const query = new URLSearchParams(useLocation().search).get("query");

  useEffect(() => {
    if (query) fetchSearchResults();
  }, [query]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/search?query=${query}`);
      setProducts(res.data.products || []);
      setFilteredProducts(res.data.products || []);
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error("Error fetching search results:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyDiscount = (value) => {
    setDiscount(value);
    setFilteredProducts(
      products.map((p) => ({
        ...p,
        price: (p.price - p.price * value).toFixed(2),
      }))
    );
  };

  // دوال لضبط مسار الصور مع تضمين السيرفر
const getProductImage = (url) => {
  if (!url) return "/placeholder.png";
  return `http://localhost:5000${url}`; // استخدم نفس الطريقة زي ProductDetail
};

const getCategoryImage = (url) => {
  if (!url) return "/placeholder.png";
  return `http://localhost:5000${url}`;
};


  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}>
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav className={`p-3 d-flex flex-column ${darkMode ? "sidebar-dark" : "bg-light"}`} style={{ width: "250px" }}>
          <h5>{language === "ar" ? "فلاتر البحث" : "Search Filters"}</h5>
          <Filter applyDiscount={applyDiscount} />
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h2>
            {language === "ar" ? "نتائج البحث عن:" : "Search results for:"}{" "}
            <span className="text-primary">"{query}"</span>
          </h2>

          {loading ? (
            <p>{language === "ar" ? "جاري التحميل..." : "Loading..."}</p>
          ) : (
            <>
              {/* Categories */}
              {categories.length > 0 && (
                <div className="my-4">
                  <h4>{language === "ar" ? "التصنيفات" : "Categories"}</h4>
                  <div className="row">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="col-md-3 mb-3"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/category/${cat.id}`)}
                      >
                        <div className="card h-100">
                          <img
                            src={getCategoryImage(cat.image_url)}
                            alt={cat.name}
                            className="card-img-top"
                            style={{ height: "150px", objectFit: "cover" }}
                          />
                          <div className="card-body">
                            <h5>{cat.name}</h5>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Products */}
              {filteredProducts.length > 0 ? (
                <div className="my-4 row">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="col-md-3 mb-3"
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      <div className="card h-100">
                        <img
                          src={getProductImage(product.image_url)}
                          alt={product.name}
                          className="card-img-top"
                          style={{ height: "150px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                          <h5>{product.name}</h5>
                          <p>{product.price} $</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{language === "ar" ? "لا توجد نتائج" : "No results found."}</p>
              )}
            </>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default SearchPage;
