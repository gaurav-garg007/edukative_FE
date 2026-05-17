import React, { useEffect, useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { api } from '../../Utils/api';
import './Cart.css'

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleGetCartDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      let response = await api.get('/courses/get-cart-details', {
        headers: {
          Authorization: localStorage.getItem('token')
        }
      });
      setCartItems(response?.data?.items || []);
    } catch (error) {
      console.error(error);
      setError('Unable to load cart items.');
    } finally {
      setLoading(false);
    }
  }

  const handleRemoveCart = async (id) => {
    try {
      let resp = await api.delete("/courses/cart-remove/" + id, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });
      handleGetCartDetails();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    handleGetCartDetails();
  }, []);

  const getDiscountedPrice = (price, discount) => {
    const pct = Number(discount) || 0;
    return Math.round(price - (price * pct) / 100);
  }

  const totalOriginalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);
  const totalDiscountedPrice = cartItems.reduce((sum, item) => sum + getDiscountedPrice(item.price || 0, item.discount), 0);

  return (
    <section className="cart-page">
      <div className="container-fluid">
        <div className="cart-header">
          <div>
            <h1>Your Cart</h1>
            <p>{cartItems.length} item{cartItems.length === 1 ? '' : 's'}</p>
          </div>
        </div>

        {loading ? (
          <div className="cart-empty">Loading cart items...</div>
        ) : error ? (
          <div className="cart-empty">{error}</div>
        ) : cartItems.length === 0 ? (
          <div className="cart-empty">Your cart is empty.</div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cartItems.map((item) => {
                const discountedPrice = getDiscountedPrice(item.price || 0, item.discount);
                return (
                  <article key={item._id} className="cart-item-card">
                    <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
                    <div className="cart-item-details">
                      <div>
                        <div className="cart-item-header">
                          <h2>{item.title}</h2>
                          <button className="delete-button" onClick={() => handleRemoveCart(item?._id)}>
                            <FaTrash />
                            Delete
                          </button>
                        </div>
                        <p>{item.description}</p>
                      </div>
                      <div className="cart-item-meta">
                        <div className="price-block">
                          {item.discount ? (
                            <>
                              <span className="price-original">₹{item.price?.toLocaleString()}</span>
                              <span className="price-discounted">₹{discountedPrice.toLocaleString()}</span>
                            </>
                          ) : (
                            <span className="price-discounted">₹{item.price?.toLocaleString()}</span>
                          )}
                        </div>
                        {item.discount ? <span className="discount-badge">-{item.discount}%</span> : null}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="cart-summary">
              <div className="summary-card">
                <h2>Order Summary</h2>
                <div className="summary-row">
                  <span>Total items</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="summary-row">
                  <span>Total amount</span>
                  <span>₹{totalOriginalPrice.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Total after discount</span>
                  <span>₹{totalDiscountedPrice.toLocaleString()}</span>
                </div>
                <div className="summary-row total">
                  <span>Payable amount</span>
                  <span>₹{totalDiscountedPrice.toLocaleString()}</span>
                </div>
                <button type="button" className="buy-button">Buy Now</button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}

export default CartPage;