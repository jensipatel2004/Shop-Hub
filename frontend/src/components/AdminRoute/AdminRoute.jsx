import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const token = localStorage.getItem("access");

  const role = localStorage.getItem("role");

  if (!token) {

    localStorage.setItem(
      "redirect",
      "/admin/dashboard"
    );

    return <Navigate to="/login" />;

  }

  return role === "admin"
    ? children
    : <Navigate to="/" />;

}

export default AdminRoute;