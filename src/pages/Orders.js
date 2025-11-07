// pages/Orders.js
import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";

const Orders = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [orders, setOrders] = useState([]);

  // ✅ بيانات وهمية (بدون backend)
  useEffect(() => {
    const dummyOrders = [
      {
        id: 101,
        total: 120,
        payment_method: "Credit Card",
        created_at: "2025-10-25T12:00:00Z",
        rider_name: "Ali Ahmed",
        items: [
          {
            product_id: 1,
            name: "Wireless Headphones",
            quantity: 2,
            price: 40,
            image_url: "/images/products/headphones.jpg",
          },
          {
            product_id: 2,
            name: "Smart Watch",
            quantity: 1,
            price: 40,
            image_url: "/images/products/watch.jpg",
          },
        ],
        hasComplaint: false,
      },
      {
        id: 102,
        total: 80,
        payment_method: "Cash on Delivery",
        created_at: "2025-10-27T14:00:00Z",
        rider_name: "",
        items: [
          {
            product_id: 3,
            name: "Bluetooth Speaker",
            quantity: 1,
            price: 80,
            image_url: "/images/products/speaker.jpg",
          },
        ],
        hasComplaint: true,
      },
    ];
    setOrders(dummyOrders);
  }, []);

  const sendComplaint = (orderId) => {
    alert(
      language === "ar"
        ? `تم إرسال شكوى بخصوص الطلب رقم ${orderId}`
        : `Complaint sent for order #${orderId}`
    );
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, hasComplaint: true } : o
      )
    );
  };

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : ""
      }`}
    >
      <Header />

      {/* Flex row: Sidebar + Main */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
          style={{ width: "250px" }}
        >
          <h5>{language === "ar" ? "القائمة" : "Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link
              as={Link}
              to="/profile"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الملف الشخصي" : "Profile"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/orders"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "طلباتي" : "My Orders"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/settings"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h2>{language === "ar" ? "طلباتي" : "My Orders"} 📦</h2>

          {orders.length === 0 ? (
            <p>{language === "ar" ? "لا يوجد طلبات بعد." : "No orders yet."}</p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="card my-3 shadow">
                <div className="card-body">
                  <h5>
                    {language === "ar" ? "رقم الطلب" : "Order"} #{order.id}
                  </h5>
                  <p>
                    {language === "ar" ? "الإجمالي: " : "Total: $"}
                    {order.total}
                  </p>
                  <p>
                    {language === "ar" ? "طريقة الدفع: " : "Payment: "}
                    {order.payment_method}
                  </p>
                  <p>
                    {language === "ar" ? "تاريخ: " : "Date: "}
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                  <p>
                    {language === "ar" ? "المندوب: " : "Rider: "}
                    {order.rider_name
                      ? order.rider_name
                      : language === "ar"
                      ? "لم يتم التعيين"
                      : "Not Assigned"}
                  </p>

                  <h6>{language === "ar" ? "المنتجات:" : "Items:"}</h6>
                  <ul className="list-group">
                    {order.items.map((item) => (
                      <li
                        key={item.product_id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            style={{
                              width: "50px",
                              height: "50px",
                              marginRight: "10px",
                              borderRadius: "8px",
                            }}
                          />
                          {item.name} (x{item.quantity})
                        </div>
                        <span>${item.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3">
                    {!order.hasComplaint ? (
                      <button
                        className="btn btn-danger"
                        onClick={() => sendComplaint(order.id)}
                      >
                        {language === "ar"
                          ? "إرسال شكوى"
                          : "Send Complaint"}
                      </button>
                    ) : (
                      <button className="btn btn-secondary" disabled>
                        {language === "ar"
                          ? "تم إرسال الشكوى"
                          : "Complaint Sent"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;
