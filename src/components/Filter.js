import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { CategoryContext } from "../context/CategoryContext";
import { useNavigate } from "react-router-dom";
import "../styles/Filter.css";

const Filter = () => {
  const { language, darkMode } = useContext(ThemeContext);
  const { categories } = useContext(CategoryContext);
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId) => {
    if (categoryId === "all") {
      navigate("/");
    } else {
      navigate(`/category/${categoryId}`);
    }
  };

  return (
    <div className={darkMode ? "filter dark" : "filter light"}>
      <h2>{language === "ar" ? "الفلاتر" : "Filters"}</h2>
      <div className="filter-buttons">
        <button onClick={() => handleCategoryClick("all")}>
          {language === "ar" ? "الكل" : "All"}
        </button>
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => handleCategoryClick(cat.id)}>
            {language === "ar" ? cat.name_ar || cat.name : cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
