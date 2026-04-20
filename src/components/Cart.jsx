import React from 'react';
import './Cart.css';

const Cart = ({ cartItems, onUpdateQty, onRemoveItem, onCheckout }) => {
  // Menghitung total belanja
  const totalPrice = cartItems.reduce((acc, item) => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
    return acc + (priceNum * item.qty);
  }, 0);

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>KERANJANG BELANJA</h2>
        <div className="gold-line-short"></div>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Keranjang Anda masih kosong.</p>
          <button className="btn-back">MULAI BELANJA</button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="item-img"></div>
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <span>{item.cat}</span>
                  <p className="item-price">{item.price}</p>
                  <div className="qty-control">
                    <button onClick={() => onUpdateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => onRemoveItem(item.id)}>&times;</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>RINGKASAN PESANAN</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
            <div className="summary-row">
              <span>Pengiriman</span>
              <span>Dihitung saat checkout</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-gold">Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
            <button className="btn-checkout" onClick={onCheckout}>PROSES CHECKOUT</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
