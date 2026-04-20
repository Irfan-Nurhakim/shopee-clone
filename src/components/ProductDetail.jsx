import React from 'react';
import './ProductDetail.css';

const ProductDetail = ({ product, onClose }) => {
  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="detail-grid">
          <div className="detail-image">
            <div className="img-placeholder-large">
               {/* Ikon siluet seperti katalog */}
               <svg width="100" height="150" viewBox="0 0 60 80" opacity="0.2">
                  <path d="M5 20 L20 15 L40 15 L55 20 L55 40 L45 40 L45 80 L15 80 L15 40 L5 40 Z" fill="#C9A84C"/>
               </svg>
            </div>
          </div>

          <div className="detail-info">
            <span className="detail-cat">{product.cat}</span>
            <h2 className="detail-name">{product.name}</h2>
            <p className="detail-price">{product.price}</p>
            
            <div className="detail-desc">
              <h4>DESKRIPSI</h4>
              <p>Dibuat dari serat linen pilihan yang memberikan sirkulasi udara maksimal. Potongan minimalis yang dirancang untuk memberikan kesan mewah namun tetap santai. Cocok untuk penggunaan formal maupun kasual.</p>
            </div>

            <div className="size-selector">
              <h4>PILIH UKURAN</h4>
              <div className="sizes">
                <span>S</span><span className="active">M</span><span>L</span><span>XL</span>
              </div>
            </div>

            <button className="add-to-cart-large">TAMBAHKAN KE KERANJANG</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
