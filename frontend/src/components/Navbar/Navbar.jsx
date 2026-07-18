import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("access");

  const role = localStorage.getItem("role");
  

const username = localStorage.getItem("username");

const isAdmin = role === "admin";


  const logout = () => {

  localStorage.clear();

  navigate("/");

};

  return (
    <nav className="navbar">
      
      <div className="logo">
        <Link to="/">ShopHub</Link>
      </div>

      <ul className="nav-links">

        
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
              <Link to="/cart">Cart</Link>
            </li>

            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>

            <li>
              <Link to="/orders">Orders</Link>
            </li>

        
        {token && (
          <>

            <li>
              <Link to="/profile">
                Profile ({username})
              </Link>
            </li>
          </>
        )}

        
        <li>
  <Link to="/admin/dashboard">
    Admin Panel
  </Link>
</li>

        
        {!token ? (
          <>
            <li>
              <Link to="/login" className="login-btn">Login</Link>
            </li>

            <li>
              <Link to="/register" className="register-btn">Register</Link>
            </li>
          </>
        ) : (
          <li>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;