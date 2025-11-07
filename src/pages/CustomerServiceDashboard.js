// pages/CustomerServiceDashboard.js
import React, { useEffect, useState, useContext } from "react";
import { Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const CustomerServiceDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();

  // ✅ بيانات وهمية (بدون backend)
  useEffect(() => {
    const fakeComplaints = [
      {
        id: 1,
        user_name: "Ahmed Ali",
        order_id: 1023,
        status: "pending",
      },
      {
        id: 2,
        user_name: "Sara Mohamed",
        order_id: 1051,
        status: "resolved",
      },
      {
        id: 3,
        user_name: "John Doe",
        order_id: 1090,
        status: "in-progress",
      },
    ];
    setComplaints(fakeComplaints);
  }, []);

  const openChat = (complaintId) => {
    navigate(`/cs/complaints/${complaintId}`);
  };

  const resolveComplaint = (id) => {
    // ✅ تحديث الحالة محليًا فقط (بدون backend)
    setComplaints((prev) =>
      prev.map((comp) =>
        comp.id === id ? { ...comp, status: "resolved" } : comp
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

      <div className="d-flex flex-grow-1">
        {/* ✅ Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
          style={{ width: "250px" }}
        >
          <h5>
            {language === "ar"
              ? "قائمة خدمة العملاء"
              : "Customer Service Menu"}
          </h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link
              as={Link}
              to="/cs/dashboard"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الرئيسية" : "Home"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/cs/complaints"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الشكاوي" : "Complaints"}
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/cs/settings"
              className={darkMode ? "text-light" : ""}
            >
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        {/* ✅ Main Content */}
        <main className="flex-grow-1 p-4">
          <h2>{language === "ar" ? "الشكاوي" : "Customer Complaints"}</h2>

          {complaints.length === 0 ? (
            <p>
              {language === "ar"
                ? "لا يوجد شكاوي بعد."
                : "No complaints yet."}
            </p>
          ) : (
            <table
              className={`table ${darkMode ? "table-dark" : "table-striped"}`}
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{language === "ar" ? "المستخدم" : "User"}</th>
                  <th>{language === "ar" ? "الطلب" : "Order"}</th>
                  <th>{language === "ar" ? "الحالة" : "Status"}</th>
                  <th>{language === "ar" ? "الإجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.user_name}</td>
                    <td>{c.order_id}</td>
                    <td>
                      <span
                        className={`badge ${
                          c.status === "pending"
                            ? "bg-warning text-dark"
                            : c.status === "resolved"
                            ? "bg-success"
                            : "bg-info text-dark"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => openChat(c.id)}
                        disabled={c.status === "resolved"}
                      >
                        {language === "ar" ? "فتح محادثة" : "Open Chat"}
                      </button>

                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => resolveComplaint(c.id)}
                        disabled={c.status === "resolved"}
                      >
                        {language === "ar" ? "تم الحل" : "Problem Solved"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerServiceDashboard;
