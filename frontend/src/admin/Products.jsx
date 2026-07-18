import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar/AdminSidebar";
import api from "../services/api";

import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
    category: "",
  });

  // ---------------- FETCH ----------------
  const fetchProducts = async () => {
    try {
      const res = await api.get("products/");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0],
    });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const form = new FormData();

      form.append("name", formData.name);
      form.append("description", formData.description);
      form.append("price", formData.price);
      form.append("stock", formData.stock);
      form.append("category", formData.category);

      
      if (formData.image) {
        form.append("image", formData.image);
      }

      if (editingId) {
        await api.patch(`products/${editingId}/`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("products/create/", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      
      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
        image: null,
        category: "",
      });

      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.log("SERVER ERROR:", err.response?.data);
    }
  };

  
  const deleteProduct = async (id) => {
    try {
      await api.delete(`products/${id}/`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  
  const editProduct = (p) => {
    setFormData({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      image: null,
      category: p.category?.id || p.category,
    });

    setEditingId(p.id);
  };

  
  const getImage = (img) => {
    if (!img) return "";
    if (img.startsWith("http")) return img;
    return `http://127.0.0.1:8000${img}`;
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Products Management</h1>

        
        <form className="product-form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
          />

          <input
            name="stock"
            type="number"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
          />

          <input type="file" onChange={handleImageChange} />

          <input
            name="category"
            placeholder="Category ID"
            value={formData.category}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <button type="submit">
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>

        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>

                <td>
                  <img
                    src={getImage(p.image)}
                    alt=""
                    width="60"
                    height="60"
                  />
                </td>

                <td>{p.name}</td>
                <td>₹ {p.price}</td>
                <td>{p.stock}</td>

                <td>
                  <button className="update-btn" onClick={() => editProduct(p)}>Update</button>

                  <button className="delete-btn" onClick={() => deleteProduct(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;