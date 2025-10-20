import Swal from "sweetalert2";

export const handleProtectedAction = (action, navigate) => {
  const token = localStorage.getItem("token");
  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please login first to continue.",
      confirmButtonText: "Go to Login",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login");
      }
    });
  } else {
    action();
  }
};
