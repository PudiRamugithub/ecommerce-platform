// UpdatedCart.jsx
import React, { useContext, useState, useEffect } from "react";
import AppContext from "../Context/Context";
import CheckoutForm from "./CheckoutForm";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  useEffect(() => {
    const fetchImagesAndUpdateCart = async () => {
      console.log("Cart", cart);
      try {
        const response = await fetch("http://localhost:8080/api/products");
        const products = await response.json();
        const backendProductIds = products.map((product) => product.product_id);

        const updatedCartItems = cart.filter((item) => backendProductIds.includes(item.product_id));
        const cartItemsWithImages = await Promise.all(
          updatedCartItems.map(async (item) => {
            try {
              const response = await fetch(
                `http://localhost:8080/api/product/${item.product_id}/image`,
                { 
                  method: 'GET',
                  headers: {
                    'Content-Type': 'application/json',
                  }
                }
              );
              
              if (response.ok) {
                const imageBlob = await response.blob();
                const imageUrl = URL.createObjectURL(imageBlob);
                return { ...item, imageUrl };
              } else {
                console.error("Error fetching image for product:", item.product_id);
                return { ...item, imageUrl: "placeholder-image-url" };
              }
            } catch (error) {
              console.error("Error fetching image:", error);
              return { ...item, imageUrl: "placeholder-image-url" };
            }
          })
        );
        
        console.log("cart", cart);
        setCartItems(cartItemsWithImages);
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    if (cart.length) {
      fetchImagesAndUpdateCart();
    }
  }, [cart]);

  useEffect(() => {
    const total = cartItems.reduce(
      (acc, item) => acc + item.product_price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);

  const handleIncreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) => {
      if (item.product_id === itemId) {
        if (item.quantity < item.product_stock_quantity) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          alert("Cannot add more than available stock");
        }
      }
      return item;
    });
    setCartItems(newCartItems);
  };

  const handleDecreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) =>
      item.product_id === itemId
        ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
        : item
    );
    setCartItems(newCartItems);
  };

  const handleRemoveFromCart = (itemId) => {
    removeFromCart(itemId);
    const newCartItems = cartItems.filter((item) => item.product_id !== itemId);
    setCartItems(newCartItems);
  };

  const handleOrderSuccess = (orderResponse) => {
    console.log("Order placed successfully:", orderResponse);
    alert(`Order placed successfully! Order ID: ${orderResponse.orderId}`);
    setShowCheckoutModal(false);
    // Optionally redirect to order confirmation page
  };

  return (
    <div className="cart-container">
      <div className="shopping-cart">
        <div className="title">Shopping Bag</div>
        {cartItems.length === 0 ? (
          <div className="empty" style={{ textAlign: "left", padding: "2rem" }}>
            <h4>Your cart is empty</h4>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <li key={item.product_id} className="cart-item">
                <div
                  className="item"
                  style={{ display: "flex", alignContent: "center" }}
                >
                  <div>
                    <img
                      src={item.imageUrl}
                      alt={item.product_name}
                      className="cart-item-image"
                    />
                  </div>
                  <div className="description">
                    <span>{item.product_brand}</span>
                    <span>{item.product_name}</span>
                  </div>

                  <div className="quantity">
                    <button
                      className="plus-btn"
                      type="button"
                      name="button"
                      onClick={() => handleIncreaseQuantity(item.product_id)}
                    >
                      <i className="bi bi-plus-square-fill"></i>
                    </button>
                    <input
                      type="button"
                      name="name"
                      value={item.quantity}
                      readOnly
                    />
                    <button
                      className="minus-btn"
                      type="button"
                      name="button"
                      onClick={() => handleDecreaseQuantity(item.product_id)}
                    >
                      <i className="bi bi-dash-square-fill"></i>
                    </button>
                  </div>

                  <div className="total-price" style={{ textAlign: "center" }}>
                    ${(item.product_price * item.quantity).toFixed(2)}
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveFromCart(item.product_id)}
                  >
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </li>
            ))}
            <div className="total">Total: ${totalPrice.toFixed(2)}</div>
            <button
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={() => setShowCheckoutModal(true)}
            >
              Checkout
            </button>
          </>
        )}
      </div>
      
      <CheckoutForm
        show={showCheckoutModal}
        handleClose={() => setShowCheckoutModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
};

export default Cart;