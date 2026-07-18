import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./AllProducts.css";
import { Link } from "react-router-dom";

function AllProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("products/");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("products/categories/");
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredProducts = selectedCategory
    ? products.filter(
        (p) => p.category === Number(selectedCategory)
      )
    : products;

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1); // Reset page when category changes
  };

  return (
    <>
      <Navbar />

      <div className="all-products-page">
        <h1>All Products</h1>

        <div className="category-buttons">
          <button onClick={() => handleCategoryChange("")}>
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() =>
                handleCategoryChange(category.id)
              }
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {currentProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={
                  product.image
                    ? product.image.startsWith("http")
                      ? product.image
                      : `http://127.0.0.1:8000${product.image}`
                    : ""
                }
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <h4>₹ {product.price}</h4>

              <Link to={`/product/${product.id}`}>
                <button>View Details</button>
              </Link>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(currentPage - 1)
            }
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={
                currentPage === index + 1
                  ? "active-page"
                  : ""
              }
              onClick={() =>
                setCurrentPage(index + 1)
              }
            >
              {index + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage(currentPage + 1)
            }
          >
            Next
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default AllProducts;