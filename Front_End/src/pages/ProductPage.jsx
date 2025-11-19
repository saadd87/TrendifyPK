import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/products/ProductCard';
import Filters from '../components/products/Filters';
import Pagination from '../components/products/Pagination';
import LoadingSpinner from '../components/products/LoadingSpinner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategories]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const categoryId = selectedCategories.length > 0 ? selectedCategories[0] : null;
      const res = await axios.post(`http://localhost:5000/api/home/all-products?page=${currentPage}&pageSize=${productsPerPage}&categoryId=${categoryId || ''}`);
      setProducts(res.data.data);
      setFilteredProducts(res.data.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
    setLoading(false);
  };

  const handleCategoryChange = (category) => {
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((cat) => cat !== category)
      : [...selectedCategories, category];

    setSelectedCategories(updatedCategories);
    setCurrentPage(1);
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <>
      <Header />
      <div className="container-fluid px-3 w-screen max-[400px]:w-screen">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="row">
            {/* Filters Section */}
            <div className="col-12 col-md-3 mb-3 mt-4">
              <Filters
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
              />
            </div>

            {/* Products Grid Section */}
            <div className="col-12 col-md-9">
              <div className="row">
                {currentProducts.map((product) => (
                  <div key={product.ProductId} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                totalProducts={filteredProducts.length}
                productsPerPage={productsPerPage}
                paginate={paginate}
                currentPage={currentPage}
              />
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default ProductPage;
