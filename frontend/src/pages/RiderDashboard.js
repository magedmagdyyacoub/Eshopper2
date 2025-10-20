// pages/RiderDashboard.js
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

const RiderDashboard = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [orders, setOrders] = useState([]);
  const [riderName, setRiderName] = useState("");
  const token = localStorage.getItem("token");

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  // جلب الأوردرات
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/riders/orders", axiosConfig);
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching rider orders:", err);
    }
  };

  // تحديث حالة الأوردر
  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/riders/orders/${orderId}/status`,
        { status },
        axiosConfig
      );
      fetchOrders();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const name = localStorage.getItem("userName");
    setRiderName(name || "");
  }, []);

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : ""}`}>
      <Header />

      {/* Flex row: Sidebar + Main */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${darkMode ? "sidebar-dark" : "bg-light"}`}
          style={{ width: "250px" }}
        >
          <h5>{language === "ar" ? "قائمة السائق" : "Rider Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link as={Link} to="/rider/dashboard" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link as={Link} to="/rider/orders" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "أوردراتي" : "My Orders"}
            </Nav.Link>
            <Nav.Link as={Link} to="/profile" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الملف الشخصي" : "Profile"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>
            {language === "ar" ? "مرحباً بك" : "Welcome"}, {riderName} 🚴
          </h1>
          <p>
            {language === "ar"
              ? "هذه لوحة التحكم الخاصة بك لعرض الأوردرات وتحديث حالتها."
              : "This is your dashboard to manage assigned orders."}
          </p>

          {/* Orders Table */}
          <table className={`table ${darkMode ? "table-dark" : "table-light"} mt-3`}>
            <thead>
              <tr>
                <th>{language === "ar" ? "رقم الأوردر" : "Order ID"}</th>
                <th>{language === "ar" ? "العميل" : "Customer"}</th>
                <th>{language === "ar" ? "العنوان" : "Address"}</th>
                <th>{language === "ar" ? "الهاتف" : "Phone"}</th>
                <th>{language === "ar" ? "المبلغ" : "Amount"}</th>
                <th>{language === "ar" ? "الحالة" : "Status"}</th>
                <th>{language === "ar" ? "إجراء" : "Action"}</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center">
                    {language === "ar" ? "لا توجد أوردرات" : "No orders assigned"}
                  </td>
                </tr>
              )}
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.full_name}</td>
                  <td>{order.address}</td>
                  <td>{order.phone}</td>
                  <td>{order.total_amount}</td>
                  <td>{order.status}</td>
                  <td>
                    <select
                      className="form-control"
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                    >
                      <option value="assigned">{language === "ar" ? "مُعيّن" : "Assigned"}</option>
                      <option value="in-progress">
                        {language === "ar" ? "جاري التوصيل" : "In Progress"}
                      </option>
                      <option value="delivered">
                        {language === "ar" ? "تم التوصيل" : "Delivered"}
                      </option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default RiderDashboard;
