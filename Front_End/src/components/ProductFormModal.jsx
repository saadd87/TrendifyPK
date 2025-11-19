import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const ProductFormModal = ({ show, onClose = () => { }, productProp = {} }) => {
  const [storeList, setStoreList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);

  const [product, setProduct] = useState({
    storeId: "",
    categoryId: "",
    productName: "",
    description: "",
    price: "",
    oldPrice: "",
    stockQuantity: "",
    specifications: [{ specName: "", specValue: "" }],
    imageUrls: [],
    featuredCheck: false,
    trendingCheck: false,
    discountPercentage: "",
    discountAmount: "",
    startDate: "",
    endDate: ""
  });

  useEffect(() => {
    if (productProp?.ProductId) {
      setProduct({
        productId: productProp.ProductId,
        storeId: productProp.StoreId || "",
        categoryId: productProp.CategoryId || "",
        productName: productProp.ProductName || "",
        description: productProp.Description || "",
        price: productProp.Price || "",
        oldPrice: productProp.OldPrice || "",
        stockQuantity: productProp.StockQuantity || "",
        specifications: Array.isArray(productProp.Specifications)
          ? productProp.Specifications
          : typeof productProp.Specifications === "string"
            ? parseSpecifications(productProp.Specifications)
            : [{ specName: "", specValue: "" }],
        imageUrls: Array.isArray(productProp.ImageUrl)
          ? productProp.ImageUrl
          : typeof productProp.ImageUrl === "string"
            ? productProp.ImageUrl.split(',').map(url => url.trim())
            : [],
        featuredCheck: productProp.IsFeatured || false,
        trendingCheck: productProp.IsTrending || false,
        discountPercentage: productProp.DiscountPercentage || "",
        discountAmount: productProp.DiscountAmount || "",
        startDate: productProp.StartDate || "",
        endDate: productProp.EndDate || ""
      });
    }
  }, [productProp]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/store/getAllStores").then((res) => setStoreList(res.data));
    axios.get("http://localhost:5000/api/category/getAllCategories").then((res) => setCategoryList(res.data));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const parseSpecifications = (specStr) => {
    return specStr.split(',').map(pair => {
      const [name, value] = pair.split(':').map(s => s.trim());
      return { specName: name, specValue: value };
    });
  };

  const handleSpecChange = (index, field, value) => {
    const specs = [...product.specifications];
    specs[index][field] = value;
    setProduct({ ...product, specifications: specs });
  };

  const handleAddSpec = () => {
    setProduct({
      ...product,
      specifications: [...product.specifications, { specName: "", specValue: "" }],
    });
  };

  // const handleImageChange = (e) => {
  //   const files = Array.from(e.target.files);
  //   const urls = files.map(file => URL.createObjectURL(file));
  //   setProduct({ ...product, imageUrls: [...product.imageUrls, ...urls] });
  // };
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    const newImageUrls = files.map(file => URL.createObjectURL(file));

    setProduct(prev => ({
      ...prev,
      imageUrls: [...(prev.imageUrls || []), ...newImageUrls],
      imageFiles: [...(prev.imageFiles || []), ...files],
    }));
  };



  // const handleSubmit = async () => {
  //   try {
  //     const payload = {
  //       ...product,
  //       specifications: product.specifications.map(s => `${s.specName}:${s.specValue}`).join(","),
  //       imageUrls: product.imageUrls.join(","),
  //     };
  //     console.log('Req Payload', payload);
  //     const response = await axios.post("http://localhost:5000/api/product/create", payload);
  //     if (response.status === 200) {
  //       alert("Product created successfully");
  //       onClose();
  //     }
  //   } catch (err) {
  //     alert("Error saving product");
  //     console.error(err);
  //   }
  // };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("productId", product.productId);
      formData.append("storeId", product.storeId);
      formData.append("categoryId", product.categoryId);
      formData.append("productName", product.productName);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("oldPrice", product.oldPrice || "");
      formData.append("stockQuantity", product.stockQuantity);
      formData.append("discountPercentage", product.discountPercentage || "");
      formData.append("discountAmount", product.discountAmount || "");
      formData.append("startDate", product.startDate || "");
      formData.append("endDate", product.endDate || "");
      formData.append("featuredCheck", product.featuredCheck);
      formData.append("trendingCheck", product.trendingCheck);

      // Convert specifications to JSON string
      formData.append("specifications", JSON.stringify(product.specifications));

      //const formData = new FormData();
      console.log('image files', product.imageFiles)
      console.log('image imageUrls', product.imageUrls)
      // Append image files for new uploads
      if (product.imageFiles && product.imageFiles.length > 0) {
        product.imageFiles.forEach((file) => {
          console.log('image files', true)
          formData.append("images", file);
        });
      }

      // Append image URLs for existing images (Update scenario)
      if (product.imageUrls && Array.isArray(product.imageUrls)) {
        product.imageUrls.forEach((url) => {
          console.log('image imageUrls', true)
          formData.append("imageUrls", url); // Key name should match what your backend expects
        });
      }


      const response = await axios.post("http://localhost:5000/api/product/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200) {
        alert("Product created successfully");
        onClose();
      }
    } catch (err) {
      alert("Error saving product");
      console.error("Submit Error:", err);
    }
  };

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{product.productId ? "Edit Product" : "Add Product"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Store</Form.Label>
                <Form.Control as="select" name="storeId" value={product.storeId} onChange={handleChange}>
                  <option value="">Select Store</option>
                  {storeList.map((s) => (
                    <option key={s.StoreId} value={s.StoreId}>{s.StoreName}</option>
                  ))}
                </Form.Control>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Control as="select" name="categoryId" value={product.categoryId} onChange={handleChange}>
                  <option value="">Select Category</option>
                  {categoryList.map((c) => (
                    <option key={c.Id} value={c.Id}>{c.Name}</option>
                  ))}
                </Form.Control>
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group>
                <Form.Label>Product Name</Form.Label>
                <Form.Control name="productName" value={product.productName} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group>
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" name="description" value={product.description} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Price</Form.Label>
                <Form.Control name="price" value={product.price} onChange={handleChange} type="number" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Old Price</Form.Label>
                <Form.Control name="oldPrice" value={product.oldPrice} onChange={handleChange} type="number" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Stock Quantity</Form.Label>
                <Form.Control name="stockQuantity" value={product.stockQuantity} onChange={handleChange} type="number" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Start Date</Form.Label>
                <Form.Control name="startDate" value={product.startDate} onChange={handleChange} type="date" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>End Date</Form.Label>
                <Form.Control name="endDate" value={product.endDate} onChange={handleChange} type="date" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Discount %</Form.Label>
                <Form.Control name="discountPercentage" value={product.discountPercentage} onChange={handleChange} type="number" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Discount Amount</Form.Label>
                <Form.Control name="discountAmount" value={product.discountAmount} onChange={handleChange} type="number" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Check label="Featured" name="featuredCheck" checked={product.featuredCheck} onChange={handleChange} />
            </Col>
            <Col md={6}>
              <Form.Check label="Trending" name="trendingCheck" checked={product.trendingCheck} onChange={handleChange} />
            </Col>

            <Col md={12} className="mb-3">
              <Form.Label>Specifications</Form.Label>
              {product.specifications.map((spec, index) => (
                <Row key={index} className="mb-2">
                  <Col><Form.Control placeholder="Name" value={spec.specName} onChange={(e) => handleSpecChange(index, "specName", e.target.value)} /></Col>
                  <Col><Form.Control placeholder="Value" value={spec.specValue} onChange={(e) => handleSpecChange(index, "specValue", e.target.value)} /></Col>
                </Row>
              ))}
              <Button variant="link" onClick={handleAddSpec}>+ Add Spec</Button>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Upload Images</Form.Label>
                <Form.Control type="file" multiple onChange={handleImageChange} />
              </Form.Group>
              <div className="d-flex flex-wrap mt-2">
                {product.imageUrls.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt="preview"
                    style={{ width: 80, height: 80, objectFit: "cover", marginRight: 5 }}
                    onError={(e) => {
                      console.warn("Broken image:", url);
                      e.target.style.display = "none"; // hide broken images
                    }}
                  />


                ))}
              </div>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>{product.productId ? "Update" : "Save"}</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProductFormModal;
