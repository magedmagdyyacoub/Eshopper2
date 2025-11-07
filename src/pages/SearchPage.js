// pages/SearchPage.js
import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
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

  const query = new URLSearchParams(useLocation().search).get("query") || "";

  useEffect(() => {
    if (query) fetchSearchResults();
  }, [query]);

  // بيانات افتراضية بدل الباك إند
  const fetchSearchResults = () => {
    setLoading(true);

    const fakeCategories = [
      { id: 1, name: "Electronics", image_url: "/placeholder.png" },
      { id: 2, name: "Clothing", image_url: "/placeholder.png" },
      { id: 3, name: "Books", image_url: "/placeholder.png" },
      { id: 4, name: "Toys", image_url: "/placeholder.png" },
    ];

    const fakeProducts = [
      { id: 1, name: "Laptop", price: 999, image_url: "/placeholder.png" },
      { id: 2, name: "T-Shirt", price: 25, image_url: "/placeholder.png" },
      { id: 3, name: "Book", price: 15, image_url: "/placeholder.png" },
      { id: 4, name: "Action Figure", price: 35, image_url: "/placeholder.png" },
    ];

    setCategories(fakeCategories);
    setProducts(fakeProducts);
    setFilteredProducts(fakeProducts);
    setLoading(false);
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

  const getProductImage = (url) => url || "/placeholder.png";
  const getCategoryImage = (url) => url || "/placeholder.png";

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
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
