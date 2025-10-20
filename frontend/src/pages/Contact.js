import React, { useContext, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ThemeContext } from '../context/ThemeContext';

const Contact = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, message });
    // هنا ممكن تضيف axios/post request لإرسال الرسالة
  };

  return (
    <div className={darkMode ? 'bg-dark text-light' : 'bg-light text-dark'} style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
      <Header />

      <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '70vh' }}>
        <div className="card p-4 shadow" style={{ maxWidth: '600px', width: '100%' }}>
          <h2 className="text-center mb-4">{language === 'ar' ? 'تواصل معنا' : 'Contact Us'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">{language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
              <input
                type="text"
                className="form-control"
                placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your full name'}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
              <input
                type="email"
                className="form-control"
                placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">{language === 'ar' ? 'الرسالة' : 'Message'}</label>
              <textarea
                className="form-control"
                rows="5"
                placeholder={language === 'ar' ? 'أدخل رسالتك' : 'Enter your message'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className={`btn w-100 ${darkMode ? 'btn-primary' : 'btn-success'}`}>
              {language === 'ar' ? 'إرسال' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
