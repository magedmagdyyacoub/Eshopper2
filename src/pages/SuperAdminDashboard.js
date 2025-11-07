// pages/SuperAdminDashboard.js
import React, { useContext, useEffect, useState } from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ThemeContext } from '../context/ThemeContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Dashboard.css';

const SuperAdminDashboard = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("userName"); // اسم المستخدم من localStorage
    setUserName(name || "");
  }, []);

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? 'bg-dark text-light' : ''}`}>
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <nav
          className={`p-3 d-flex flex-column ${darkMode ? 'sidebar-dark' : 'bg-light'}`}
          style={{ width: "250px" }}
        >
          <h5>{language === 'ar' ? 'قائمة لوحة التحكم' : 'Dashboard Menu'}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link as={Link} to="/super-admin/dashboard" className={darkMode ? 'text-light' : ''}>
              {language === 'ar' ? 'الرئيسية' : 'Home'}
            </Nav.Link>
            <Nav.Link as={Link} to="/super-admin/users" className={darkMode ? 'text-light' : ''}>
              {language === 'ar' ? 'إدارة المستخدمين' : 'Manage Users'}
            </Nav.Link>
          
            <Nav.Link as={Link} to="/settings" className={darkMode ? 'text-light' : ''}>
              {language === 'ar' ? 'الإعدادات' : 'Settings'}
            </Nav.Link>
          </Nav>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <h1>
            {language === 'ar' ? 'مرحباً بك' : 'Welcome'}, {userName} 👑
          </h1>
          <p>{language === 'ar' ? 'هذا هو لوحة التحكم الخاصة بالـ Super Admin.' : 'This is the Super Admin dashboard.'}</p>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default SuperAdminDashboard;
