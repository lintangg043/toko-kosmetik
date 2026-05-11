import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <div className="nf-page">
      <div className="nf-blob nf-blob1"></div>
      <div className="nf-blob nf-blob2"></div>

      {/* STARS */}
      {[...Array(15)].map((_, i) => (
        <span
          key={i}
          className="nf-star"
          style={{
            top: (Math.sin(i * 137.5) * 50 + 50) + '%',
            left: (Math.cos(i * 137.5) * 50 + 50) + '%',
            animationDelay: (i * 0.3) + 's',
            fontSize: (Math.sin(i) * 0.4 + 0.7) + 'rem',
          }}
        >✦</span>
      ))}

      <div className="nf-box">
        <div className="nf-number-wrap">
          <div className="nf-number">404</div>
        </div>

        <div className="nf-line"></div>
        <h2 className="nf-title">Halaman Tidak Ditemukan</h2>
        <p className="nf-desc">
          Maaf, halaman yang kamu cari tidak tersedia.<br />
          Mungkin URL salah atau produk sudah tidak ada.
        </p>
        <div className="nf-btns">
          <Link to="/products" className="nf-btn-main">Lihat Produk</Link>
          <Link to="/" className="nf-btn-ghost">Ke Beranda</Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound