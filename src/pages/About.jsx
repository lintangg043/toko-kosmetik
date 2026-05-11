import logo from '../assets/logo.png'
import './About.css'

const stars = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  top: (Math.sin(i * 137.5) * 50 + 50),
  left: (Math.cos(i * 137.5) * 50 + 50),
  delay: i * 0.25,
  size: Math.sin(i) * 0.4 + 0.7,
}))

const reviews = [
  { name: 'Aulia Rahma',     avatar: '👩',    product: 'Wardah Lightening Serum',      rating: 5, comment: 'Produknya bagus banget! Kulit aku jadi lebih cerah setelah pakai seminggu. Pengiriman juga cepat dan packaging aman. Pasti beli lagi! 🌸', date: 'Maret 2025' },
  { name: 'Dinda Pratiwi',   avatar: '👱‍♀️', product: 'Emina Sun Protection SPF 30',  rating: 5, comment: 'Sunscreen-nya ringan banget di kulit, ga bikin berminyak. Udah cocok banget sama kulit combo aku. Harganya juga terjangkau, worth it banget!', date: 'April 2025' },
  { name: 'Sari Melati',     avatar: '🧕',    product: 'Somethinc Niacinamide Serum',  rating: 5, comment: 'Pori-pori aku keliatan mengecil setelah pakai rutin 2 minggu. Toko ini recommended banget, produknya original dan ada BPOM-nya. Thank you Lumière! ✨', date: 'April 2025' },
  { name: 'Riska Amelia',    avatar: '👩‍🦱', product: 'Implora Lip Matte',            rating: 4, comment: 'Warnanya cantik-cantik, tahan lama juga! Sempat khawatir produknya palsu tapi asli kok. Pelayanan CS-nya ramah dan responsif. Recommended! 💄', date: 'Mei 2025' },
  { name: 'Nadia Kusuma',    avatar: '👩‍🦰', product: 'MS Glow Facial Wash',          rating: 5, comment: 'Sabun mukanya bikin kulit bersih tapi ga ketat. Udah repeat order 3x di sini karena harganya lebih murah dari toko lain dan pasti original!', date: 'Mei 2025' },
  { name: 'Fitri Handayani', avatar: '🧑‍🦳', product: 'Skintific Mineral Sunscreen',  rating: 5, comment: 'Baru pertama beli di Lumière Beauty dan langsung suka! Sunscreen-nya cocok banget, no white cast. Tokonya terpercaya, pengiriman super cepat! 🙌', date: 'Mei 2025' },
]

function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <div className="about-hero">
        {stars.map(s => (
          <span key={s.id} className="star" style={{
            top: s.top + '%',
            left: s.left + '%',
            animationDelay: s.delay + 's',
            fontSize: s.size + 'rem',
          }}>✦</span>
        ))}
        <div className="about-hero-inner">
          <h1>Tentang Lumière Beauty</h1>
          <p>Kecantikan yang autentik untuk setiap wanita</p>
        </div>
      </div>

      <div className="about-inner">

        <div className="about-grid">
          <div className="about-text">
            <h2>Cerita Kami ✨</h2>
            <p>Lumière Beauty hadir sebagai toko kosmetik online yang menyediakan produk-produk kecantikan berkualitas tinggi dengan harga terjangkau. Kami percaya bahwa setiap wanita berhak tampil cantik dan percaya diri.</p>
            <p>Semua produk yang kami jual telah melalui seleksi ketat, memiliki izin BPOM, bersertifikat halal, dan bebas dari bahan-bahan berbahaya. Kami berkomitmen untuk selalu menghadirkan produk terbaik.</p>
          </div>

          <div className="about-visual">
            <div className="logo-frame">
              <div className="logo-glow"></div>
              <div className="logo-ring logo-ring-1"></div>
              <div className="logo-ring logo-ring-2"></div>
              <img src={logo} alt="Lumière Beauty" className="about-logo" />
              <span className="logo-caption">Lumière Beauty</span>
            </div>
          </div>
        </div>

        <div className="about-stats">
          {[
            { num: '50+',  label: 'Produk Tersedia'},
            { num: '1000+', label: 'Pelanggan Puas'},
            { num: '100%', label: 'Original Product'},
            { num: '5★',   label: 'Rating Pelanggan'},
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-number">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="reviews-section">
          <div className="reviews-header">
            <h2>Ulasan Pelanggan</h2>
            <p>Apa kata mereka tentang produk dan toko kami</p>
          </div>
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-top">
                  <span className="review-avatar">{r.avatar}</span>
                  <div className="review-meta">
                    <span className="review-name">{r.name}</span>
                    <span className="review-date">{r.date}</span>
                  </div>
                  <div className="review-stars">
                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                  </div>
                </div>
                <span className="review-product">📦 {r.product}</span>
                <p className="review-comment">"{r.comment}"</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default About