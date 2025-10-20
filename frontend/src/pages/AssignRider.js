// pages/AdminAssignRiderDashboard.js
import React, { useContext, useEffect, useState } from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const AssignRider = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [userName, setUserName] = useState("");
  const [orders, setOrders] = useState([]);
  const [riders, setRiders] = useState([]);
  const [selectedRider, setSelectedRider] = useState({}); // orderId -> riderId

  const token = localStorage.getItem("token"); // JWT token

  useEffect(() => {
    const name = localStorage.getItem("userName");
    setUserName(name || "");
    fetchOrders();
    fetchRiders();
  }, []);

  // Axios config with Authorization
  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // Fetch Orders (with rider name or Unassigned)
// Fetch Orders (مع اسم الـ Rider أو "Unassigned")
const fetchOrders = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/admin/orders", // ✅ endpoint الجديد
      axiosConfig
    );
    setOrders(res.data);
  } catch (err) {
    console.error("Error fetching orders:", err);
    alert(language === "ar" ? "حدث خطأ أثناء جلب الأوردرات" : "Error fetching orders");
  }
};


  // Fetch Riders
  const fetchRiders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/users/riders",
        axiosConfig
      );
      setRiders(res.data);
    } catch (err) {
      console.error("Error fetching riders:", err);
      alert(language === "ar" ? "حدث خطأ أثناء جلب السائقين" : "Error fetching riders");
    }
  };

  // Assign Rider
  const handleAssign = async (orderId) => {
    if (!selectedRider[orderId]) {
      alert(language === "ar" ? "اختر سائقاً" : "Please select a rider");
      return;
    }
    try {
      await axios.post(
        `http://localhost:5000/api/admin/orders/${orderId}/assign-rider`,
        { riderId: selectedRider[orderId] },
        axiosConfig
      );
      alert(language === "ar" ? "تم تعيين السائق" : "Rider assigned successfully");
      fetchOrders(); // ✅ إعادة تحميل الأوردرات عشان يظهر rider name الجديد
    } catch (err) {
      console.error("Error assigning rider:", err);
      alert(language === "ar" ? "حدث خطأ أثناء التعيين" : "Error assigning rider");
    }
  };

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : ""}`}>
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${darkMode ? "sidebar-dark" : "bg-light"}`}
          style={{ width: "250px" }}
        >
          <h5>{language === "ar" ? "قائمة لوحة التحكم" : "Dashboard Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link as={Link} to="/admin/dashboard" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/categories" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "إدارة الفئات" : "Manage Categories"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/products" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "إدارة المنتجات" : "Manage Products"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/assign-rider" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "تعيين سائق" : "Assign Rider"}
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/settings" className={darkMode ? "text-light" : ""}>
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>
            {language === "ar" ? "مرحباً بك" : "Welcome"}, {userName} 🛠️
          </h1>
          <p>
            {language === "ar"
              ? "هذا هو لوحة التحكم الخاصة بالـ Admin."
              : "This is the Admin dashboard."}
          </p>

          {/* Assign Rider Section */}
          <h2 className="mt-4">
            {language === "ar" ? "تعيين سائق للأوردرات" : "Assign Rider to Orders"}
          </h2>
          <table className={`table ${darkMode ? "table-dark" : "table-light"} mt-3`}>
            <thead>
              <tr>
                <th>{language === "ar" ? "رقم الأوردر" : "Order ID"}</th>
                <th>{language === "ar" ? "المبلغ الإجمالي" : "Total Amount"}</th>
                <th>{language === "ar" ? "السائق الحالي" : "Current Rider"}</th>
                <th>{language === "ar" ? "اختر السائق" : "Select Rider"}</th>
                <th>{language === "ar" ? "إجراء" : "Action"}</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center">
                    {language === "ar" ? "لا توجد أوردرات" : "No orders available"}
                  </td>
                </tr>
              )}
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.total_amount}</td>
                  <td>
                    {order.rider_name
                      ? order.rider_name
                      : language === "ar"
                      ? "غير معين"
                      : "Unassigned"}
                  </td>
                  <td>
                    <select
                      className="form-control"
                      value={selectedRider[order.id] || ""}
                      onChange={(e) =>
                        setSelectedRider({ ...selectedRider, [order.id]: e.target.value })
                      }
                    >
                      <option value="">
                        {language === "ar" ? "اختر سائق" : "Select Rider"}
                      </option>
                      {riders.map((rider) => (
                        <option key={rider.id} value={rider.id}>
                          {rider.name} ({rider.email})
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleAssign(order.id)}
                    >
                      {language === "ar" ? "تعيين" : "Assign"}
                    </button>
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

export default AssignRider;
