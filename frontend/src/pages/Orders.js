// pages/Orders.js
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate, Link } from "react-router-dom";
import { Nav } from "react-bootstrap";

const Orders = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const user_id = localStorage.getItem("user_id");
  const navigate = useNavigate();

  useEffect(() => {
    if (user_id) {
      // ✅ هات الطلبات
      axios
        .get(`http://localhost:5000/api/orders/${user_id}`)
        .then((res) => setOrders(res.data))
        .catch((err) => console.error("Error fetching orders:", err));

      // ✅ هات الشكاوي الخاصة باليوزر ده
      axios
        .get("http://localhost:5000/api/complaints")
        .then((res) => {
          const userComplaints = res.data.filter((c) => c.user_id == user_id);
          setComplaints(userComplaints);
        })
        .catch((err) => console.error("Error fetching complaints:", err));
    }
  }, [user_id]);

  // ✅ هات الشكوى الخاصة بالـ order (لو فيه)
  const getComplaintByOrder = (orderId) => {
    return complaints.find((c) => c.order_id === orderId);
  };

  const sendComplaint = async (orderId) => {
    const message =
      language === "ar"
        ? `عندي مشكلة بخصوص الطلب رقم ${orderId}`
        : `I have an issue with order #${orderId}`;

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/complaints", {
        user_id,
        order_id: orderId,
        message,
      });

      const complaintId = res.data.id;

      // ✅ حدّث complaints عشان الزرار يتقفل فوراً
      setComplaints((prev) => [...prev, res.data]);

      localStorage.setItem("complaintId", complaintId);
      window.location.href = `/complaint/${complaintId}`;
    } catch (err) {
      console.error("Error sending complaint:", err);
      if (err.response && err.response.status === 400) {
        alert(
          language === "ar"
            ? "لقد قمت بعمل شكوى لهذا الطلب بالفعل."
            : "You already submitted a complaint for this order."
        );
      } else {
        alert(
          language === "ar"
            ? "حدث خطأ أثناء إرسال الشكوى."
            : "Error while sending complaint."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
    navigate("/login");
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
            orders.map((order) => {
              const complaint = getComplaintByOrder(order.id);

              return (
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
                      {order.items.map((item, idx) => (
                        <li
                          key={`${order.id}-${item.product_id}-${idx}`}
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
                              }}
                            />
                            {item.name} (x{item.quantity})
                          </div>
                          <span>${item.price * item.quantity}</span>
                        </li>
                      ))}
                    </ul>

                    {/* ✅ أزرار الشكاوى والمحادثة */}
                    <div className="mt-3 d-flex gap-2">
                      {!complaint ? (
                        <button
                          className="btn btn-danger"
                          onClick={() => sendComplaint(order.id)}
                          disabled={loading}
                        >
                          {loading
                            ? language === "ar"
                              ? "جارٍ الإرسال..."
                              : "Sending..."
                            : language === "ar"
                            ? "إرسال شكوى"
                            : "Send Complaint"}
                        </button>
                      ) : (
                        <>
                          <button className="btn btn-secondary" disabled>
                            {language === "ar"
                              ? "تم إرسال شكوى"
                              : "Complaint Sent"}
                          </button>

                          {complaint.status === "resolved" ? (
                            <span className="badge bg-success align-self-center">
                              {language === "ar"
                                ? "تم حل المشكلة"
                                : "Problem Solved"}
                            </span>
                          ) : (
                            complaint.has_reply && (
                              <button
                                className="btn btn-success"
                                onClick={() =>
                                  navigate(`/complaint/${complaint.id}`)
                                }
                              >
                                {language === "ar"
                                  ? "تحدث معنا"
                                  : "Chat with us"}
                              </button>
                            )
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;
