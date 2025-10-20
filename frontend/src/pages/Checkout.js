import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import "../styles/ProductsPage.css";

const Checkout = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [cartItems, setCartItems] = useState([]);
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const user_id = localStorage.getItem("user_id");
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user_id}`);
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    const orderData = {
      userId: user_id,
      fullName,
      address,
      phone,
      paymentMethod,
      total: getSubtotal(),
    };

    try {
      if (paymentMethod === "cash") {
        await axios.post("http://localhost:5000/api/orders", orderData);
        alert(language === "ar" ? "✅ تم الطلب بنجاح!" : "✅ Order placed successfully!");
        navigate("/success");
      } else if (paymentMethod === "credit") {
        const res = await axios.post("http://localhost:5000/api/orders/stripe/create-payment", orderData);

        if (res.data.url) {
          window.location.href = res.data.url; // 🔁 تحويل لصفحة Stripe Checkout
        } else {
          alert("❌ Stripe payment failed to initialize");
        }
      } else {
        alert("⚠️ Payment method not supported yet.");
      }
    } catch (err) {
      console.error("Checkout error:", err.response?.data || err.message);
      alert(language === "ar" ? "❌ فشل في إتمام الطلب" : "❌ Failed to place order");
    }
  };

  useEffect(() => {
    if (user_id) fetchCart();
  }, []);

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        <h2>{language === "ar" ? "إتمام الشراء" : "Checkout"}</h2>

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
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.product_id}>
                    <td>{item.name}</td>
                    <td>${item.price}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <form onSubmit={handleCheckout}>
              <div className="form-group mb-3">
                <label>{language === "ar" ? "الاسم الكامل" : "Full Name"}</label>
                <input
                  type="text"
                  className="form-control"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>{language === "ar" ? "العنوان" : "Address"}</label>
                <textarea
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="form-group mb-3">
                <label>{language === "ar" ? "رقم الهاتف" : "Phone"}</label>
                <input
                  type="text"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>{language === "ar" ? "طريقة الدفع" : "Payment Method"}</label>
                <select
                  className="form-control"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="cash">
                    {language === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery"}
                  </option>
                  <option value="credit">
                    {language === "ar" ? "بطاقة ائتمان (Stripe)" : "Credit Card (Stripe)"}
                  </option>
                </select>
              </div>

              <h4>
                {language === "ar" ? "الإجمالي: $" : "Total: $"}
                {getSubtotal()}
              </h4>

              <button type="submit" className="btn btn-primary mt-3">
                {language === "ar" ? "إتمام الطلب" : "Place Order"}
              </button>
            </form>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
