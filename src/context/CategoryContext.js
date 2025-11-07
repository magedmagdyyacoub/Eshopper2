// src/context/CategoryContext.js
import React, { createContext, useState, useEffect } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  // ✅ تحميل بيانات افتراضية عند أول تشغيل
  useEffect(() => {
    const stored = localStorage.getItem("categories");
    if (stored) {
      setCategories(JSON.parse(stored));
    } else {
      const defaultCategories = [
        { id: 1, name: "Electronics", image_url: "/images/electronics.jpg" },
        { id: 2, name: "Fashion", image_url: "/images/fashion.jpg" },
        { id: 3, name: "Home Appliances", image_url: "/images/home.jpg" },
        { id: 4, name: "Sports", image_url: "/images/sports.jpg" },
        { id: 5, name: "Books", image_url: "/images/books.jpg" },
        { id: 6, name: "Toys", image_url: "/images/toys.jpg" },
        { id: 7, name: "Beauty", image_url: "/images/beauty.jpg" },
        { id: 8, name: "Automotive", image_url: "/images/automotive.jpg" },
        { id: 9, name: "Groceries", image_url: "/images/groceries.jpg" },
        { id: 10, name: "Health", image_url: "/images/health.jpg" },
        { id: 11, name: "Garden", image_url: "/images/garden.jpg" },
        { id: 12, name: "Music", image_url: "/images/music.jpg" },
        
      ];
      setCategories(defaultCategories);
      localStorage.setItem("categories", JSON.stringify(defaultCategories));
    }
  }, []);

  // 🧠 دالة لتحديث الـ localStorage بعد أي تعديل
  const syncToStorage = (updated) => {
    setCategories(updated);
    localStorage.setItem("categories", JSON.stringify(updated));
  };

  // 🛠️ CRUD Functions
  const addCategory = (name, imageFile) => {
    const newCat = {
      id: Date.now(),
      name,
      image_url: imageFile ? URL.createObjectURL(imageFile) : null,
    };
    const updated = [...categories, newCat];
    syncToStorage(updated);
  };

  const deleteCategory = (id) => {
    const updated = categories.filter((cat) => cat.id !== id);
    syncToStorage(updated);
  };

  const updateCategory = (id, newName, newImage) => {
    const updated = categories.map((cat) =>
      cat.id === id
        ? {
            ...cat,
            name: newName,
            image_url: newImage ? URL.createObjectURL(newImage) : cat.image_url,
          }
        : cat
    );
    syncToStorage(updated);
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        addCategory,
        deleteCategory,
        updateCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};
