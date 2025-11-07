import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Products from "../components/Products";
import Filter from "../components/Filter";
import { ThemeContext } from "../context/ThemeContext";
import { ProductsContext } from "../context/ProductContext";
import { Pagination } from "react-bootstrap";

const CategoryPage = () => {
  const { id } = useParams();
  const { darkMode, language } = useContext(ThemeContext);
  const { products } = useContext(ProductsContext);

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  const categories = {
    1: language === "ar" ? "ملابس" : "Clothing",
    2: language === "ar" ? "إكسسوارات" : "Accessories",
  };

  useEffect(() => {
    const catProducts = products.filter((p) => p.category_id === Number(id));
    setFilteredProducts(catProducts);
    setCategoryName(categories[id] || "");
  }, [id, language, products]);

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}>
      <Header />
      <div className="d-flex flex-grow-1">
        <nav className={`p-3 d-flex flex-column ${darkMode ? "sidebar-dark" : "bg-light"}`} style={{ width: "250px" }}>
          <h5>{language === "ar" ? "فلاتر الفئة" : "Category Filters"}</h5>
          <Filter />
        </nav>

        <main className="flex-grow-1 p-4">
          <h2 className="mb-4">
            {language === "ar" ? "منتجات الفئة:" : "Category Products:"} {categoryName}
          </h2>

          {filteredProducts.length > 0 ? (
            <Products products={filteredProducts} />
          ) : (
            <p>{language === "ar" ? "لا توجد منتجات." : "No products found."}</p>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPage;
