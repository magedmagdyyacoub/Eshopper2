import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // لو مفيش token → رجعه لصفحة login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // خريطة الأدوار والصفحات الافتراضية ليهم
  const roleRoutes = {
    superadmin: "/super-admin/dashboard",
    admin: "/admin/dashboard",
    rider: "/rider/dashboard",
    customerservice: "/customer-service/dashboard",
    user: "/profile",
  };

  // لو دوره مش ضمن المسموح → رجعه للصفحة الافتراضية بتاعته
  if (!allowedRoles.includes(role)) {
    return <Navigate to={roleRoutes[role] || "/profile"} replace />;
  }

  return children;
};

export default ProtectedRoute;
