import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/DashboardHeader";
import Footer from "../components/Footer";
import ProductSearchBar from "../components/ProductSearchBar";
import ProductList from "../components/ProductList";
import ProductFormModal from "../components/ProductFormModal";
import ConfirmationModal from "../components/ConfirmationModal";
import SuccessPopup from "../components/SuccessPopup";
import SmartPhone from "../assets/smartphone.jpg"
import Laptop from "../assets/laptop.jpg"
import axios from "axios";

const ProductManagementPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.post("http://localhost:5000/api/home/all-products", {
          page: 1,
          pageSize: 4
        });
        setProducts(Array.isArray(response.data.data) ? response.data.data : []);


      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);
  const [modalProduct, setModalProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [popupMessage, setPopupMessage] = useState("");

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleSearch = (term) => {
    const filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(term.toLowerCase()) ||
        product.brand.toLowerCase().includes(term.toLowerCase())
    );
    setProducts(filteredProducts);
  };

  const handleAddProduct = () => {
    setModalProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (id) => {
    const product = products.find((p) => p.ProductId === id);

    console.log('res', product)
    setModalProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = (id) => {
    setConfirmation({
      title: "Confirm Delete",
      message: "Are you sure you want to delete this product?",
      onConfirm: async () => {
        try {
          await axios.delete(`http://localhost:5000/api/product/delete/${id}`); // 🔁 Replace with your actual API URL
          setProducts((prev) => prev.filter((p) => p.ProductId !== id));
          setPopupMessage("Product deleted successfully.");
        } catch (error) {
          console.error("Delete failed:", error);
          setPopupMessage("Failed to delete product.");
        } finally {
          setConfirmation(null);
        }
      },
      onCancel: () => setConfirmation(null),
    });
  };

  const handleSaveProduct = (product) => {
    if (product.id) {
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === product.id ? { ...p, ...product } : p
        )
      );
      setPopupMessage("Product updated successfully.");
    } else {
      setProducts((prevProducts) => [
        ...prevProducts,
        { ...product, id: Date.now(), isAlibabaProduct: !!product.alibabaId },
      ]);
      setPopupMessage("Product added successfully.");
    }
    setShowModal(false);
  };

  const mockAlibabaIntegration = () => {
    const newAlibabaProduct = {
      id: Date.now(),
      name: "Alibaba Mock Product",
      price: 500,
      stock: 100,
      category: "Alibaba Products",
      description: "Mock product from Alibaba.",
      brand: "Alibaba Brand",
      images: ["/alibaba-mock-image.png"],
      alibabaId: `ALB-${Date.now()}`,
      isAlibabaProduct: true,
    };
    setProducts((prevProducts) => [...prevProducts, newAlibabaProduct]);
    setPopupMessage("Alibaba product added successfully.");
  };

  return (
    <div className="w-screen h-screen flex">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <div className="p-4 bg-white lg:p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Product Management
          </h1>
          <ProductSearchBar onSearch={handleSearch} />
          <div className="flex flex-wrap gap-4 mb-4">
            <button
              onClick={handleAddProduct}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md shadow-md"
            >
              <i className="fas fa-plus"></i> Add Product
            </button>
            <button
              onClick={mockAlibabaIntegration}
              className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md shadow-md"
            >
              <i className="fas fa-box"></i> Add Alibaba Product
            </button>
          </div>
          <ProductList
            products={products}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />
        </div>
        <Footer />
      </div>
      <ProductFormModal
        show={showModal}
        product={modalProduct || {}}
        productProp={modalProduct || {}}
        onSave={handleSaveProduct}
        onClose={() => setShowModal(false)}
      />

      {confirmation && <ConfirmationModal {...confirmation} />}
      {popupMessage && (
        <SuccessPopup
          message={popupMessage}
          onClose={() => setPopupMessage("")}
        />
      )}
    </div>
  );
};

export default ProductManagementPage;
