import React from 'react';
import './Profile.css';

const Profile = ({ user = { name: "Irfan Nurhakim", email: "irfan@example.com" }, orders = [] }) => {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="avatar-circle">
          {user.name.charAt(0)}
        </div>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <button className="btn-edit-profile">EDIT PROFIL</button>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3 className="section-title">PESANAN TERAKHIR</h3>
          {orders.length === 0 ? (
            <div className="empty-orders">
              <p>Anda belum memiliki riwayat pesanan.</p>
              <button className="btn-shop">BELANJA SEKARANG</button>
            </div>
          ) : (
            <div className="order-list">
              {/* Contoh Order Item */}
              <div className="order-card">
                <div className="order-info">
                  <span className="order-id">#ORD-72455</span>
                  <span className="order-date">20 April 2026</span>
                </div>
                <div className="order-status status-sent">DIKIRIM</div>
                <p className="order-total">Total: Rp 285.000</p>
              </div>
            </div>
          )}
        </div>

        <div className="profile-section">
          <h3 className="section-title">PENGATURAN AKUN</h3>
          <ul className="settings-list">
            <li>Alamat Pengiriman</li>
            <li>Metode Pembayaran</li>
            <li>Keamanan & Kata Sandi</li>
            <li className="logout-text">Keluar dari Akun</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Profile;
