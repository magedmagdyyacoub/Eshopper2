// pages/Settings.js
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Settings = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Logout تجريبي فقط لإعادة التوجيه
  const handleLogout = () => {
    alert(language === "ar" ? "تم تسجيل الخروج" : "Logged out");
    navigate("/login");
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
          <h2>{language === "ar" ? "الإعدادات" : "Settings"} ⚙️</h2>

          <div
            className={`card shadow mt-3 p-4 ${
              darkMode ? "bg-secondary text-light" : "bg-white text-dark"
            }`}
          >
            <p>
              {language === "ar"
                ? "يمكنك تعديل إعدادات حسابك هنا."
                : "You can adjust your account settings here."}
            </p>

            {/* مثال: تغيير كلمة السر */}
            <button
              className="btn btn-warning mt-3"
              onClick={() =>
                alert(language === "ar" ? "تغيير كلمة المرور" : "Change password")
              }
            >
              {language === "ar" ? "تغيير كلمة المرور" : "Change Password"}
            </button>

            {/* مثال: تغيير اللغة */}
            <button
              className="btn btn-info mt-3 ms-2"
              onClick={() =>
                alert(language === "ar" ? "تغيير اللغة" : "Change language")
              }
            >
              {language === "ar" ? "تغيير اللغة" : "Change Language"}
            </button>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Settings;
