import React, { useContext, useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button, Image, Form, FormControl } from 'react-bootstrap';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Header = () => {
  const { darkMode, toggleTheme, language, toggleLanguage } = useContext(ThemeContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // ✅ state للبحث
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  const handleCartClick = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      Swal.fire({
        icon: 'warning',
        title: language === 'ar' ? 'مطلوب تسجيل الدخول' : 'Login Required',
        text: language === 'ar' ? 'سجل الدخول أولاً لعرض السلة.' : 'Please login first to view your cart.',
        confirmButtonText: language === 'ar' ? 'اذهب لتسجيل الدخول' : 'Go to Login',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
    } else {
      navigate('/cart');
    }
  };


  // ✅ دالة البحث في Header.js
const handleSearch = (e) => {
  e.preventDefault();
  if (searchTerm.trim()) {
    navigate(`/search?query=${searchTerm}`);
    setSearchTerm("");
  }
};


  return (
    <>
      <Navbar
        expand="lg"
        bg={darkMode ? 'dark' : 'light'}
        variant={darkMode ? 'dark' : 'light'}
        sticky="top"
      >
        <Container>
          <Navbar.Brand href="/" className="d-flex align-items-center">
            <div className="footer-logo">
              <h1>
                <span className="highlight">E</span>Shopper
              </h1>
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <Nav.Link href="/products">
                {language === 'ar' ? 'المنتجات' : 'Products'}
              </Nav.Link>
              <Nav.Link href="/contact">
                {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
              </Nav.Link>
              <Nav.Link onClick={handleCartClick}>
                {language === 'ar' ? 'السلة' : 'Cart'}
              </Nav.Link>
            </Nav>

            {/* ✅ Search Bar */}
            <Form className="d-flex me-3" onSubmit={handleSearch}>
              <FormControl
                type="search"
                placeholder={language === "ar" ? "ابحث عن منتج أو فئة..." : "Search products or categories..."}
                className="me-2"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="outline-success" type="submit">
                {language === "ar" ? "بحث" : "Search"}
              </Button>
            </Form>

            <Nav className="align-items-center gap-2">
              <Button variant="outline-secondary" onClick={toggleLanguage}>
                <Image
                  src={language === 'ar' ? '/flags/en.png' : '/flags/ar.png'}
                  alt="flag"
                  width="25"
                  height="20"
                  className="me-2"
                />
                {language === 'ar' ? 'English' : 'عربي'}
              </Button>

              <Button variant="outline-secondary" onClick={toggleTheme}>
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </Button>

              {isLoggedIn ? (
                <Button variant="outline-danger" onClick={handleLogout}>
                  {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                </Button>
              ) : (
                <>
                  <Nav.Link
                    href="/login"
                    style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}
                  >
                    {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                  </Nav.Link>
                  <Nav.Link
                    href="/register"
                    style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}
                  >
                    {language === 'ar' ? 'إنشاء حساب' : 'Register'}
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <hr
        style={{
          borderTop: '6px solid #8B0000',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          margin: 0,
        }}
      />
    </>
  );
};

export default Header;
