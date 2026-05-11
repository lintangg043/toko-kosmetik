import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'
 
import img1  from '../assets/id 1.png'
import img2  from '../assets/id 2.png'
import img3  from '../assets/id 3.png'
import img4  from '../assets/id 4.png'
import img5  from '../assets/id 5.png'
import img6  from '../assets/id 6.png'
import img7  from '../assets/id 7.png'
import img8  from '../assets/id 8.png'
import img9  from '../assets/id 9.png'
import img10 from '../assets/id 10.png'
import img11 from '../assets/id 11.png'
import img12 from '../assets/id 12.png'
import img13 from '../assets/id 13.png'
import img14 from '../assets/id 14.png'
import img15 from '../assets/id 15.png'
import img16 from '../assets/id 16.png'
import img17 from '../assets/id 17.png'

const allProducts = [
  { id: 1,  name: 'Wardah Lightening Serum',        category: 'Serum',       price: 85000,  desc: 'Pencerah wajah dengan vitamin C',           img: img1, tag: 'Best Seller' },
  { id: 2,  name: 'Somethinc Niacinamide Serum',    category: 'Serum',       price: 139000, desc: 'Niacinamide 10% untuk pori-pori',           img: img2, tag: 'Popular' },
  { id: 3,  name: 'Skintific Latic Acid Serum',     category: 'Serum',       price: 103000,  desc: 'Menenangkan kulit kemerahan sensitif',     img: img3, tag: 'New' },
  { id: 4,  name: 'Emina Sun Protection SPF 30',    category: 'Suncare',     price: 45000,  desc: 'Sunscreen ringan untuk kulit berminyak',    img: img4, tag: 'New' },
  { id: 5,  name: 'Skintific Mineral Sunscreen',    category: 'Suncare',     price: 98000,  desc: 'SPF 50+ PA++++ mineral formula',            img: img5, tag: 'Best Seller' },
  { id: 6,  name: 'Glad2Glow Brightening Lip Serum',category: 'Lip',         price: 51000,  desc: 'Lip serum untuk bibir mencerahkan',         img: img6, tag: 'Trending' },
  { id: 7,  name: 'Wardah Instaperfect Lip Cream',  category: 'Lip',         price: 49000,  desc: 'Lip cream lembut warna vivid',              img: img7, tag: 'Popular' },
  { id: 8,  name: 'Y.O.U Soft Velvet Lip Cream',    category: 'Lip',         price: 39000,  desc: 'Velvet ringan tahan 8 jam',                 img: img8, tag: 'New' },
  { id: 9,  name: 'MS Glow Facial Wash',            category: 'Cleanser',    price: 75000,  desc: 'Cuci muka untuk kulit cerah bersih',        img: img9, tag: 'Popular' },
  { id: 10, name: 'Hada Labo Gentle Cleanser',      category: 'Cleanser',    price: 72000,  desc: 'Pembersih lembut untuk kulit sensitif',     img: img10, tag: 'Trending' },
  { id: 11, name: 'Scarlett Brightening Lotion',    category: 'Moisturizer', price: 77000,  desc: 'Lotion pencerah dengan vitamin C',          img: img11, tag: 'Trending' },
  { id: 12, name: 'Azarine Moisturi Barrier Cream', category: 'Moisturizer', price: 68000,  desc: 'Krim barrier untuk kulit dehidrasi',        img: img12, tag: 'New' },
  { id: 13, name: 'Somethinc BHA Toner',            category: 'Toner',       price: 119000, desc: 'BHA 1% untuk kulit berminyak berjerawat',   img: img13, tag: 'Popular' },
  { id: 14, name: 'Hada Labo Hyaluronic Toner',     category: 'Toner',       price: 89000,  desc: 'Toner HA untuk hidrasi maksimal',           img: img14, tag: 'Best Seller' },
  { id: 15, name: 'Wardah Colorfit Foundation',     category: 'Foundation',  price: 89000,  desc: 'Foundation ringan coverage natural',        img: img15, tag: 'Popular' },
  { id: 16, name: 'Emina BB Cushion',               category: 'Foundation',  price: 79000,  desc: 'BB cushion SPF 30 tampilan flawless',       img: img16, tag: 'Trending' },
  { id: 17, name: 'Maybelline Fit Me Foundation',   category: 'Foundation',  price: 115000, desc: 'Foundation matte long lasting 24 jam',      img: img17, tag: 'Best Seller' },
]

const categories = [
  { key: 'Semua'},
  { key: 'Serum'},
  { key: 'Suncare'},
  { key: 'Lip'},
  { key: 'Cleanser'},
  { key: 'Moisturizer'},
  { key: 'Toner'},
  { key: 'Foundation'},
]

const tagColors = {
  'Best Seller': 'linear-gradient(135deg,#e91e8c,#9c27b0)',
  'New':         'linear-gradient(135deg,#43a047,#66bb6a)',
  'Popular':     'linear-gradient(135deg,#fb8c00,#ffa726)',
  'Trending':    'linear-gradient(135deg,#8e24aa,#ab47bc)',
}

const heroStars = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  top: (Math.sin(i * 137.5) * 50 + 50),
  left: (Math.cos(i * 137.5) * 50 + 50),
  delay: i * 0.28,
  size: Math.sin(i) * 0.4 + 0.7,
}))

function Products() {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [search, setSearch] = useState('')

  const filtered = allProducts.filter(p => {
    const matchCategory = activeCategory === 'Semua' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="products-page">
      <div className="products-hero">
        {heroStars.map(s => (
          <span key={s.id} className="prod-star" style={{
            top: s.top + '%',
            left: s.left + '%',
            animationDelay: s.delay + 's',
            fontSize: s.size + 'rem',
          }}>✦</span>
        ))}
        <div className="products-hero-inner">
          <h1>Semua Produk </h1>
          <p>Temukan produk kosmetik terbaik untuk kecantikanmu</p>
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Cari produk kosmetik..."
              className="search-input"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="products-inner">
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat.key}
              className={'cat-tab' + (activeCategory === cat.key ? ' active' : '')}
              onClick={() => setActiveCategory(cat.key)}
            >
              <span>{cat.icon}</span>
              <span>{cat.key}</span>
            </button>
          ))}
        </div>

        <p className="result-count">
          Menampilkan <strong>{filtered.length}</strong> produk
          {activeCategory !== 'Semua' && <> dalam <strong>{activeCategory}</strong></>}
        </p>

        <div className="products-grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span>🌸</span>
              <p>Produk tidak ditemukan</p>
            </div>
          ) : (
            filtered.map(product => (
              <Link to={'/products/' + product.id} key={product.id} className="product-card">
                <div className="product-img">
                 <img
                   src={product.img}
                   alt={product.name}
                   className="product-photo"
                   />
                  <span
                    className="product-tag"
                    style={{
                      background: tagColors[product.tag] || tagColors['Best Seller']
                    }}
                  >
                    {product.tag}
                  </span>
                </div>
                <div className="product-body">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.desc}</p>
                  <div className="product-footer">
                    <span className="product-price">Rp {product.price.toLocaleString('id-ID')}</span>
                    <span className="product-arrow">→</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Products