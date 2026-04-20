import React, { useState } from 'react';
import Home from './components/Home';
import Catalog from './components/Catalog';
import Cart from './components/Cart';
import About from './components/About';
import Profile from './components/Profile';
import Auth from './components/Auth'; // Pastikan komponen Auth sudah di-import
import ProductDetail from './components/ProductDetail';
import './index.css';

function App() {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // STATUS LOGIN (Kunci Utama)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [userData] = useState({
    name: "Irfan Nurhakim",
    email: "irfan.nurhakim@example.com",
  });

  // --- FUNGSI SATPAM (NAVIGASI TERPROTEKSI) ---
  const navigateTo = (targetPage) => {
    setIsMenuOpen(false);
    
    // Proteksi: Jika mau ke profil/keranjang tapi belum login, lempar ke Auth
    if ((targetPage === 'profile' || targetPage === 'cart') && !isLoggedIn) {
      setPage('auth');
    } else {
      setPage(targetPage);
    }
  };

  // --- LOGIKA LOGIN BERHASIL ---
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setPage('profile'); // Lempar ke profil setelah login
  };

  // --- LOGIKA LOGOUT ---
  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage('home');
  };

  // --- LOGIKA KERANJANG ---
  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find(item => item.id === product.id);
      if (isExist) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, change) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
    ));
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <div className="App">
      <nav className="navbar-custom">
        <div className="nav-mobile-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </div>

        <div className="nav-logo-custom" onClick={() => navigateTo('home')}>AURUM</div>
        
        <div className={`nav-links-custom ${isMenuOpen ? 'open' : ''}`}>
          <div className="nav-link-custom" onClick={() => navigateTo('home')}>Beranda</div>
          <div className="nav-link-custom" onClick={() => navigateTo('catalog')}>Koleksi</div>
          <div className="nav-link-custom" onClick={() => navigateTo('about')}>Tentang</div>
        </div>

        <div className="nav-right">
           <div className={`nav-icon-btn ${page === 'profile' ? 'active-icon' : ''}`} onClick={() => navigateTo('profile')}>
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
             </svg>
           </div>
           <div className={`nav-icon-btn ${page === 'cart' ? 'active-icon' : ''}`} onClick={() => navigateTo('cart')}>
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
             </svg>
             {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
           </div>
        </div>
      </nav>

      <main className="main-content">
        {page === 'home' && <Home onStartShopping={() => navigateTo('catalog')} />}
        {page === 'catalog' && <Catalog onProductClick={setSelectedProduct} onAddToCart={addToCart} />}
        {page === 'about' && <About />}
        
        {/* HALAMAN AUTH (LOGIN/REGISTER) */}
        {page === 'auth' && <Auth onLoginSuccess={handleLoginSuccess} />}

        {/* HALAMAN TERPROTEKSI */}
        {page === 'profile' && isLoggedIn && <Profile user={userData} onLogout={handleLogout} />}
        {page === 'cart' && isLoggedIn && (
          <Cart 
            cartItems={cart} 
            onUpdateQty={updateQty} 
            onRemoveItem={removeItem} 
            onContinueShopping={() => navigateTo('catalog')}
          />
        )}
      </main>

      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={(p) => { addToCart(p); setSelectedProduct(null); }} 
        />
      )}
    </div>
  );
}

export default App;
