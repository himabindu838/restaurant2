import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './CheckoutForm.css';

const CheckoutForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems = [], totalAmount = 0 } = location.state || {};

  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', address: '', landmark: '', city: '', pincode: '',
    paymentMethod: 'cash_on_delivery', specialInstructions: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000'; // Change to your deployed backend URL
  const RAZORPAY_KEY = 'rzp_test_yourKeyHere'; // <<< Replace with your Razorpay Key

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    const requiredFields = ['name', 'phone', 'address', 'city', 'pincode'];
    const missing = requiredFields.filter(f => !formData[f].trim());
    if (missing.length) { setError(`Please fill: ${missing.join(', ')}`); return false; }
    if (cartItems.length === 0) { setError('Cart is empty'); return false; }
    setError(null); return true;
  };

  const openRazorpay = (order) => {
    return new Promise((resolve, reject) => {
      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "Your Restaurant",
        description: "Order Payment",
        order_id: order.id,
        prefill: { name: formData.name, email: formData.email, contact: formData.phone },
        handler: (response) => resolve(response),
        theme: { color: "#3399cc" }
      };
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (response) => reject(response.error));
      rzp.open();
    });
  };

  const placeOrder = async (paymentResponse = null) => {
    const orderData = {
      customerDetails: formData,
      orderItems: cartItems,
      totalAmount,
      paymentInfo: paymentResponse || { method: 'COD' }
    };
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Order failed');

    const { orderId, customerName, totalAmount: amt, orderDate } = result.data;
    navigate('/success', { state: { orderId, customerName, totalAmount: amt, orderDate, deliveryAddress: formData.address } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true); setError(null);

    try {
      if (formData.paymentMethod === 'cash_on_delivery') {
        await placeOrder();
      } else {
        const res = await fetch(`${API_URL}/api/payment/order`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: totalAmount })
        });
        const { order } = await res.json();
        const paymentResponse = await openRazorpay(order);
        await fetch(`${API_URL}/api/payment/verify`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(paymentResponse)
        });
        await placeOrder(paymentResponse);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Payment failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {error && <div className="error-message"><p>{error}</p></div>}
      <div className="checkout-grid">
        <div className="delivery-details">
          <h3>Delivery Information</h3>
          <form onSubmit={handleSubmit}>
            {['name','phone','email','address','landmark','city','pincode','specialInstructions'].map(field => (
              <div className="form-group" key={field}>
                <label>{field.charAt(0).toUpperCase() + field.slice(1)}{['name','phone','address','city','pincode'].includes(field) ? '*' : ''}</label>
                {field === 'address' || field === 'specialInstructions'
                  ? <textarea name={field} value={formData[field]} onChange={handleChange} required={['name','phone','address','city','pincode'].includes(field)} />
                  : <input type={field === 'email' ? 'email' : 'text'} name={field} value={formData[field]} onChange={handleChange} required={['name','phone','address','city','pincode'].includes(field)} />}
              </div>
            ))}
            <div className="payment-method">
              <h3>Payment Method</h3>
              <div>
                <input type="radio" id="cash_on_delivery" name="paymentMethod" value="cash_on_delivery"
                  checked={formData.paymentMethod === 'cash_on_delivery'} onChange={handleChange} />
                <label htmlFor="cash_on_delivery">Cash on Delivery</label>
              </div>
              <div>
                <input type="radio" id="razorpay" name="paymentMethod" value="razorpay"
                  checked={formData.paymentMethod === 'razorpay'} onChange={handleChange} />
                <label htmlFor="razorpay">Pay Online (Razorpay)</label>
              </div>
            </div>
            <button type="submit" className="place-order-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : formData.paymentMethod === 'razorpay' ? 'Pay Now' : 'Place Order'}
            </button>
          </form>
        </div>
        <div className="order-summary">
          <h3>Your Order</h3>
          <div className="order-items">
            {cartItems.map((item, index) => (
              <div key={index} className="order-item">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="order-totals">
            <div><span>Subtotal</span><span>₹{totalAmount}</span></div>
            <div><span>Delivery Fee</span><span>₹0</span></div>
            <div className="grand-total"><span>Total</span><span>₹{totalAmount}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
