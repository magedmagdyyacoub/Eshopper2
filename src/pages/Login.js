import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

const Login = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // دالة لتوجيه المستخدم حسب الدور
  const redirectByRole = (role) => {
    const roleRoutes = {
      superadmin: '/super-admin/dashboard',
      admin: '/admin/dashboard',
      rider: '/rider/dashboard',
      customerservice: '/customer-service/dashboard',
      user: '/profile', // default user
    };
    navigate(roleRoutes[role] || '/profile');
  };

  // 🔹 تسجيل دخول تجريبي بدون backend
  const handleLogin = (e) => {
    e.preventDefault();

    // بيانات وهمية لتجربة الواجهة فقط
    const fakeUsers = [
      { email: 'super@demo.com', password: '123456', role: 'superadmin' },
      { email: 'admin@demo.com', password: '123456', role: 'admin' },
      { email: 'rider@demo.com', password: '123456', role: 'rider' },
      { email: 'service@demo.com', password: '123456', role: 'customerservice' },
      { email: 'user@demo.com', password: '123456', role: 'user' },
    ];

    const user = fakeUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('role', user.role);
      alert(`${language === 'ar' ? 'تم تسجيل الدخول كـ' : 'Logged in as'} ${user.role}`);
      redirectByRole(user.role);
    } else {
      alert(language === 'ar' ? 'بيانات غير صحيحة' : 'Invalid credentials');
    }
  };

  // 🔹 تسجيل دخول تجريبي بفيسبوك
  const handleFacebookLogin = () => {
    alert(language === 'ar'
      ? 'تم تسجيل الدخول تجريبيًا باستخدام فيسبوك'
      : 'Simulated Facebook login');
    redirectByRole('user');
  };

  // 🔹 تسجيل دخول تجريبي بجوجل
  const handleGoogleLogin = () => {
    alert(language === 'ar'
      ? 'تم تسجيل الدخول تجريبيًا باستخدام جوجل'
      : 'Simulated Google login');
    redirectByRole('user');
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
