import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "accounts/login/",
        formData
      );

      console.log("LOGIN RESPONSE:", response.data);

      
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      
      localStorage.setItem(
        "username",
        response.data.user.username
      );

      localStorage.setItem(
        "email",
        response.data.user.email
      );

      
      localStorage.setItem(
        "role",
        response.data.user.role
      );

      const redirect =
  localStorage.getItem("redirect");

if (redirect) {

  localStorage.removeItem("redirect");

  navigate(redirect);

}
else if (
  response.data.user.role === "admin"
) {

  navigate("/admin/dashboard");

}
else {

  navigate("/");

}

      toast.success("Login successful");

    } catch (error) {
      console.log(error);
      toast.error("Invalid username or password");
    }
  };

  return (
    <div className="auth-container">
    <form className="auth-form" onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <button type="submit">Login</button>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </form>
    </div>
  );
}

export default Login;