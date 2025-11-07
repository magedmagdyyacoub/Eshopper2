import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

const Register = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // ✅ التحقق من قوة الباسورد (زي النسخة الأصلية)
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    return regex.test(password);
  };

  // ✅ توجيه المستخدم حسب الدور بعد التسجيل التجريبي
  const redirectByRole = (role) => {
    const roleRoutes = {
      superadmin: '/super-admin/dashboard',
      admin: '/admin/dashboard',
      rider: '/rider/dashboard',
      customerservice: '/customer-service/dashboard',
      user: '/profile',
    };
    navigate(roleRoutes[role] || '/profile');
  };

  // 🔹 تسجيل تجريبي بدون backend
  const handleRegister = (e) => {
    e.preventDefault();

    if (!validatePassword(password)) {
      alert(language === 'ar' ? 'كلمة المرور ضعيفة' : 'Weak password');
      return;
    }

    // بيانات المستخدم الوهمية
    const fakeUser = {
      name,
      email,
      role: 'user',
    };

    // نحفظها مؤقتًا في localStorage للعرض فقط
    localStorage.setItem('user', JSON.stringify(fakeUser));
    localStorage.setItem('role', fakeUser.role);

    alert(
      language === 'ar'
        ? `تم إنشاء الحساب بنجاح! مرحبًا ${name}`
        : `Account created successfully! Welcome ${name}`
    );

    redirectByRole(fakeUser.role);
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

        <div className="register-link">
          {language === 'ar'
            ? 'هل لديك حساب بالفعل؟ '
            : 'Already have an account? '}
          <span onClick={() => navigate('/login')} className="link-btn">
            {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
          </span>
        </div>
      </form>
    </div>
  );
};

export default Register;
