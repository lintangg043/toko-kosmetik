import { useState } from 'react'
import './Contact.css'

const faqs = [
  { q: 'Apakah semua produk original?', a: 'Ya! Semua produk di Lumière Beauty 100% original dan telah bersertifikasi BPOM serta halal.' },
  { q: 'Berapa lama pengiriman?', a: 'Pengiriman reguler 2-4 hari kerja. Untuk same-day delivery tersedia di wilayah Jabodetabek.' },
  { q: 'Apakah bisa retur produk?', a: 'Bisa! Retur dapat dilakukan dalam 7 hari setelah produk diterima jika ada kerusakan atau produk tidak sesuai.' },
  { q: 'Bagaimana cara pembayaran?', a: 'Kami menerima transfer bank, e-wallet (OVO, GoPay, Dana), dan COD untuk wilayah tertentu.' },
]

const quickMessages = [
  'Ingin tahu stok produk',
  'Rekomendasi produk untuk kulit saya',
  'Produk untuk kulit berminyak',
  'Promo dan diskon terkini',
  'Status pengiriman pesanan',
  'Cara retur produk',
]

function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  function handleSend(e) {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setSent(true)
  }

  function handleReset() {
    setName('')
    setMessage('')
    setSent(false)
  }

  return (
    <div className="contact-page">

      <div className="contact-hero">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="ct-star" style={{
            top: (Math.sin(i * 137.5) * 50 + 50) + '%',
            left: (Math.cos(i * 137.5) * 50 + 50) + '%',
            animationDelay: (i * 0.28) + 's',
            fontSize: (Math.sin(i) * 0.4 + 0.7) + 'rem',
          }}>✦</span>
        ))}
        <div className="contact-hero-inner">
          <h1>Hubungi Kami</h1>
          <p>Ada pertanyaan tentang produk? Kami siap membantu kamu!</p>
        </div>
      </div>

      <div className="contact-inner">

        <div className="contact-info">
          {[
            {title: 'WhatsApp', desc: '+62 812-3456-7890', sub: 'Senin - Minggu, 08.00 - 21.00' },
            {title: 'Email', desc: 'hello@lumierebeauty.id', sub: 'Respon dalam 1x24 jam' },
            {title: 'Lokasi', desc: 'Surabaya, Indonesia', sub: 'Tersedia pengiriman ke seluruh Indonesia' },
          ].map((c, i) => (
            <div key={i} className="info-card">
              <span className="info-icon">{c.icon}</span>
              <h3>{c.title}</h3>
              <p className="info-desc">{c.desc}</p>
              <p className="info-sub">{c.sub}</p>
            </div>
          ))}
        </div>

        <div className="contact-main">

          <div className="chat-section">
            <h2>Tanya Produk 🌸</h2>
            <p className="chat-subtitle">Kirim pesan dan tim kami akan segera membalas</p>

            {/* QUICK MESSAGE */}
            <div className="quick-messages">
              <p className="quick-label">Pesan cepat:</p>
              <div className="quick-btns">
                {quickMessages.map((msg, i) => (
                  <button
                    key={i}
                    className="quick-btn"
                    onClick={() => setMessage(msg.slice(2))}
                  >
                    {msg}
                  </button>
                ))}
              </div>
            </div>

            {sent ? (
              <div className="success-box">
                <span className="success-icon">🎉</span>
                <h3>Pesan Terkirim!</h3>
                <p>Terima kasih <strong>{name}</strong>! Tim kami akan segera menghubungimu dalam 1x24 jam.</p>
                <button className="btn-reset" onClick={handleReset}>Kirim Pesan Lagi</button>
              </div>
            ) : (
              <form className="chat-form" onSubmit={handleSend}>
                <div className="form-group">
                  <label>Nama Kamu</label>
                  <input
                    type="text"
                    placeholder="Masukkan nama kamu..."
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Pesan / Pertanyaan</label>
                  <textarea
                    placeholder="Tulis pertanyaanmu tentang produk di sini..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn-send">
                  Kirim Pesan
                </button>
              </form>
            )}
          </div>

          <div className="faq-section">
            <h2>Pertanyaan Umum 💡</h2>
            <p className="chat-subtitle">Temukan jawaban dari pertanyaan yang sering ditanyakan</p>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <div key={i} className={'faq-item' + (openFaq === i ? ' open' : '')}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{f.q}</span>
                    <span className="faq-arrow">{openFaq === i ? '▲' : '▼'}</span>
                  </button>
                  {openFaq === i && (
                    <div className="faq-a">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Contact