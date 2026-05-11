import { useParams, Link } from 'react-router-dom'
import './ProductDetail.css'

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
  {
    id: 1, name: 'Wardah Lightening Serum', category: 'Serum', price: 85000, img: img1, tag: 'Best Seller',
    detail: 'Mengandung Vitamin C dan niacinamide yang bekerja sinergis untuk mencerahkan kulit, meratakan warna kulit, dan mengurangi tampilan noda hitam. Cocok untuk pemakaian pagi dan malam hari.',
    how: 'Gunakan 2-3 tetes setelah toner, ratakan ke seluruh wajah dan leher. Gunakan pagi dan malam.', size: '20ml',
  },
  {
    id: 2, name: 'Somethinc Niacinamide Serum', category: 'Serum', price: 139000, img: img2, tag: 'Popular',
    detail: 'Mengandung niacinamide 10% + zinc 1% yang efektif meminimalisir pori-pori, mengontrol sebum berlebih, dan mencerahkan kulit secara merata untuk tampilan kulit lebih halus.',
    how: 'Gunakan 2-3 tetes setelah toner. Cocok digunakan pagi dan malam hari.', size: '30ml',
  },
  {
    id: 3, name: 'Skintific Latic Acid Serum', category: 'Serum', price: 103000, img: img3, tag: 'New',
    detail: 'Serum dengan kandungan lactic acid yang menenangkan kulit kemerahan, mengurangi iritasi, dan membantu mengeksfoliasi kulit secara lembut untuk kulit lebih cerah dan halus.',
    how: 'Aplikasikan 2-3 tetes pada wajah bersih di malam hari. Gunakan sunscreen di pagi hari.', size: '20ml',
  },
  {
    id: 4, name: 'Emina Sun Protection SPF 30', category: 'Suncare', price: 45000, img: img4, tag: 'New',
    detail: 'Formula ringan dengan SPF 30 PA+++ yang memberikan perlindungan optimal dari sinar UV. Tekstur water-based yang tidak lengket, cocok untuk kulit berminyak dan kombinasi.',
    how: 'Aplikasikan sebagai langkah terakhir skincare pagi hari. Reapply setiap 2-3 jam saat beraktivitas di luar.', size: '40ml',
  },
  {
    id: 5, name: 'Skintific Mineral Sunscreen', category: 'Suncare', price: 98000, img: img5, tag: 'Best Seller',
    detail: 'Sunscreen mineral dengan SPF 50+ PA++++ yang memberikan perlindungan maksimal dari UVA dan UVB. Formula no white cast cocok untuk semua jenis kulit termasuk kulit sensitif.',
    how: 'Oleskan secukupnya ke seluruh wajah 15 menit sebelum beraktivitas di luar ruangan.', size: '35ml',
  },
  {
    id: 6, name: 'Glad2Glow Brightening Lip Serum', category: 'Lip', price: 51000, img: img6, tag: 'Trending',
    detail: 'Lip serum dengan kandungan niacinamide dan vitamin C yang efektif mencerahkan bibir gelap, melembabkan, dan memberikan tampilan bibir lebih sehat dan bercahaya.',
    how: 'Oleskan tipis ke bibir pagi dan malam hari. Bisa digunakan sebagai base sebelum lipstik.', size: '8ml',
  },
  {
    id: 7, name: 'Wardah Instaperfect Lip Cream', category: 'Lip', price: 49000, img: img7, tag: 'Popular',
    detail: 'Lip cream dengan tekstur creamy yang lembut di bibir, memberikan warna vivid dan tahan lama. Mengandung pelembab yang menjaga bibir tetap lembut dan tidak kering sepanjang hari.',
    how: 'Oleskan merata pada bibir. Bisa digunakan langsung atau dengan lip liner untuk hasil lebih rapi.', size: '5.5g',
  },
  {
    id: 8, name: 'Y.O.U Soft Velvet Lip Cream', category: 'Lip', price: 39000, img: img8, tag: 'New',
    detail: 'Lip cream dengan tekstur velvet yang sangat ringan namun memberikan warna solid dan tahan lama hingga 8 jam. Formula moisturizing menjaga bibir tidak kering sepanjang hari.',
    how: 'Aplikasikan tipis untuk natural look atau lebih tebal untuk full coverage.', size: '4g',
  },
  {
    id: 9, name: 'MS Glow Facial Wash', category: 'Cleanser', price: 75000, img: img9, tag: 'Popular',
    detail: 'Sabun cuci muka formula gentle yang membersihkan kotoran dan makeup secara menyeluruh tanpa membuat kulit kering. Mengandung bahan aktif pencerah untuk kulit tampak glowing.',
    how: 'Basahi wajah, ambil secukupnya, pijat lembut 30 detik, bilas bersih dengan air.', size: '100ml',
  },
  {
    id: 10, name: 'Hada Labo Gentle Cleanser', category: 'Cleanser', price: 72000, img: img10, tag: 'Trending',
    detail: 'Pembersih wajah ultra gentle yang aman untuk kulit sensitif. Bebas alkohol, pewangi, dan bahan iritan. Menjaga skin barrier tetap sehat dan kulit terasa nyaman setelah dicuci.',
    how: 'Gunakan pagi dan malam. Pijat lembut pada wajah basah lalu bilas bersih dengan air.', size: '100ml',
  },
  {
    id: 11, name: 'Scarlett Brightening Lotion', category: 'Moisturizer', price: 77000, img: img11, tag: 'Trending',
    detail: 'Lotion pencerah dengan kandungan vitamin C dan glutathione yang membantu mencerahkan kulit secara menyeluruh. Tekstur ringan cepat meresap dan tidak lengket di kulit.',
    how: 'Oleskan secukupnya ke seluruh tubuh setelah mandi. Gunakan rutin pagi dan malam hari.', size: '300ml',
  },
  {
    id: 12, name: 'Azarine Moisture Barrier Cream', category: 'Moisturizer', price: 68000, img: img12, tag: 'New',
    detail: 'Krim barrier yang memperkuat lapisan pelindung kulit dan memberikan hidrasi intensif untuk kulit dehidrasi. Mengandung ceramide dan peptide untuk kulit sehat dan kenyal.',
    how: 'Gunakan sebagai langkah terakhir skincare pagi dan malam hari.', size: '50ml',
  },
  {
    id: 13, name: 'Somethinc BHA Toner', category: 'Toner', price: 119000, img: img13, tag: 'Popular',
    detail: 'Toner dengan kandungan BHA 1% yang efektif membersihkan pori-pori, mengurangi komedo, dan mengontrol produksi sebum berlebih untuk kulit berminyak dan berjerawat.',
    how: 'Gunakan kapas untuk mengaplikasikan toner ke wajah setelah mencuci muka. Gunakan malam hari.', size: '150ml',
  },
  {
    id: 14, name: 'Hada Labo Hyaluronic Toner', category: 'Toner', price: 89000, img: img14, tag: 'Best Seller',
    detail: 'Toner dengan 5 jenis hyaluronic acid yang memberikan hidrasi berlapis dan maksimal. Membantu kulit menyerap produk skincare berikutnya dengan lebih optimal dan efektif.',
    how: 'Tuang ke telapak tangan dan tepuk-tepuk lembut ke seluruh wajah hingga meresap.', size: '170ml',
  },
  {
    id: 15, name: 'Wardah Colorfit Foundation', category: 'Foundation', price: 89000, img: img15, tag: 'Popular',
    detail: 'Foundation dengan coverage natural yang meratakan warna kulit dan menutupi noda ringan. Tekstur ringan seperti kulit kedua, tahan lama dan tidak menyumbat pori-pori.',
    how: 'Aplikasikan dengan beauty blender atau brush foundation. Blend hingga merata ke seluruh wajah.', size: '30ml',
  },
  {
    id: 16, name: 'Emina BB Cushion', category: 'Foundation', price: 79000, img: img16, tag: 'Trending',
    detail: 'BB cushion dengan SPF 30 yang memberikan tampilan flawless natural sekaligus melindungi dari sinar matahari. Formula ringan dan breathable untuk kulit nyaman seharian.',
    how: 'Tepuk puff ke cushion lalu aplikasikan ke wajah dengan gerakan menepuk-nepuk ringan.', size: '15g',
  },
  {
    id: 17, name: 'Maybelline Fit Me Foundation', category: 'Foundation', price: 115000, img: img17, tag: 'Best Seller',
    detail: 'Foundation matte dengan coverage medium-full yang tahan lama hingga 24 jam. Formula oil-free mengontrol kilap dan mengecilkan tampilan pori untuk hasil makeup sempurna.',
    how: 'Aplikasikan dengan brush atau beauty blender dari tengah wajah ke luar secara merata.', size: '30ml',
  },
]

