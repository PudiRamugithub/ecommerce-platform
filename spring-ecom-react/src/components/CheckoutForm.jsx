// CheckoutForm.jsx
import React, { useState, useContext } from 'react';
import AppContext from '../Context/Context';

const CheckoutForm = ({ show, handleClose, cartItems, totalPrice, onOrderSuccess }) => {
  const { clearCart } = useContext(AppContext);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderResponse, setOrderResponse] = useState(null);
  
  const [customerDetails, setCustomerDetails] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States'
  });
  
  const [paymentDetails, setPaymentDetails] = useState({
    paymentMethod: 'CREDIT_CARD',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: ''
  });
  
  const [orderNotes, setOrderNotes] = useState('');
  
  const handleCustomerDetailsChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handlePaymentDetailsChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const validateCustomerDetails = () => {
    const required = ['customerName', 'customerEmail', 'customerPhone', 'shippingAddress', 'city', 'state', 'postalCode'];
    return required.every(field => customerDetails[field].trim() !== '');
  };
  
  const validatePaymentDetails = () => {
    if (paymentDetails.paymentMethod === 'CASH_ON_DELIVERY' || paymentDetails.paymentMethod === 'UPI') {
      return true;
    }
    return paymentDetails.cardNumber && paymentDetails.expiryDate && 
           paymentDetails.cvv && paymentDetails.cardHolderName;
  };
  
  const handleNext = () => {
    if (currentStep === 1 && !validateCustomerDetails()) {
      setError('Please fill in all required customer details.');
      return;
    }
    setError('');
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };
  
  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };
  
  const calculateTotals = () => {
    const subtotal = totalPrice;
    const taxRate = 0.08; // 8% tax
    const taxAmount = subtotal * taxRate;
    const shippingCost = subtotal >= 100 ? 0 : 10;
    const finalAmount = subtotal + taxAmount + shippingCost;
    
    return {
      subtotal: subtotal.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      shippingCost: shippingCost.toFixed(2),
      finalAmount: finalAmount.toFixed(2)
    };
  };
  
  const handleSubmitOrder = async () => {
    if (!validatePaymentDetails()) {
      setError('Please fill in all required payment details.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const checkoutRequest = {
        customerDetails,
        cartItems: cartItems.map(item => ({
          productId: item.product_id,
          quantity: item.quantity,
          unitPrice: item.product_price
        })),
        paymentDetails,
        orderNotes
      };
      
      const response = await fetch('http://localhost:8080/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(checkoutRequest)
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrderResponse(data);
        setCurrentStep(4); // Success step
        clearCart();
        
        if (onOrderSuccess) {
          onOrderSuccess(data);
        }
      } else {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to process order');
      }
      
    } catch (error) {
      console.error('Checkout error:', error);
      setError(error.message || 'Failed to process order. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const resetForm = () => {
    setCurrentStep(1);
    setError('');
    setOrderResponse(null);
    setCustomerDetails({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      shippingAddress: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States'
    });
    setPaymentDetails({
      paymentMethod: 'CREDIT_CARD',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardHolderName: ''
    });
    setOrderNotes('');
  };
  
  const handleModalClose = () => {
    resetForm();
    handleClose();
  };
  
  const totals = calculateTotals();
  
  if (!show) return null;
  
  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content" style={{ background: 'var(--body_background)', border: 'none', borderRadius: '16px' }}>
          <div className="modal-header" style={{ background: 'var(--search_result-bg)', borderBottom: '2px solid var(--hr_line_card)' }}>
            <h5 className="modal-title" style={{ color: 'var(--para-clr)' }}>
              Checkout - Step {currentStep} of 3
              {currentStep === 4 && ' - Order Confirmed!'}
            </h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={handleModalClose}
            ></button>
          </div>
          
          <div className="modal-body" style={{ color: 'var(--para-clr)', padding: '2rem' }}>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            
            {/* Progress Bar */}
            <div className="progress mb-4" style={{ height: '8px' }}>
              <div 
                className="progress-bar bg-primary" 
                style={{ width: `${(currentStep / 4) * 100}%` }}
              ></div>
            </div>
            
            {/* Step 1: Customer Details */}
            {currentStep === 1 && (
              <div className="customer-details">
                <h5 className="mb-3">Shipping Information</h5>
                <form>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Full Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="customerName"
                          value={customerDetails.customerName}
                          onChange={handleCustomerDetailsChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Email Address *</label>
                        <input
                          type="email"
                          className="form-control"
                          name="customerEmail"
                          value={customerDetails.customerEmail}
                          onChange={handleCustomerDetailsChange}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Phone Number *</label>
                        <input
                          type="tel"
                          className="form-control"
                          name="customerPhone"
                          value={customerDetails.customerPhone}
                          onChange={handleCustomerDetailsChange}
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Country *</label>
                        <select
                          className="form-select"
                          name="country"
                          value={customerDetails.country}
                          onChange={handleCustomerDetailsChange}
                          required
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                          <option value="India">India</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Shipping Address *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="shippingAddress"
                      value={customerDetails.shippingAddress}
                      onChange={handleCustomerDetailsChange}
                      placeholder="Enter your full address"
                      required
                    />
                  </div>
                  
                  <div className="row">
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">City *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="city"
                          value={customerDetails.city}
                          onChange={handleCustomerDetailsChange}
                          placeholder="City"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">State/Province *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="state"
                          value={customerDetails.state}
                          onChange={handleCustomerDetailsChange}
                          placeholder="State/Province"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Postal Code *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="postalCode"
                          value={customerDetails.postalCode}
                          onChange={handleCustomerDetailsChange}
                          placeholder="Postal Code"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            )}
            
            {/* Step 2: Payment Details */}
            {currentStep === 2 && (
              <div className="payment-details">
                <h5 className="mb-3">Payment Information</h5>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Payment Method</label>
                    <select
                      className="form-select"
                      name="paymentMethod"
                      value={paymentDetails.paymentMethod}
                      onChange={handlePaymentDetailsChange}
                    >
                      <option value="CREDIT_CARD">Credit Card</option>
                      <option value="DEBIT_CARD">Debit Card</option>
                      <option value="PAYPAL">PayPal</option>
                      <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
                      <option value="UPI">UPI</option>
                    </select>
                  </div>
                  
                  {paymentDetails.paymentMethod !== 'CASH_ON_DELIVERY' && paymentDetails.paymentMethod !== 'UPI' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Card Holder Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="cardHolderName"
                          value={paymentDetails.cardHolderName}
                          onChange={handlePaymentDetailsChange}
                          placeholder="Name on card"
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          className="form-control"
                          name="cardNumber"
                          value={paymentDetails.cardNumber}
                          onChange={handlePaymentDetailsChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                        />
                      </div>
                      
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Expiry Date</label>
                            <input
                              type="text"
                              className="form-control"
                              name="expiryDate"
                              value={paymentDetails.expiryDate}
                              onChange={handlePaymentDetailsChange}
                              placeholder="MM/YY"
                              maxLength="5"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">CVV</label>
                            <input
                              type="text"
                              className="form-control"
                              name="cvv"
                              value={paymentDetails.cvv}
                              onChange={handlePaymentDetailsChange}
                              placeholder="123"
                              maxLength="4"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {paymentDetails.paymentMethod === 'CASH_ON_DELIVERY' && (
                    <div className="alert alert-info">
                      <strong>Cash on Delivery</strong><br />
                      You will pay when your order is delivered to your address.
                    </div>
                  )}
                  
                  {paymentDetails.paymentMethod === 'UPI' && (
                    <div className="alert alert-info">
                      <strong>UPI Payment</strong><br />
                      You will be redirected to your UPI app to complete the payment.
                    </div>
                  )}
                </form>
              </div>
            )}
            
            {/* Step 3: Order Review */}
            {currentStep === 3 && (
              <div className="order-review">
                <h5 className="mb-3">Review Your Order</h5>
                
                <div className="order-items mb-4">
                  {cartItems.map((item) => (
                    <div key={item.product_id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <div className="d-flex align-items-center">
                        <img src={item.imageUrl} alt={item.product_name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="me-3" />
                        <div>
                          <h6 className="mb-0">{item.product_name}</h6>
                          <small style={{ color: 'var(--quantity-clr)' }}>{item.product_brand}</small>
                        </div>
                      </div>
                      <div className="text-end">
                        <div>Qty: {item.quantity}</div>
                        <div className="fw-bold">${(item.product_price * item.quantity).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Order Summary */}
                <div className="order-summary p-3 rounded" style={{ background: 'var(--search_result-bg)' }}>
                  <div className="d-flex justify-content-between">
                    <span>Subtotal:</span>
                    <span>${totals.subtotal}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Tax (8%):</span>
                    <span>${totals.taxAmount}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Shipping:</span>
                    <span>{parseFloat(totals.shippingCost) === 0 ? 'FREE' : `${totals.shippingCost}`}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold h5">
                    <span>Total:</span>
                    <span>${totals.finalAmount}</span>
                  </div>
                </div>
                
                {/* Order Notes */}
                <div className="mt-3">
                  <label className="form-label">Order Notes (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Any special instructions for your order..."
                  />
                </div>
              </div>
            )}
            
            {/* Step 4: Order Success */}
            {currentStep === 4 && orderResponse && (
              <div className="order-success text-center">
                <div className="success-icon mb-3">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
                </div>
                <h4 className="text-success">Order Placed Successfully!</h4>
                <p className="mb-3">Thank you for your purchase. Your order has been confirmed.</p>
                
                <div className="order-details p-3 rounded" style={{ background: 'var(--search_result-bg)' }}>
                  <div className="row">
                    <div className="col-md-6">
                      <strong>Order ID:</strong> {orderResponse.orderId}
                    </div>
                    <div className="col-md-6">
                      <strong>Total Amount:</strong> ${orderResponse.finalAmount}
                    </div>
                  </div>
                  <div className="row mt-2">
                    <div className="col-md-6">
                      <strong>Status:</strong> {orderResponse.orderStatus}
                    </div>
                    <div className="col-md-6">
                      <strong>Order Date:</strong> {new Date(orderResponse.orderDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <p className="mt-3" style={{ color: 'var(--quantity-clr)' }}>
                  A confirmation email has been sent to {customerDetails.customerEmail}
                </p>
              </div>
            )}
          </div>
          
          <div className="modal-footer" style={{ background: 'var(--search_result-bg)' }}>
            {currentStep < 4 && (
              <>
                {currentStep > 1 && (
                  <button 
                    className="btn btn-outline-secondary" 
                    onClick={handlePrevious} 
                    disabled={loading}
                  >
                    Previous
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button className="btn btn-primary" onClick={handleNext}>
                    Next
                  </button>
                ) : (
                  <button 
                    className="btn btn-success"
                    onClick={handleSubmitOrder} 
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : `Place Order - ${totals.finalAmount}`}
                  </button>
                )}
              </>
            )}
            
            {currentStep === 4 && (
              <button className="btn btn-primary" onClick={handleModalClose}>
                Close
              </button>
            )}
            
            <button 
              className="btn btn-outline-danger" 
              onClick={handleModalClose} 
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;