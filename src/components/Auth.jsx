import React, { useState } from 'react';
import './Auth.css';

const Auth = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi login berhasil
    onLoginSuccess();
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2>{isLogin ? 'MASUK KE AKUN' : 'DAFTAR AKUN BARU'}</h2>
          <p>{isLogin ? 'Selamat datang kembali di AURUM' : 'Bergabunglah untuk pengalaman eksklusif'}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label>Nama Lengkap</label>
              <input type="text" placeholder="Masukkan nama" required />
            </div>
          )}
          
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="contoh@mail.com" required />
          </div>

          <div className="input-group">
            <label>Kata Sandi</label>
            <input type="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn-auth">
            {isLogin ? 'MASUK' : 'DAFTAR SEKARANG'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? ' Daftar di sini' : ' Masuk di sini'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
