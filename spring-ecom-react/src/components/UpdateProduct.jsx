import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [image, setImage] = useState();
  const [updateProduct, setUpdateProduct] = useState({
    product_id: null,
    product_name: "",
    product_description: "",
    product_brand: "",
    product_price: "",
    product_category: "",
    product_release_date: "",
    product_available: false,
    product_stock_quantity: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/product/${id}`
        );

        setProduct(response.data);
      
        const responseImage = await axios.get(
          `http://localhost:8080/api/product/${id}/image`,
          { responseType: "blob" }
        );
        const imageFile = await convertUrlToFile(responseImage.data, response.data.image_name);
        setImage(imageFile);     
        setUpdateProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    console.log("image Updated", image);
  }, [image]);

  const convertUrlToFile = async (blobData, fileName) => {
    const file = new File([blobData], fileName, { type: blobData.type });
    return file;
  }
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("images", image);
    console.log("product", updateProduct);
    
    const updatedProduct = new FormData();
    updatedProduct.append("product_image", image);
    updatedProduct.append(
      "product",
      new Blob([JSON.stringify(updateProduct)], { type: "application/json" })
    );

    console.log("formData : ", updatedProduct);
    
    try {
      const response = await axios.put(
        `http://localhost:8080/api/product/update/${id}`, 
        updatedProduct, 
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Product updated successfully:", response.data);
      alert("Product updated successfully!");
      navigate(`/product/${id}`);
    } catch (error) {
      console.error("Error updating product:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
        alert(`Failed to update product: ${error.response.data}`);
      } else {
        alert("Failed to update product. Please try again.");
      }
    }
  };
 
  const handleChange = (e) => {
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
    
    setUpdateProduct({
      ...updateProduct,
      [name]: value,
    });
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

  // Format date for input field (YYYY-MM-DD)
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="update-product-container">
      <div className="center-container" style={{marginTop:"7rem"}}>
        <h1>Update Product</h1>
        <form className="row g-3 pt-1" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Name ({updateProduct.product_name?.length || 0}/255)</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder={product.product_name}
              value={updateProduct.product_name}
              onChange={handleChange}
              name="product_name"
              maxLength="255"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Brand ({updateProduct.product_brand?.length || 0}/255)</h6>
            </label>
            <input
              type="text"
              name="product_brand"
              className="form-control"
              placeholder={product.product_brand}
              value={updateProduct.product_brand}
              onChange={handleChange}
              maxLength="255"
            />
          </div>
          <div className="col-12">
            <label className="form-label">
              <h6>Description ({updateProduct.product_description?.length || 0}/255)</h6>
            </label>
            <textarea
              className="form-control"
              placeholder={product.product_description}
              name="product_description"
              onChange={handleChange}
              value={updateProduct.product_description}
              maxLength="255"
              rows="3"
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
              onChange={handleChange}
              value={updateProduct.product_price}
              placeholder={product.product_price}
              name="product_price"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Category</h6>
            </label>
            <select
              className="form-select"
              value={updateProduct.product_category}
              onChange={handleChange}
              name="product_category"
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
              onChange={handleChange}
              placeholder={product.product_stock_quantity}
              value={updateProduct.product_stock_quantity}
              name="product_stock_quantity"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Release Date</h6>
            </label>
            <input
              type="date"
              className="form-control"
              value={formatDateForInput(updateProduct.product_release_date)}
              name="product_release_date"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Image</h6>
            </label>
            <img
              src={image ? URL.createObjectURL(image) : "Image unavailable"}
              alt={product.image_name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                padding: "5px",
                margin: "0",
              }}
            />
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
            />
          </div>
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="product_available"
                id="gridCheck"
                checked={updateProduct.product_available}
                onChange={(e) =>
                  setUpdateProduct({ ...updateProduct, product_available: e.target.checked })
                }
              />
              <label className="form-check-label">Product Available</label>
            </div>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;