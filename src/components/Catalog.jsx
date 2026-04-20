import React from 'react';

// Tambahkan props onProductClick di sini
const Catalog = ({ onProductClick }) => {
  const products = [
    { id: 1, name: "Kemeja Linen Premium", cat: "Atasan", price: "Rp 285.000", badge: "Baru" },
    { id: 2, name: "Maxi Dress Satin", cat: "Dress", price: "Rp 320.000", badge: "Sale" },
    { id: 3, name: "Wide Leg Trousers", cat: "Bawahan", price: "Rp 210.000", badge: null },
    { id: 4, name: "Blazer Structured", cat: "Outer", price: "Rp 490.000", badge: "Baru" },
    { id: 5, name: "Midi Skirt Pleated", cat: "Bawahan", price: "Rp 175.000", badge: null },
    { id: 6, name: "Knit Turtleneck", cat: "Atasan", price: "Rp 195.000", badge: "Sale" },
  ];

  return (
    <div className="catalog-page">
      <div className="hero-strip">
        <div className="hero-title">MENAMPILKAN {products.length} PRODUK</div>
        <div className="hero-sort">
          <button className="sort-btn active">Terbaru</button>
        </div>
      </div>

      <div className="prod-grid-container">
        {products.map((p) => (
          /* Tambahkan onClick pada card produk */
          <div 
            className="prod-card-v2" 
            key={p.id} 
            onClick={() => onProductClick(p)}
            style={{ cursor: 'pointer' }}
          >
            <div className="img-placeholder">
               <div className="silhouette">
                  <svg width="40" height="60" viewBox="0 0 60 80" opacity="0.2">
                    <path d="M5 20 L20 15 L40 15 L55 20 L55 40 L45 40 L45 80 L15 80 L15 40 L5 40 Z" fill="#C9A84C"/>
                  </svg>
               </div>
               {p.badge && <span className="badge">{p.badge}</span>}
            </div>
            <div className="info">
              <h4>{p.name}</h4>
              <p>{p.cat}</p>
              <div className="bottom-info">
                <span className="price">{p.price}</span>
                <button className="add-btn" onClick={(e) => {
                  e.stopPropagation(); // Mencegah detail terbuka saat klik tombol keranjang
                  alert('Ditambahkan ke keranjang');
                }}>+ KERANJANG</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <style>{`
        .catalog-page { width: 100%; background: #111010; }
        .hero-strip { 
          background: #1a1810; 
          padding: 10px 5%; 
          display: flex; 
          justify-content: space-between; 
          border-bottom: 0.5px solid #2a2820;
        }
        .hero-title { font-size: 10px; color: #6a6860; letter-spacing: 1px; }
        .sort-btn { background: none; border: 0.5px solid #2a2820; color: #8a8880; font-size: 9px; padding: 4px 12px; border-radius: 20px; }
        .sort-btn.active { border-color: #C9A84C; color: #C9A84C; }

        .prod-grid-container { 
          display: grid; 
          grid-template-columns: repeat(2, 1fr); 
          gap: 15px; 
          padding: 20px 5%;
        }
        
        @media (min-width: 1024px) { 
          .prod-grid-container { grid-template-columns: repeat(4, 1fr); } 
        }

        .prod-card-v2 { 
          background: #1a1810; 
          border: 0.5px solid #2a2820; 
          border-radius: 4px; 
          overflow: hidden;
          transition: 0.3s;
        }
        .prod-card-v2:hover { border-color: #C9A84C; }

        .img-placeholder { 
          aspect-ratio: 3/4; 
          background: #222018; 
          position: relative; 
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .badge { 
          position: absolute; 
          top: 10px; 
          left: 10px; 
          background: #C9A84C; 
          color: #000; 
          font-size: 8px; 
          padding: 2px 8px; 
          border-radius: 10px; 
          font-weight: bold; 
        }

        .info { padding: 12px; }
        .info h4 { font-size: 11px; color: #e0d8c0; margin-bottom: 4px; text-transform: uppercase; }
        .info p { font-size: 9px; color: #6a6860; margin-bottom: 8px; }
        .price { color: #C9A84C; font-weight: bold; font-size: 12px; display: block; margin-bottom: 8px; }
        
        .add-btn { 
          width: 100%; 
          background: transparent; 
          border: 0.5px solid #C9A84C; 
          color: #C9A84C; 
          padding: 7px; 
          font-size: 9px; 
          cursor: pointer; 
          border-radius: 4px;
          font-weight: bold;
          transition: 0.3s;
        }
        .add-btn:hover { background: #C9A84C; color: #111010; }
      `}</style>
    </div>
  );
};

export default Catalog;
