// pages/Complaint.js
import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import ComplaintChat from "../components/ComplaintChat";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";

const Complaint = ({ role = "user" }) => {
  const { id } = useParams(); // complaintId
  const { darkMode, language } = useContext(ThemeContext);

  const [order, setOrder] = useState(null);

  // ✅ بيانات وهمية بدلاً من استدعاء API
  useEffect(() => {
    const fakeOrder = {
      id: 101,
      full_name: "Ahmed Ali",
      address: "123 Nile Street, Cairo",
      phone: "01012345678",
      payment_method: "Credit Card",
      status: "Pending",
      total: 320,
      created_at: "2025-10-29T15:00:00Z",
      items: [
        { name: "Wireless Mouse", price: 100, quantity: 2 },
        { name: "Keyboard", price: 120, quantity: 1 },
      ],
    };
    setTimeout(() => setOrder(fakeOrder), 800); // تأخير بسيط لمحاكاة التحميل
  }, [id]);

  const getSubtotal = () => {
    return order?.items?.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  };

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        <h2>
          {language === "ar" ? `الشكوى رقم #${id}` : `Complaint #${id}`}
        </h2>

        <div className="row mt-4">
          {/* ✅ العمود الأول: الشات */}
          <div className="col-md-6 mb-3">
            <ComplaintChat complaintId={id} role={role} />
          </div>

          {/* ✅ العمود الثاني: تفاصيل الأوردر */}
          <div className="col-md-6 mb-3">
            <div
              className={`border p-3 rounded ${
                darkMode ? "bg-secondary text-light" : "bg-white text-dark"
              }`}
            >
              <h5>{language === "ar" ? "تفاصيل الطلب" : "Order Details"}</h5>

              {!order ? (
                <p>{language === "ar" ? "جاري التحميل..." : "Loading..."}</p>
              ) : (
                <>
                  <p>
                    <strong>
                      {language === "ar" ? "رقم الطلب:" : "Order ID:"}
                    </strong>{" "}
                    #{order.id}
                  </p>

                  <p>
                    <strong>
                      {language === "ar" ? "العميل:" : "Customer:"}
                    </strong>{" "}
                    {order.full_name}
                  </p>

                  <p>
                    <strong>
                      {language === "ar" ? "العنوان:" : "Address:"}
                    </strong>{" "}
                    {order.address}
                  </p>

                  <p>
                    <strong>
                      {language === "ar" ? "الهاتف:" : "Phone:"}
                    </strong>{" "}
                    {order.phone}
                  </p>

                  <p>
                    <strong>
                      {language === "ar" ? "طريقة الدفع:" : "Payment:"}
                    </strong>{" "}
                    {order.payment_method}
                  </p>

                  <h6>{language === "ar" ? "المنتجات:" : "Items:"}</h6>
                  <div className="table-responsive">
                    <table
                      className={`table table-sm ${
                        darkMode ? "table-dark" : "table-bordered"
                      }`}
                    >
                      <thead>
                        <tr>
                          <th>{language === "ar" ? "المنتج" : "Product"}</th>
                          <th>{language === "ar" ? "السعر" : "Price"}</th>
                          <th>{language === "ar" ? "الكمية" : "Qty"}</th>
                          <th>{language === "ar" ? "الإجمالي" : "Total"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items?.map((item, idx) => (
                          <tr key={idx}>
                            <td>{item.name}</td>
                            <td>${item.price}</td>
                            <td>{item.quantity}</td>
                            <td>${item.price * item.quantity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <h5>
                    {language === "ar"
                      ? "الإجمالي الفرعي:"
                      : "Subtotal:"}{" "}
                    ${getSubtotal()}
                  </h5>

                  <p>
                    <strong>{language === "ar" ? "الإجمالي:" : "Total:"}</strong>{" "}
                    ${order.total}
                  </p>

                  <p>
                    <strong>{language === "ar" ? "الحالة:" : "Status:"}</strong>{" "}
                    <span className="badge bg-warning text-dark">
                      {order.status}
                    </span>
                  </p>

                  <p>
                    <strong>
                      {language === "ar" ? "تاريخ الإنشاء:" : "Created At:"}
                    </strong>{" "}
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Complaint;
