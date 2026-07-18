import { useEffect, useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Searchbar from "../components/Searchbar/Searchbar";
import ProductCard from "../components/ProductCard/ProductCard";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Loader/Loader";

import api from "../services/api";

import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  useEffect(() => {
    fetchProducts();
  }, []);

  // Get all products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get("products/");

      console.log("Products API Success:", response.data);

      setProducts(response.data);
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("URL:", error.config?.url);
      console.log("Response:", error.response?.data);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Search product
  const searchProduct = async () => {
    try {
      setLoading(true);

      if (keyword.trim() === "") {
        fetchProducts();
        return;
      }

      const response = await api.get(
        `products/search/?keyword=${keyword}`
      );

      setProducts(response.data);

      setCurrentPage(1);
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("URL:", error.config?.url);
      console.log("Response:", error.response?.data);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Pagination
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  const currentProducts = products.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <>
      <Navbar />

      <Hero />

      <div className="container">
        <Searchbar
          keyword={keyword}
          setKeyword={setKeyword}
          searchProduct={searchProduct}
        />

        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="product-grid">
              {currentProducts.map((product) => (
                <ProductCard className="product-card"
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

            {totalPages > 1 && (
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
            )}
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Home;