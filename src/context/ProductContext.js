import React, { createContext, useState, useEffect } from "react";

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    const categories = [
      { id: 1, name: "Electronics" },
      { id: 2, name: "Clothing" },
      { id: 3, name: "Sports" },
    ];

    const names = [
      "T-Shirt",
      "Shoes",
      "Cap",
      "Watch",
      "Bag",
      "Jacket",
      "Glasses",
      "Jeans",
      "Sweater",
      "Ring",
      "Ball",
      "Smartphone",
      "Headphones",
      "Laptop",
    ];

    const images = [
      "/images/sample1.jpg",
      "/images/sample2.jpg",
      "/images/sample3.jpg",
      "/images/sample4.jpg",
      "/images/sample5.jpg",
      "/images/sample6.jpg",
    ];

    // ✅ إنشاء 3 منتجات على الأقل لكل فئة
    let generated = [];
    categories.forEach((cat) => {
      for (let i = 0; i < 3; i++) {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomImage = images[Math.floor(Math.random() * images.length)];
        const randomPrice = (Math.random() * 800 + 100).toFixed(2);

        generated.push({
          id: generated.length + 1,
          name: randomName,
          price: randomPrice,
          image: randomImage,
          category_id: cat.id,
          category_name: cat.name,
        });
      }
    });

    // لو عايز تضيف منتجات إضافية عشوائية بعد الـ 3 الأساسية
    const extraProducts = Array.from({ length: 5 }, (_, i) => {
      const randomCat = categories[Math.floor(Math.random() * categories.length)];
      return {
        id: generated.length + i + 1,
        name: names[Math.floor(Math.random() * names.length)],
        price: (Math.random() * 800 + 100).toFixed(2),
        image: images[Math.floor(Math.random() * images.length)],
        category_id: randomCat.id,
        category_name: randomCat.name,
      };
    });

    const allProducts = [...generated, ...extraProducts];
    setProducts(allProducts);
    setLatestProducts(allProducts.slice(-3)); // آخر 3 منتجات
  }, []);

  return (
    <ProductsContext.Provider value={{ products, setProducts, latestProducts }}>
      {children}
    </ProductsContext.Provider>
  );
};
