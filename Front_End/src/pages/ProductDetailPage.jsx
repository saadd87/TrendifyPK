import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductImageGallery from "../components/ProductImageGallery";
import ProductInfo from "../components/ProductInfo";
import DeliveryDetails from "../components/DeliveryDetails";
import ProductSpecifications from "../components/ProductSpecifications";
import ProductReviews from "../components/ProductReviews";
import RelatedProducts from "../components/RelatedProducts";

const parseSpecifications = (specString) => {
  if (!specString || typeof specString !== 'string') return [];

  return specString.split(',').map(item => {
    const [key, value] = item.split(':');
    return {
      key: key?.trim() || '',
      value: value?.trim() || ''
    };
  });
};


const ProductDetailPage = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/product/get-product-by-id/${productId}`);


        const productData = res.data.data[0];
        productData.specifications = parseSpecifications(productData.Specifications); // 👈 Parse here

        setProduct(res.data.data[0]);
        console.log("Product data", res.data);
        // Optional: Fetch related products (you can adjust API route)
        const relatedRes = await axios.post("http://localhost:5000/api/home/all-products", {
          page: 1,
          pageSize: 4,
          categoryId: res.data.CategoryId,
        });
        setRelatedProducts(relatedRes.data.data.filter(p => p.ProductId !== parseInt(productId)));
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [productId]);

  if (!product) return <p className="text-center mt-10">Loading product...</p>;

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image Gallery */}
          <div>
            <ProductImageGallery images={(product.ImageUrl || "").split(',').map(url => url.trim())} />

            {/* Store Name */}
            <div className="text-center mt-4">
              <Link
                to={`/store/${product.StoreId}`}
                className="text-emerald-600 font-bold text-lg underline hover:text-emerald-800"
              >
                {product.StoreName}
              </Link>
            </div>
          </div>

          {/* Product Info & Delivery */}
          <div className="flex flex-col space-y-6">
            <ProductInfo
              product={{
                id: product.ProductId,
                title: product.ProductName,
                price: product.OriginalPrice,
                discountedPrice: product.CurrentPrice,
                description: product.Description,
              }}
            />
            <DeliveryDetails
              details={{
                charges: "PKR 200", // hardcoded or fetch from API
                time: "2-4 days",
                region: "Pakistan-wide",
              }}
            />
          </div>
        </div>

        {/* Specifications */}
        <ProductSpecifications specifications={product.specifications} />


        {/* Reviews */}
        <ProductReviews reviews={[]} /> {/* Replace with real reviews if available */}

        {/* Related Products */}
        <div className="mt-12">
          <RelatedProducts products={relatedProducts.map(p => ({
            id: p.ProductId,
            title: p.ProductName,
            price: p.CurrentPrice,
            image: `${p.ImageUrl?.split(',')[0]?.trim() || ''}`
          }))} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductDetailPage;
