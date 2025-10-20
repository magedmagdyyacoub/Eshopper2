import React, { useContext, useState } from 'react';
import axios from 'axios';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

const Register = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    return regex.test(password);
  };

  const redirectByRole = (role) => {
    const roleRoutes = {
      super_admin: '/super-admin/dashboard',
      admin: '/admin/dashboard',
      rider: '/rider/dashboard',
      customer_service: '/customer-service/dashboard',
      user: '/profile',
    };
    navigate(roleRoutes[role] || '/profile');
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validatePassword(password)) {
      alert(language === 'ar' ? 'كلمة المرور ضعيفة' : 'Weak password');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/auth/register', {
        name,
        email,
        password,
        role: 'user', // ✅ لازم نبعته role_name زي backend
      });

      const { token, role } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      // ✅ التوجيه حسب الدور
      redirectByRole(role);
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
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
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>{language === 'ar' ? 'إنشاء حساب' : 'Register'}</h2>

        <label>{language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
        <input
          type="text"
          placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your full name'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          <button type="submit">
            {language === 'ar' ? 'إنشاء حساب' : 'Register'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
