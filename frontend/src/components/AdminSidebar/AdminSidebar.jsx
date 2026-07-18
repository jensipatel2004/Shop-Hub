import "./AdminSidebar.css";
import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div className="sidebar">

      <h2>Admin Panel</h2>

      <Link to="/admin/dashboard">Dashboard</Link>

      <Link to="/admin/users">Users</Link>

      <Link to="/admin/products">Products</Link>

      <Link to="/admin/categories">Categories</Link>

      <Link to="/admin/orders">Orders</Link>

    </div>
  );
}

export default AdminSidebar;