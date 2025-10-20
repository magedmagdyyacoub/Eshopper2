// pages/Profile.js
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";
import { Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", password: "", image: null });
  const { darkMode, language } = useContext(ThemeContext);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:5000/api/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        setForm({ name: res.data.name, password: "", image: null });
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("name", form.name);
    if (form.password) formData.append("password", form.password);
    if (form.image) formData.append("image", form.image);

    try {
      const res = await axios.put(
        "http://localhost:5000/api/user/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUser(res.data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <>
        <Header />
        <div className="text-center mt-5">
          <div className="spinner-border" />
        </div>
        <Footer />
      </>
    );

  if (!user)
    return (
      <>
        <Header />
        <div className="alert alert-danger mt-5 text-center">
          {language === "ar" ? "المستخدم غير موجود" : "User not found"}
        </div>
        <Footer />
      </>
    );

  return (
    <div
      className={`d-flex flex-column min-vh-100 ${
        darkMode ? "bg-dark text-light" : ""
      }`}
    >
      <Header />
      <div className="d-flex flex-grow-1">
        <nav
          className={`p-3 d-flex flex-column ${
            darkMode ? "sidebar-dark" : "bg-light"
          }`}
          style={{ width: "250px" }}
        >
          <h5>{language === "ar" ? "القائمة" : "Menu"}</h5>
          <Nav className="flex-column flex-grow-1">
            <Nav.Link as={Link} to="/profile">
              {language === "ar" ? "الملف الشخصي" : "Profile"}
            </Nav.Link>
            <Nav.Link as={Link} to="/orders">
              {language === "ar" ? "طلباتي" : "My Orders"}
            </Nav.Link>
            <Nav.Link as={Link} to="/settings">
              {language === "ar" ? "الإعدادات" : "Settings"}
            </Nav.Link>
          </Nav>
        </nav>

        <main className="flex-grow-1 p-4">
          <h2>{language === "ar" ? "الملف الشخصي" : "User Profile"} 👤</h2>

          {!editing ? (
            <div
              className={`card shadow mt-3 ${
                darkMode ? "bg-secondary text-light" : "bg-white text-dark"
              }`}
            >
              <div className="card-body">
                {user.image && (
                  <img
                    src={`http://localhost:5000${user.image}`}
                    alt="Profile"
                    width="100"
                    className="mb-3 rounded-circle"
                  />
                )}
                <p>
                  <strong>{language === "ar" ? "الاسم:" : "Name:"}</strong>{" "}
                  {user.name}
                </p>
                <p>
                  <strong>
                    {language === "ar" ? "البريد الإلكتروني:" : "Email:"}
                  </strong>{" "}
                  {user.email}
                </p>
                <p>
                  <strong>{language === "ar" ? "الدور:" : "Role:"}</strong>{" "}
                  {user.role_name || user.role_id}
                </p>

                <button
                  className="btn btn-warning mt-3"
                  onClick={() => setEditing(true)}
                >
                  {language === "ar"
                    ? "تعديل الملف الشخصي"
                    : "Edit Profile"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card p-3 shadow mt-3">
              <div className="form-group">
                <label>{language === "ar" ? "الاسم" : "Name"}</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group mt-2">
                <label>
                  {language === "ar" ? "كلمة المرور الجديدة" : "New Password"}
                </label>
                <input
                  type="password"
                  className="form-control"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>
              <div className="form-group mt-2">
                <label>
                  {language === "ar" ? "الصورة الشخصية" : "Profile Image"}
                </label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files[0] })
                  }
                />
              </div>
              <button type="submit" className="btn btn-success mt-3">
                {language === "ar" ? "حفظ" : "Save"}
              </button>
              <button
                type="button"
                className="btn btn-secondary mt-3 ms-2"
                onClick={() => setEditing(false)}
              >
                {language === "ar" ? "إلغاء" : "Cancel"}
              </button>
            </form>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
