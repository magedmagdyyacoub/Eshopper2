import React, { useContext, useState } from 'react';
import axios from 'axios';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

const Login = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // دالة لتوجيه حسب الدور
  const redirectByRole = (role) => {
    const roleRoutes = {
      superadmin: '/super-admin/dashboard',
      admin: '/admin/dashboard',
      rider: '/rider/dashboard',
      customerservice: '/customer-service/dashboard',
      user: '/profile', // default user
    };

    navigate(roleRoutes[role] || '/profile'); // fallback لو role مش معروف
  };

  // 🔹 تسجيل الدخول عادي
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/auth/login', {
        email,
        password,
      });

      const { token, role, user } = res.data; // ✅ ناخد user كمان

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('user_id', user.id); // ✅ تخزين user_id

      redirectByRole(role);
    } catch (err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  // 🔹 تسجيل الدخول بفيسبوك
  const handleFacebookLogin = () => {
    const fbOAuthUrl = 'http://localhost:5000/oauth/facebook';
    const width = 600;
    const height = 700;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const fbWindow = window.open(
      fbOAuthUrl,
      '_blank',
      `width=${width},height=${height},top=${top},left=${left}`
    );

    const receiveMessage = (e) => {
      if (e.origin !== 'http://localhost:5000') return;
      const { token, role, user } = e.data; // ✅ ناخد user من السيرفر
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        localStorage.setItem('user_id', user.id); // ✅ نخزن user_id
        redirectByRole(role);
      }
      window.removeEventListener('message', receiveMessage);
      if (fbWindow) fbWindow.close();
    };

    window.addEventListener('message', receiveMessage);
  };

  // 🔹 تسجيل الدخول بجوجل
  const handleGoogleLogin = () => {
    const googleOAuthUrl = 'http://localhost:5000/oauth/google';
    const width = 600;
    const height = 700;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const googleWindow = window.open(
      googleOAuthUrl,
      '_blank',
      `width=${width},height=${height},top=${top},left=${left}`
    );

    const receiveMessage = (e) => {
      if (e.origin !== 'http://localhost:5000') return;

      const { token, role, user } = e.data; // ✅ ناخد user
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        localStorage.setItem('user_id', user.id); // ✅ نخزن user_id
        redirectByRole(role);
      }

      window.removeEventListener('message', receiveMessage);
      if (googleWindow) googleWindow.close();
    };

    window.addEventListener('message', receiveMessage);
  };

  return (
    <div
      className={`auth-page ${darkMode ? 'dark' : 'light'}`}
      style={{
        direction: language === 'ar' ? 'rtl' : 'ltr',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: darkMode ? '#222' : '#f5f5f5',
      }}
    >
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>{language === 'ar' ? 'تسجيل الدخول' : 'Login'}</h2>

        <label>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
        <input
          type="email"
          placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>{language === 'ar' ? 'كلمة المرور' : 'Password'}</label>
        <input
          type="password"
          placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="auth-links">
          <button type="submit">{language === 'ar' ? 'تسجيل الدخول' : 'Login'}</button>
          <span
            className="forgot-password"
            onClick={() =>
              alert(language === 'ar' ? 'نسيت كلمة المرور' : 'Forgot Password')
            }
          >
            {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
          </span>
        </div>

        <div className="social-login">
          <button type="button" className="facebook-btn" onClick={handleFacebookLogin}>
            {language === 'ar'
              ? 'تسجيل الدخول باستخدام فيسبوك'
              : 'Login with Facebook'}
          </button>
          <button type="button" className="google-btn" onClick={handleGoogleLogin}>
            {language === 'ar'
              ? 'تسجيل الدخول باستخدام جوجل'
              : 'Login with Google'}
          </button>
        </div>

        <div className="register-link">
          {language === 'ar' ? 'ليس لديك حساب؟ ' : "Don't have an account? "}
          <span onClick={() => navigate('/register')} className="link-btn">
            {language === 'ar' ? 'إنشاء حساب' : 'Register'}
          </span>
        </div>
      </form>
    </div>
  );
};

export default Login;
