
import './App.css'

function App() {
  const categories = [
    { icon: '🌾', title: 'வேளாண்மை', desc: 'பயிர் சாகுபடி மற்றும் வேளாண் தொழில்நுட்பங்கள்' },
    { icon: '🌻', title: 'தோட்டக்கலை', desc: 'காய்கறிகள், பழங்கள், மலர்கள் மற்றும் தோட்டப் பயிர்கள்' },
    { icon: '🪴', title: 'மண் பற்றிய தகவல்கள்', desc: 'மண் பரிசோதனை, மண் வளம் மற்றும் உர மேலாண்மை' },
    { icon: '🌱', title: 'பயிர் ரகங்கள்', desc: 'பயிர்களின் ரகங்கள் மற்றும் அவற்றின் சிறப்புகள்' },
  ]

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🌱 அக்ரி நண்பன்</div>
        <div className="header-tag">விவசாயிகளின் நம்பிக்கை நண்பன்</div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="welcome">வணக்கம் விவசாய நண்பர்களே!</p>
            <h1>விவசாய அறிவு<br />உங்கள் கையில்</h1>
            <p className="hero-desc">
              நவீன வேளாண்மை, பயிர் பாதுகாப்பு மற்றும் விவசாயத் தகவல்களை
              தமிழில் அறிந்து பயன்பெறுங்கள்.
            </p>
            <button className="explore-btn" onClick={() => document.getElementById('categories').scrollIntoView({ behavior: 'smooth' })}>
              தகவல்களைப் பார்க்க ↓
            </button>
          </div>
          <div className="hero-icon">🌾</div>
        </section>

        <section className="categories" id="categories">
          <h2>வேளாண் தகவல் பிரிவுகள்</h2>
          <p className="section-desc">உங்களுக்கு தேவையான தகவல்களைத் தேர்ந்தெடுக்கவும்</p>

          <div className="category-grid">
            {categories.map((item, index) => (
              <div className="category-card" key={index}>
                <div className="category-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="arrow">→</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>🌱 அக்ரி நண்பன் – விவசாயம் வளரட்டும், விவசாயிகள் வாழட்டும்!</p>
        <p className="copyright">© 2026 அக்ரி நண்பன்</p>
      </footer>
    </div>
  )
}

export default App
