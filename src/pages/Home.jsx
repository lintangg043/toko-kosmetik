import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Home.css'

import img7  from '../assets/id 7.png'
import img4  from '../assets/id 4.png'
import img12 from '../assets/id 12.png'
import img9  from '../assets/id 9.png'

const featured = [
  { id: 7,  name: 'Wardah Instaperfect Lip Cream',   price: 49000, img: img7,  tag: 'Best Seller' },
  { id: 4,  name: 'Emina Sun Protection SPF 30',      price: 45000, img: img4,  tag: 'New' },
  { id: 12, name: 'Azarine Moisture Barrier Cream',   price: 68000, img: img12, tag: 'Trending' },
  { id: 9,  name: 'MS Glow Facial Wash',              price: 75000, img: img9,  tag: 'Popular' },
]

const orbitItems = [
  { emoji: '💄' }, { emoji: '✨' }, { emoji: '☀️' },
  { emoji: '🌸' }, { emoji: '🧴' }, { emoji: '💧' },
]

const stars = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: (Math.sin(i * 137.5) * 50 + 50),
  left: (Math.cos(i * 137.5) * 50 + 50),
  delay: i * 0.25,
  size: Math.sin(i) * 0.4 + 0.7,
}))

function Home() {
  return (
    <div className="home">

      <section className="hero">
        {stars.map(s => (
          <span key={s.id} className="hero-star" style={{
            top: s.top + '%',
            left: s.left + '%',
            animationDelay: s.delay + 's',
            fontSize: s.size + 'rem',
          }}>✦</span>
        ))}

        <div className="hero-left">
          <span className="hero-badge">✦ New Collection 2026 ✦</span>
          <h1 className="hero-title">
            Glow Like<br />
            <em>Never Before!</em>
          </h1>
          <p className="hero-desc">
            Temukan produk kosmetik premium pilihan untuk merawat kecantikanmu setiap hari dengan bahan-bahan alami terbaik.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">Shop Now</Link>
            <Link to="/about" className="btn-ghost">Learn More</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>50+</strong><span>Produk</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>1000+</strong><span>Pelanggan</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>100%</strong><span>Original</span></div>
          </div>
        </div>

        <div className="hero-right">
          <div className="orbit-container">
            <div className="orbit-center">
              <img src={logo} alt="logo" className="center-logo-img" />
              <span className="center-label">Lumière</span>
            </div>
            <div className="orbit-ring">
              {orbitItems.map((item, i) => (
                <div key={i} className="orbit-item" style={{ '--i': i, '--total': orbitItems.length }}>
                  <div className="orbit-dot"><span>{item.emoji}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="section-header">
          <h2>Produk Populer</h2>
          <Link to="/products" className="see-all">Lihat Semua →</Link>
        </div>
        <div className="featured-grid">
          {featured.map(p => (
            <Link to={'/products/' + p.id} key={p.id} className="featured-card">
              <div className="card-img">
                <img src={p.img} alt={p.name} className="card-photo" />
                <span className="card-tag">{p.tag}</span>
              </div>
              <div className="card-body">
                <p className="card-name">{p.name}</p>
                <p className="card-price">Rp {p.price.toLocaleString('id-ID')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="banner">
        <div className="banner-inner">
          <h2>Cantik Alami, Cantik Percaya Diri ✨</h2>
          <p>Semua produk kami telah tersertifikasi BPOM, halal, dan cruelty free</p>
          <Link to="/products" className="btn-white">Belanja Sekarang</Link>
        </div>
      </section>

    </div>
  )
}

export default Home