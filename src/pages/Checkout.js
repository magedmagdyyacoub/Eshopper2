import React, { useEffect, useState, useContext } from "react";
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

  const navigate = useNavigate();

  // 🛒 بيانات افتراضية للسلة بدل الـ backend
  useEffect(() => {
    const dummyCart = [
      { product_id: 1, name: "T-Shirt", price: 20, quantity: 2 },
      { product_id: 2, name: "Sneakers", price: 50, quantity: 1 },
    ];
    setCartItems(dummyCart);
  }, []);

  // 🧮 حساب الإجمالي
  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  // ✅ تنفيذ الطلب (محاكاة فقط)
  const handleCheckout = (e) => {
    e.preventDefault();

    if (!fullName || !address || !phone) {
      alert(language === "ar" ? "من فضلك أكمل كل البيانات المطلوبة" : "Please fill all required fields");
      return;
    }

    const orderSummary = {
      fullName,
      address,
      phone,
      paymentMethod,
      total: getSubtotal(),
      items: cartItems,
    };

    console.log("Order Placed:", orderSummary);

    alert(language === "ar" ? "✅ تم الطلب بنجاح (محاكاة)" : "✅ Order placed successfully (mock)");

    // محاكاة التوجيه لصفحة النجاح
    navigate("/success");
  };

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        <h2>{language === "ar" ? "إتمام الشراء" : "Checkout"}</h2>

        {cartItems.length === 0 ? (
          <p>{language === "ar" ? "سلتك فارغة." : "Your cart is empty."}</p>
        ) : (
          <>
            {/* 🛍️ جدول السلة */}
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

            {/* 🧾 نموذج الدفع */}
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
                    {language === "ar" ? "بطاقة ائتمان (محاكاة)" : "Credit Card (Mock)"}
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
