import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    product_name: "",
    product_brand: "",
    product_description: "",
    product_price: "",
    product_category: "",
    product_stock_quantity: "",
    product_release_date: "",
    product_available: false,
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Add length validation for different fields
    switch(name) {
      case 'product_name':
      case 'product_brand':
        if (value.length > 255) {
          alert(`${name.replace('product_', '').charAt(0).toUpperCase() + name.replace('product_', '').slice(1)} cannot exceed 255 characters`);
          return;
        }
        break;
      case 'product_description':
        if (value.length > 255) {
          alert('Description cannot exceed 255 characters');
          return;
        }
        break;
      case 'product_category':
        if (value.length > 255) {
          alert('Category cannot exceed 255 characters');
          return;
        }
        break;
    }
    
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if filename is too long
      if (file.name.length > 255) {
        alert('Image filename is too long. Please rename the file to be shorter than 255 characters.');
        return;
      }
      setImage(file);
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();
    
    // Final validation before submit
    if (product.product_name.length > 255) {
      alert('Product name is too long');
      return;
    }
    if (product.product_brand.length > 255) {
      alert('Product brand is too long');
      return;
    }
    if (product.product_description.length > 255) {
      alert('Product description is too long');
      return;
    }
    
    const formData = new FormData();
    formData.append("product_image", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    axios
      .post("http://localhost:8080/api/product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log("Product added successfully:", response.data);
        alert("Product added successfully");
        // Reset form
        setProduct({
          product_name: "",
          product_brand: "",
          product_description: "",
          product_price: "",
          product_category: "",
          product_stock_quantity: "",
          product_release_date: "",
          product_available: false,
        });
        setImage(null);
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = '';
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        if (error.response) {
          console.error("Error response:", error.response.data);
          alert(`Error adding product: ${error.response.data}`);
        } else {
          alert("Error adding product");
        }
      });
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="row g-3 pt-5" onSubmit={submitHandler}>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Name ({product.product_name?.length || 0}/255)</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              onChange={handleInputChange}
              value={product.product_name}
              name="product_name"
              maxLength="255"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Brand ({product.product_brand?.length || 0}/255)</h6>
            </label>
            <input
              type="text"
              name="product_brand"
              className="form-control"
              placeholder="Enter your Brand"
              value={product.product_brand}
              onChange={handleInputChange}
              maxLength="255"
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">
              <h6>Description ({product.product_description?.length || 0}/255)</h6>
            </label>
            <textarea
              className="form-control"
              placeholder="Add product description"
              value={product.product_description}
              name="product_description"
              onChange={handleInputChange}
              maxLength="255"
              rows="3"
              required
            />
          </div>
          <div className="col-5">
            <label className="form-label">
              <h6>Price</h6>
            </label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="Eg: 1000"
              onChange={handleInputChange}
              value={product.product_price}
              name="product_price"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Category</h6>
            </label>
            <select
              className="form-select"
              value={product.product_category}
              onChange={handleInputChange}
              name="product_category"
              required
            >
              <option value="">Select category</option>
              <option value="Laptop">Laptop</option>
              <option value="Headphone">Headphone</option>
              <option value="Mobile">Mobile</option>
              <option value="Electronics">Electronics</option>
              <option value="Toys">Toys</option>
              <option value="Fashion">Fashion</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Stock Quantity</h6>
            </label>
            <input
              type="number"
              className="form-control"
              placeholder="Stock Remaining"
              onChange={handleInputChange}
              value={product.product_stock_quantity}
              name="product_stock_quantity"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Release Date</h6>
            </label>
            <input
              type="date"
              className="form-control"
              value={product.product_release_date}
              name="product_release_date"
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Image</h6>
            </label>
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              required
            />
          </div>
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="product_available"
                id="gridCheck"
                checked={product.product_available}
                onChange={(e) =>
                  setProduct({ ...product, product_available: e.target.checked })
                }
              />
              <label className="form-check-label">Product Available</label>
            </div>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;