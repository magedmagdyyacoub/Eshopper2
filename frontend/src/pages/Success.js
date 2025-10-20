import React, { useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />
      <div className="container my-5 text-center">
        <h2 className="text-success">
          {language === "ar" ? "تمت عملية الشراء بنجاح ✅" : "Order Placed Successfully ✅"}
        </h2>
        <p>
          {language === "ar"
            ? "شكراً لتسوقك معنا. سيتم معالجة طلبك قريباً."
            : "Thank you for shopping with us. Your order will be processed soon."}
        </p>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/orders")}
        >
          {language === "ar" ? "عرض الطلبات" : "View Orders"}
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default Success;
