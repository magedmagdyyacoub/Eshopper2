import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Filter.css';

const Filter = () => {
  const { language, darkMode } = useContext(ThemeContext);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err));
  }, []);

  const handleCategoryClick = (categoryId) => {
    if (categoryId === "all") {
      navigate("/"); 
    } else {
      navigate(`/category/${categoryId}`);
    }
  };

  return (
    <div className={darkMode ? "filter dark" : "filter light"}>
      <h2>{language === 'ar' ? 'الفلاتر' : 'Filters'}</h2>
      <div className="filter-buttons">
        <button onClick={() => handleCategoryClick("all")}>
          {language === 'ar' ? 'الكل' : 'All'}
        </button>
        {categories.map(cat => (
          <button key={cat.id} onClick={() => handleCategoryClick(cat.id)}>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
