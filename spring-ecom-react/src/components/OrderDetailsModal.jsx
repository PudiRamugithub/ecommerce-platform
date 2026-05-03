import React from 'react';

const OrderDetailsModal = ({ show, handleClose, orderDetails }) => {
  if (!show) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED': return '#28a745';
      case 'PROCESSING': return '#17a2b8';
      case 'SHIPPED': return '#007bff';
      case 'DELIVERED': return '#28a745';
      case 'CANCELLED': return '#dc3545';
      case 'REFUNDED': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content" style={{ 
          background: 'var(--body_background)', 
          border: 'none', 
          borderRadius: '16px',
          color: 'var(--para-clr)'
        }}>
          <div className="modal-header" style={{ 
            background: 'var(--search_result-bg)', 
            borderBottom: '2px solid var(--hr_line_card)',
            padding: '1.5rem'
          }}>
            <h5 className="modal-title" style={{ color: 'var(--para-clr)', margin: 0 }}>
              Order Details #{orderDetails?.orderId}
            </h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={handleClose}
              aria-label="Close"
            ></button>
          </div>
          
          <div className="modal-body" style={{ padding: '2rem' }}>
            {orderDetails && (
              <div>
                {/* Order Status and Date */}
                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <h6 style={{ color: 'var(--para-clr)', marginBottom: '0.5rem' }}>Order Status</h6>
                      <span 
                        className="badge px-3 py-2"
                        style={{ 
                          backgroundColor: getStatusColor(orderDetails.orderStatus),
                          color: 'white',
                          fontSize: '0.9rem'
                        }}
                      >
                        {orderDetails.orderStatus}
                      </span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <h6 style={{ color: 'var(--para-clr)', marginBottom: '0.5rem' }}>Order Date</h6>
                      <p style={{ color: 'var(--quantity-clr)', margin: 0 }}>
                        {formatDate(orderDetails.orderDate)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Customer Information */}
                <div className="mb-4">
                  <h6 style={{ color: 'var(--para-clr)', marginBottom: '1rem' }}>Customer Information</h6>
                  <div className="row">
                    <div className="col-md-6">
                      <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                        <strong>Name:</strong> {orderDetails.customerName}
                      </p>
                      <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                        <strong>Email:</strong> {orderDetails.customerEmail}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                        <strong>Payment Method:</strong> {orderDetails.paymentMethod}
                      </p>
                      <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                        <strong>Total Amount:</strong> 
                        <span style={{ color: 'var(--para-clr)', fontWeight: 'bold', marginLeft: '0.5rem' }}>
                          ${orderDetails.finalAmount}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="mb-4">
                  <h6 style={{ color: 'var(--para-clr)', marginBottom: '0.5rem' }}>Shipping Address</h6>
                  <div style={{ 
                    background: 'var(--search_result-bg)', 
                    padding: '1rem', 
                    borderRadius: '8px',
                    border: '1px solid var(--hr_line_card)'
                  }}>
                    <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                      {orderDetails.shippingAddress}
                    </p>
                    <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                      {orderDetails.city}, {orderDetails.state}
                    </p>
                    <p style={{ color: 'var(--quantity-clr)', margin: '0.25rem 0' }}>
                      {orderDetails.country}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-4">
                  <h6 style={{ color: 'var(--para-clr)', marginBottom: '1rem' }}>
                    Order Items ({orderDetails.orderItems?.length || 0} items)
                  </h6>
                  <div style={{ 
                    background: 'var(--search_result-bg)', 
                    borderRadius: '8px',
                    border: '1px solid var(--hr_line_card)',
                    overflow: 'hidden'
                  }}>
                    {orderDetails.orderItems && orderDetails.orderItems.map((item, index) => (
                      <div key={index} style={{
                        padding: '1rem',
                        borderBottom: index < orderDetails.orderItems.length - 1 ? '1px solid var(--hr_line_card)' : 'none'
                      }}>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 style={{ color: 'var(--para-clr)', margin: '0 0 0.25rem 0' }}>
                              {item.productName}
                            </h6>
                            <small style={{ color: 'var(--quantity-clr)' }}>
                              {item.productBrand}
                            </small>
                          </div>
                          <div className="text-end">
                            <div style={{ color: 'var(--quantity-clr)', fontSize: '0.9rem' }}>
                              Qty: {item.quantity} × ${item.unitPrice}
                            </div>
                            <div style={{ color: 'var(--para-clr)', fontWeight: 'bold' }}>
                              ${item.totalPrice}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Notes */}
                {orderDetails.orderNotes && (
                  <div className="mb-3">
                    <h6 style={{ color: 'var(--para-clr)', marginBottom: '0.5rem' }}>Order Notes</h6>
                    <div style={{ 
                      background: 'var(--search_result-bg)', 
                      padding: '1rem', 
                      borderRadius: '8px',
                      border: '1px solid var(--hr_line_card)'
                    }}>
                      <p style={{ color: 'var(--quantity-clr)', margin: 0 }}>
                        {orderDetails.orderNotes}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="modal-footer" style={{ 
            background: 'var(--search_result-bg)',
            borderTop: '2px solid var(--hr_line_card)',
            padding: '1rem 1.5rem'
          }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={handleClose}
              style={{ minWidth: '100px' }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;