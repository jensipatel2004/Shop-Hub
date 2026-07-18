import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar/AdminSidebar";
import api from "../services/api";

import "./Categories.css";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
  });

  // ---------------- FETCH ----------------
  const fetchCategories = async () => {
    try {
      const res = await api.get("products/categories/");
      setCategories(res.data);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ---------------- INPUT ----------------
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ---------------- CREATE / UPDATE ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        
        await api.patch(`products/categories/${editingId}/`, formData);
      } else {
        
        await api.post("products/categories/", formData);
      }

      
      setFormData({
        name: "",
      });

      setEditingId(null);

      
      fetchCategories();
    } catch (err) {
      console.log("Server Error:", err.response?.data);
    }
  };

  // ---------------- DELETE ----------------
  const deleteCategory = async (id) => {
    try {
      await api.delete(`products/categories/${id}/`);
      fetchCategories();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  // ---------------- EDIT ----------------
  const editCategory = (category) => {
    setFormData({
      name: category.name,
    });

    setEditingId(category.id);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Categories Management</h1>

        
        <form className="category-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? "Update Category" : "Add Category"}
          </button>
        </form>

        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.length > 0 ? (
              categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.id}</td>
                  <td>{category.name}</td>

                  <td>
                    <button
                      type="button"
                      className="update-btn"
                      onClick={() => editCategory(category)}
                    >
                      Update
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => deleteCategory(category.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No Categories Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Categories;

