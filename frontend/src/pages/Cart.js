import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom"; // ✅ استيراد useNavigate
import "../styles/ProductsPage.css";

const Cart = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [cartItems, setCartItems] = useState([]);
  const user_id = localStorage.getItem("user_id");
  const navigate = useNavigate(); // ✅ تهيئة useNavigate

  // 📌 جلب السلة
  const fetchCart = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user_id}`);
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  // 📌 زيادة الكمية
  const increaseQuantity = async (product_id) => {
    try {
      await axios.put("http://localhost:5000/api/cart/increase", {
        user_id,
        product_id,
      });
      fetchCart();
    } catch (err) {
      console.error("Error increasing quantity:", err);
    }
  };

  // 📌 تقليل الكمية
  const decreaseQuantity = async (product_id) => {
    try {
      await axios.put("http://localhost:5000/api/cart/decrease", {
        user_id,
        product_id,
      });
      fetchCart();
    } catch (err) {
      console.error("Error decreasing quantity:", err);
    }
  };

  // 📌 حذف منتج
  const removeFromCart = async (product_id) => {
    try {
      await axios.delete("http://localhost:5000/api/cart/remove", {
        data: { user_id, product_id },
      });
      fetchCart();
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  // 📌 Subtotal
  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  useEffect(() => {
    if (user_id) fetchCart();
  }, []);

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        <h2>{language === "ar" ? "سلة المشتريات" : "Shopping Cart"}</h2>

        {cartItems.length === 0 ? (
          <p>{language === "ar" ? "سلتك فارغة." : "Your cart is empty."}</p>
        ) : (
          <>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>{language === "ar" ? "المنتج" : "Product"}</th>
                  <th>{language === "ar" ? "السعر" : "Price"}</th>
                  <th>{language === "ar" ? "الكمية" : "Quantity"}</th>
                  <th>{language === "ar" ? "الإجمالي" : "Total"}</th>
                  <th>{language === "ar" ? "إجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.product_id}>
                    <td>{item.name}</td>
                    <td>${item.price}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price * item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => increaseQuantity(item.product_id)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => decreaseQuantity(item.product_id)}
                      >
                        -
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeFromCart(item.product_id)}
                      >
                        {language === "ar" ? "حذف" : "Remove"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <h4>
                {language === "ar" ? "الإجمالي الفرعي: " : "Subtotal: $"}
                {getSubtotal()}
              </h4>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/checkout")} // ✅ التوجيه لصفحة الدفع
              >
                {language === "ar" ? "إتمام الشراء" : "Proceed to Checkout"}
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
