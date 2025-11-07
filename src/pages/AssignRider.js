// pages/AdminAssignRiderDashboard.js
import React, { useContext, useState } from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const AssignRider = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [userName] = useState("Admin");

  // بيانات تجريبية (بدون backend)
  const [orders, setOrders] = useState([
    { id: 1, total_amount: 250, rider_name: "Ali" },
    { id: 2, total_amount: 400, rider_name: "" },
  ]);

  const [riders] = useState([
    { id: 1, name: "Ahmed", email: "ahmed@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" },
    { id: 3, name: "John", email: "john@example.com" },
  ]);

  const [selectedRider, setSelectedRider] = useState({});

  const handleAssign = (orderId) => {
    if (!selectedRider[orderId]) {
      alert(language === "ar" ? "اختر سائقاً" : "Please select a rider");
      return;
    }

    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            rider_name:
              riders.find((r) => r.id === parseInt(selectedRider[orderId]))?.name || "",
          }
        : order
    );

    setOrders(updatedOrders);
    alert(language === "ar" ? "تم تعيين السائق بنجاح" : "Rider assigned successfully");
  };

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : ""
      }`}
    >
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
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
            {language === "ar"
              ? "تعيين سائق للأوردرات"
              : "Assign Rider to Orders"}
          </h2>

          <table
            className={`table ${darkMode ? "table-dark" : "table-light"} mt-3`}
          >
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
                        setSelectedRider({
                          ...selectedRider,
                          [order.id]: e.target.value,
                        })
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
