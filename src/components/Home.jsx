import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* HERO SECTION DENGAN ANIMASI */}
      <section className="hero-main">
        <div className="hero-info">
          <span className="fade-in">PREMIUM COLLECTION 2026</span>
          <h1 className="slide-up">AURUM LUXURY LINEN</h1>
          <p className="fade-in-delay">Definisi baru kenyamanan dalam balutan kemewahan minimalis.</p>
          <button className="btn-shop-now">LIHAT KOLEKSI</button>
        </div>
      </section>

      {/* CATEGORY TILES YANG INTERAKTIF */}
      <section className="category-section">
        <h2 className="section-label">JELAJAHI KATEGORI</h2>
        <div className="cat-wrapper">
          <div className="cat-tile tile-1">
            <div className="tile-overlay">
              <h3>ATASAN</h3>
              <button className="tile-btn">Lihat</button>
            </div>
          </div>
          <div className="cat-tile tile-2">
            <div className="tile-overlay">
              <h3>DRESS</h3>
              <button className="tile-btn">Lihat</button>
            </div>
          </div>
          <div className="cat-tile tile-3">
            <div className="tile-overlay">
              <h3>OUTER</h3>
              <button className="tile-btn">Lihat</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
