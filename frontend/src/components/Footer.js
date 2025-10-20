import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/Footer.css';

const Footer = () => {
  const { language, darkMode } = useContext(ThemeContext);

  return (
    <footer className={darkMode ? 'footer dark' : 'footer light'}>
        <hr
        style={{
          borderTop: '6px solid #8B0000',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          margin: 0
        }}
      />
      <div className="footer-top">
        <div className="footer-logo">
          <h1>
            <span className="highlight">E</span>Shopper
          </h1>
          <p>
            {language === 'ar'
              ? 'أفضل متجر إلكتروني للتسوق الذكي.'
              : 'The best e-commerce store for smart shopping.'}
          </p>
        </div>

        <div className="footer-links">
          <h3>{language === 'ar' ? 'روابط سريعة' : 'Quick Links'}</h3>
          <ul>
            <li>{language === 'ar' ? 'الرئيسية' : 'Home'}</li>
            <li>{language === 'ar' ? 'متجرنا' : 'Shop'}</li>
            <li>{language === 'ar' ? 'تفاصيل المنتج' : 'Product Details'}</li>
            <li>{language === 'ar' ? 'سلة التسوق' : 'Cart'}</li>
            <li>{language === 'ar' ? 'الدفع' : 'Checkout'}</li>
            <li>{language === 'ar' ? 'اتصل بنا' : 'Contact Us'}</li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>{language === 'ar' ? 'النشرة الإخبارية' : 'Newsletter'}</h3>
          <input
            type="email"
            placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
          />
          <button>{language === 'ar' ? 'اشترك الآن' : 'Subscribe Now'}</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All Rights Reserved'}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
