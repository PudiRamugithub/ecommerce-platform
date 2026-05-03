import React, { useState, useEffect } from 'react';
import OrderDetailsModal from './OrderDetailsModal';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);
  const [showOrderDetailsModal, setShowOrderDetailsModal] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('');

  const fetchOrders = async (email) => {
    if (!email) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`http://localhost:8080/api/orders/customer/${email}`);
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      } else {
        throw new Error('Failed to fetch orders');
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrderDetails = async (orderId) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/api/orders/${orderId}/details`);
      if (response.ok) {
        const data = await response.json();
        setSelectedOrderDetails(data);
        setShowOrderDetailsModal(true);
      } else {
        throw new Error('Failed to fetch order details');
      }
    } catch (error) {
      console.error('Error fetching order details:', error);
      setError('Failed to fetch order details.');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowOrderDetailsModal(false);
    setSelectedOrderDetails(null);
  };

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
    <div className="order-history-container" style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--body_background)' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card mb-4" style={{ background: 'var(--card-bg-clr)', border: 'none', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
              <div className="card-header" style={{ background: 'var(--search_result-bg)', borderBottom: '2px solid var(--hr_line_card)', padding: '1.5rem' }}>
                <h3 style={{ color: 'var(--para-clr)', margin: 0 }}>Order History</h3>
              </div>
              <div className="card-body" style={{ padding: '2rem' }}>
                <div className="mb-4">
                  <label className="form-label" style={{ color: 'var(--para-clr)' }}>
                    <h6>Enter your email to view order history:</h6>
                  </label>
                  <div className="d-flex gap-2">
                    <input
                      type="email"
                      className="form-control"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Enter your email address"
                      style={{ 
                        background: 'var(--search_result-bg)', 
                        color: 'var(--para-clr)',
                        border: '2px solid var(--hr_line_card)',
                        flex: 1
                      }}
                    />
                    <button 
                      className="btn btn-primary"
                      onClick={() => fetchOrders(customerEmail)}
                      disabled={loading || !customerEmail}
                      style={{ minWidth: '120px' }}
                    >
                      {loading ? 'Loading...' : 'Search Orders'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                {orders.length === 0 && !loading && customerEmail && (
                  <div className="alert alert-info" role="alert">
                    No orders found for this email address.
                  </div>
                )}

                {orders.length > 0 && (
                  <div className="orders-list">
                    <h5 style={{ color: 'var(--para-clr)', marginBottom: '1.5rem' }}>
                      Found {orders.length} order{orders.length !== 1 ? 's' : ''}
                    </h5>
                    {orders.map((order) => (
                      <div key={order.orderId || order.order_id} className="card mb-3" style={{ 
                        background: 'var(--search_result-bg)', 
                        border: '1px solid var(--hr_line_card)',
                        borderRadius: '12px'
                      }}>
                        <div className="card-body" style={{ padding: '1.5rem' }}>
                          <div className="row align-items-center">
                            <div className="col-md-3">
                              <h6 style={{ color: 'var(--para-clr)', margin: 0, fontSize: '1.1rem' }}>
                                Order #{order.orderId || order.order_id}
                              </h6>
                              <small style={{ color: 'var(--quantity-clr)' }}>
                                {formatDate(order.orderDate || order.order_date)}
                              </small>
                            </div>
                            <div className="col-md-2">
                              <span 
                                className="badge px-3 py-2"
                                style={{ 
                                  backgroundColor: getStatusColor(order.orderStatus || order.order_status),
                                  color: 'white',
                                  fontSize: '0.8rem'
                                }}
                              >
                                {order.orderStatus || order.order_status}
                              </span>
                            </div>
                            <div className="col-md-2">
                              <div style={{ color: 'var(--para-clr)' }}>
                                <strong>${order.finalAmount || order.final_amount}</strong>
                              </div>
                              <small style={{ color: 'var(--quantity-clr)' }}>
                                Total Amount
                              </small>
                            </div>
                            <div className="col-md-3">
                              <div style={{ color: 'var(--quantity-clr)', fontSize: '0.9rem' }}>
                                <div>{order.customerName || order.customer_name}</div>
                                <div>{order.city}, {order.state}</div>
                              </div>
                            </div>
                            <div className="col-md-2">
                              <button 
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => handleViewOrderDetails(order.orderId || order.order_id)}
                                disabled={loading}
                                style={{ minWidth: '100px' }}
                              >
                                {loading ? 'Loading...' : 'View Details'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        show={showOrderDetailsModal}
        handleClose={handleCloseModal}
        orderDetails={selectedOrderDetails}
      />
    </div>
  );
};

export default OrderHistory;