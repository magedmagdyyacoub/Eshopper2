import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Success from "./pages/Success";
import Complaint from "./pages/Complaint";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import RiderDashboard from "./pages/RiderDashboard";
import CustomerServiceDashboard from "./pages/CustomerServiceDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageCategories from "./pages/ManageCategories";
import ManageProducts from "./pages/ManageProducts";
import CategoryPage from "./pages/CategoryPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetail from "./pages/ProductDetail";
import Settings from "./pages/Settings";
import AssignRider from "./pages/AssignRider";
import SearchPage from "./pages/SearchPage";
import ComplaintChat from "./components/ComplaintChat";

import { ThemeProvider } from "./context/ThemeContext";
import { CategoryProvider } from "./context/CategoryContext";
import { ProductsProvider } from "./context/ProductContext";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <ThemeProvider>
      <CategoryProvider>
        <ProductsProvider>
          <CartProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/category/:id" element={<CategoryPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/success" element={<Success />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/search" element={<SearchPage />} />

              {/* Complaint Chat */}
              <Route path="/complaint/:id" element={<Complaint />} />
              <Route
                path="/cs/complaints/:id"
                element={<Complaint role="customerservice" />}
              />

              {/* Dashboards */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/assign-rider" element={<AssignRider />} />
              <Route
                path="/super-admin/dashboard"
                element={<SuperAdminDashboard />}
              />
              <Route path="/rider/dashboard" element={<RiderDashboard />} />
              <Route
                path="/customer-service/dashboard"
                element={<CustomerServiceDashboard />}
              />

              {/* Manage Pages */}
              <Route path="/super-admin/users" element={<ManageUsers />} />
              <Route path="/admin/categories" element={<ManageCategories />} />
              <Route path="/admin/products" element={<ManageProducts />} />
            </Routes>
          </Router>
          </CartProvider>
        </ProductsProvider>
      </CategoryProvider>
    </ThemeProvider>
  );
}

export default App;
