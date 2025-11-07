// pages/Contact.js
import React, { useContext, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";

const Contact = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ مجرد محاكاة للإرسال بدون أي backend
    console.log("Message sent (mock):", { name, email, message });
    setSubmitted(true);

    // تنظيف الحقول بعد الإرسال
    setName("");
    setEmail("");
    setMessage("");

    // إخفاء رسالة التأكيد بعد 3 ثوانٍ
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div
      className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
    >
      <Header />

      <div
        className="d-flex justify-content-center align-items-center py-5"
        style={{ minHeight: "70vh" }}
      >
        <div
          className={`card p-4 shadow ${
            darkMode ? "bg-secondary text-light" : "bg-white text-dark"
          }`}
          style={{ maxWidth: "600px", width: "100%" }}
        >
          <h2 className="text-center mb-4">
            {language === "ar" ? "تواصل معنا" : "Contact Us"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">
                {language === "ar" ? "الاسم الكامل" : "Full Name"}
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={
                  language === "ar" ? "أدخل اسمك" : "Enter your full name"
                }
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                {language === "ar" ? "البريد الإلكتروني" : "Email"}
              </label>
              <input
                type="email"
                className="form-control"
                placeholder={
                  language === "ar"
                    ? "أدخل بريدك الإلكتروني"
                    : "Enter your email"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                {language === "ar" ? "الرسالة" : "Message"}
              </label>
              <textarea
                className="form-control"
                rows="5"
                placeholder={
                  language === "ar" ? "أدخل رسالتك" : "Enter your message"
                }
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className={`btn w-100 ${
                darkMode ? "btn-primary" : "btn-success"
              }`}
            >
              {language === "ar" ? "إرسال" : "Send Message"}
            </button>
          </form>

          {submitted && (
            <div className="alert alert-success mt-3 text-center">
              {language === "ar"
                ? "تم إرسال رسالتك بنجاح!"
                : "Your message has been sent!"}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
