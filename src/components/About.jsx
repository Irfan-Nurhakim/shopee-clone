import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Header Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="gold-text-small fade-in">THE STORY OF AURUM</span>
          <h1 className="slide-up">FILOSOFI KEMEWAHAN MINIMALIS</h1>
          <div className="gold-divider"></div>
        </div>
      </section>

      {/* Content Section */}
      <section className="about-content">
        <div className="about-grid">
          <div className="about-text">
            <h3>ASAL USUL</h3>
            <p>
              Lahir di tahun 2026, AURUM hadir sebagai jawaban atas kerinduan akan pakaian yang tidak hanya indah secara visual, tetapi juga menghargai kenyamanan tubuh manusia. Nama "AURUM" diambil dari bahasa Latin yang berarti emas, melambangkan nilai abadi dalam setiap helai benang yang kami tenun.
            </p>
            <p>
              Kami percaya bahwa kemewahan sejati tidak perlu berteriak. Ia hadir dalam detail jahitan yang presisi, tekstur linen premium yang lembut, dan potongan yang tak lekang oleh waktu.
            </p>
          </div>
          <div className="about-image-placeholder">
             <div className="luxury-box">
                <span>EST. 2026</span>
             </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="value-item">
          <h4>KUALITAS TANPA KOMPROMI</h4>
          <p>Hanya menggunakan serat linen terbaik dari sumber yang berkelanjutan.</p>
        </div>
        <div className="value-item">
          <h4>DESAIN MODERN</h4>
          <p>Didesain untuk fleksibilitas, dari pertemuan bisnis hingga santai di akhir pekan.</p>
        </div>
        <div className="value-item">
          <h4>ETIKA KERJA</h4>
          <p>Setiap produk dibuat dengan menghargai setiap tangan yang mengerjakannya.</p>
        </div>
      </section>

      {/* Contact & Social Media Section */}
      <section className="about-contact">
        <div className="contact-container">
          <div className="contact-info-box">
            <h3>HUBUNGI KAMI</h3>
            <p>Punya pertanyaan atau ingin melakukan janji temu eksklusif?</p>
            
            <div className="contact-details">
              <div className="detail-item">
                <span>WhatsApp</span>
                <strong>+62 812 3456 7890</strong>
              </div>
              <div className="detail-item">
                <span>Email</span>
                <strong>concierge@aurum.com</strong>
              </div>
            </div>

            {/* IKON SOSIAL MEDIA */}
            <div className="social-media-wrapper">
              <span>IKUTI KAMI</span>
              <div className="social-icons">
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
                </a>
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Nama Lengkap" className="input-field" />
            <input type="email" placeholder="Email" className="input-field" />
            <textarea placeholder="Pesan Anda" rows="4" className="input-field"></textarea>
            <button type="submit" className="btn-send">KIRIM PESAN</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default About;
