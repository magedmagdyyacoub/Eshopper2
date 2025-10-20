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
// 👇 أضف استيراد كومبوننت الشات
import ComplaintChat from "./components/ComplaintChat";

import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <ThemeProvider>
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
          
          {/* User Complaint Chat */}
          <Route
            path="/complaint/:id"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <Complaint />
              </ProtectedRoute>
            }
          />

          {/* User Profile */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "user",
                  "admin",
                  "superadmin",
                  "rider",
                  "customerservice",
                ]}
              >
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin", "superadmin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
            <Route
  path="/admin/assign-rider"
  element={
    <ProtectedRoute allowedRoles={["admin", "superadmin"]}>
      <AssignRider />
    </ProtectedRoute>
  }
/>
          {/* Super Admin Dashboard */}
          <Route
            path="/super-admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["superadmin"]}>
                <SuperAdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Rider Dashboard */}
          <Route
            path="/rider/dashboard"
            element={
              <ProtectedRoute allowedRoles={["rider"]}>
                <RiderDashboard />
              </ProtectedRoute>
            }
          />

          {/* Customer Service Dashboard */}
          <Route
            path="/customer-service/dashboard"
            element={
              <ProtectedRoute allowedRoles={["customerservice"]}>
                <CustomerServiceDashboard />
              </ProtectedRoute>
            }
          />

          {/* Customer Service Complaint Chat */}
          <Route
            path="/cs/complaints/:id"
            element={
              <ProtectedRoute allowedRoles={["customerservice"]}>
                <Complaint role="customerservice" />
              </ProtectedRoute>
            }
          />

          {/* Super Admin Manage Users */}
          <Route
            path="/super-admin/users"
            element={
              <ProtectedRoute allowedRoles={["superadmin"]}>
                <ManageUsers />
              </ProtectedRoute>
            }
          />

          {/* Admin Manage Categories */}
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute allowedRoles={["admin", "superadmin"]}>
                <ManageCategories />
              </ProtectedRoute>
            }
          />

          {/* Admin Manage Products */}
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute allowedRoles={["admin", "superadmin"]}>
                <ManageProducts />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