const tagColors = {
  'Best Seller': 'linear-gradient(135deg,#e91e8c,#9c27b0)',
  'New':         'linear-gradient(135deg,#43a047,#66bb6a)',
  'Popular':     'linear-gradient(135deg,#fb8c00,#ffa726)',
  'Trending':    'linear-gradient(135deg,#8e24aa,#ab47bc)',
}

function ProductDetail() {
  const { id } = useParams()
  const product = allProducts.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="detail-notfound">
        <span>🌸</span>
        <p>Produk tidak ditemukan</p>
        <Link to="/products" className="back-btn">Kembali ke Produk</Link>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <div className="detail-inner">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span className="bc-current">{product.name}</span>
        </div>

        <div className="detail-container">
          <div className="detail-left">
            <div className="detail-visual">
              <img src={product.img} alt={product.name} className="detail-photo" />
            </div>
            <div className="detail-badges">
              <span className="badge">✓ BPOM Certified</span>
              <span className="badge">✓ Halal</span>
              <span className="badge">✓ Cruelty Free</span>
              <span className="badge">✓ Dermatology Tested</span>
            </div>
          </div>

          <div className="detail-right">
            <div className="detail-top">
              <span className="detail-tag" style={{ background: tagColors[product.tag] || tagColors['Best Seller'] }}>
                {product.tag}
              </span>
              <span className="detail-category">{product.category}</span>
            </div>
            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-price">Rp {product.price.toLocaleString('id-ID')}</p>
            <div className="detail-divider" />
            <div className="detail-section">
              <h4>Deskripsi Produk</h4>
              <p>{product.detail}</p>
            </div>
            <div className="detail-section">
              <h4>Cara Pemakaian</h4>
              <p>{product.how}</p>
            </div>
            <div className="detail-info-row">
              <div className="info-item">
                <span className="info-label">Ukuran</span>
                <span className="info-value">{product.size}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Kategori</span>
                <span className="info-value">{product.category}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value available">● Tersedia</span>
              </div>
            </div>
            <div className="detail-actions">
              <button className="btn-cart">🛒 Tambah ke Keranjang</button>
              <button className="btn-wishlist">🤍</button>
            </div>
            <Link to="/products" className="back-link">← Kembali ke Semua Produk</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail