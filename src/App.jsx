
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Admin from "./pages/Admin";
import CategoryBrowser from "./pages/CategoryBrowser";
import LiveScenarioBoard from "./pages/LiveScenarioBoard";

import {
  LanguageProvider,
  useLanguage,
} from "./context/LanguageContext";

import { modules, homepageSections } from "./data/modules";
import "./App.css";

const words = {
  ta: {
    tagline: "விவசாய அறிவு உங்கள் கையில்",
    subtitle: "நவீன வேளாண்மை • விவசாயிகள் • தொழில்நுட்பம்",
    home: "முகப்பு",
    agriculture: "வேளாண்மை",
    horticulture: "தோட்டக்கலை",
    soil: "மண் வளம்",
    crops: "பயிர் தகவல்கள்",
    farm: "பண்ணை மேலாண்மை",
    smart: "ஸ்மார்ட் வேளாண்மை",
    updates: "வானிலை மற்றும் சந்தை",
    services: "விவசாயிகள் சேவைகள்",
    search: "தேடுக",
    searchPlaceholder: "விவசாயத் தகவல்களைத் தேடுங்கள்...",
    welcome: "அக்ரி நண்பனுக்கு உங்களை வரவேற்கிறோம்",
    description:
      "விவசாயம், தோட்டக்கலை, மண் வளம், பயிர் பாதுகாப்பு, நவீன தொழில்நுட்பம் மற்றும் அரசு திட்டங்கள் பற்றிய தகவல்களை ஒரே இடத்தில் அறிந்துகொள்ளுங்கள்.",
    explore: "தகவல்களைப் பார்க்க",
    view: "மேலும் அறிய",
    about: "அக்ரி நண்பன் பற்றி",
    aboutText:
      "விவசாயிகளுக்குத் தேவையான வேளாண்மைத் தகவல்கள், தொழில்நுட்பங்கள் மற்றும் சேவைகளை ஒரே தளத்தில் வழங்கும் முயற்சி.",
    useful: "பயனுள்ள தகவல்கள்",
    farmerServices: "விவசாயிகள் சேவைகள்",
    contact: "தொடர்பு மற்றும் உதவி",
    copyright: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    noResults: "தேடலுக்குப் பொருத்தமான தகவல்கள் கிடைக்கவில்லை.",
    profile: "எனது சுயவிவரம்",
    admin: "நிர்வாகம்",
    importantLinks: "முக்கிய வேளாண் இணைப்புகள்",
    importantDescription:
      "வேளாண்மை, தோட்டக்கலை, ஆராய்ச்சி, சந்தை விலை மற்றும் அரசு சேவைகளுக்கான அதிகாரப்பூர்வ இணையதளங்கள்.",
    officialSources: "அதிகாரப்பூர்வ தகவல் மையங்கள்",
    officialDescription:
      "அரசு அறிவிப்புகள் மற்றும் புதிய தகவல்களை அவற்றின் அதிகாரப்பூர்வ இணையதளங்களில் சரிபார்க்கவும்.",
    viewAll: "அனைத்து இணைப்புகளையும் பார்க்க",
  },

  en: {
    tagline: "Agricultural Knowledge at Your Fingertips",
    subtitle: "Modern Agriculture • Farmers • Technology",
    home: "Home",
    agriculture: "Agriculture",
    horticulture: "Horticulture",
    soil: "Soil Health",
    crops: "Crop Information",
    farm: "Farm Management",
    smart: "Smart Agriculture",
    updates: "Weather & Market",
    services: "Farmer Services",
    search: "Search",
    searchPlaceholder: "Search agricultural information...",
    welcome: "Welcome to Agri Nanban",
    description:
      "Explore agriculture, horticulture, soil health, crop protection, modern farming technologies and government schemes in one place.",
    explore: "Explore Information",
    view: "Explore More",
    about: "About Agri Nanban",
    aboutText:
      "A platform bringing agricultural knowledge, technologies and useful services together for farmers.",
    useful: "Useful Information",
    farmerServices: "Farmer Services",
    contact: "Contact & Help",
    copyright: "All rights reserved.",
    noResults: "No matching information found.",
    profile: "My Profile",
    admin: "Admin",
    importantLinks: "Important Agricultural Links",
    importantDescription:
      "Official websites for agriculture, horticulture, research, market prices and government services.",
    officialSources: "Official Information Centres",
    officialDescription:
      "Check the official websites for government announcements and newly published information.",
    viewAll: "View All Links",
  },
};

// Official agricultural information links
const importantLinks = [
  {
    icon: "🌾",
    title: "Tamil Nadu Agriculture Department",
    tamil: "தமிழ்நாடு வேளாண்மைத் துறை",
    description: "Agriculture services, schemes and farmer information",
    url: "https://www.tnagrisnet.tn.gov.in/",
    category: "Agriculture",
  },
  {
    icon: "🌳",
    title: "Tamil Nadu Horticulture Department",
    tamil: "தமிழ்நாடு தோட்டக்கலைத் துறை",
    description: "Horticulture schemes, crop guidance and services",
    url: "https://tnhorticulture.tn.gov.in/",
    category: "Horticulture",
  },
  {
    icon: "🎓",
    title: "Tamil Nadu Agricultural University",
    tamil: "தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம்",
    description: "Crop technologies, varieties, research and education",
    url: "https://tnau.ac.in/",
    category: "Research",
  },
  {
    icon: "🔬",
    title: "TNAU Agritech Portal",
    tamil: "TNAU வேளாண் தொழில்நுட்பத் தகவல்கள்",
    description: "Crop production, pest management and farm technologies",
    url: "https://agritech.tnau.ac.in/",
    category: "Technology",
  },
  {
    icon: "💰",
    title: "Tamil Nadu Agricultural Marketing",
    tamil: "வேளாண் விற்பனை மற்றும் வணிகத் துறை",
    description: "Commodity prices, Uzhavar Sandhai and market information",
    url: "https://agrimark.tn.gov.in/",
    category: "Market",
  },
  {
    icon: "📊",
    title: "AGMARKNET Daily Market Prices",
    tamil: "தேசிய வேளாண் சந்தை விலைகள்",
    description: "Daily mandi prices and commodity arrivals",
    url: "https://agmarknet.gov.in/",
    category: "Market",
  },
  {
    icon: "🌦️",
    title: "India Meteorological Department",
    tamil: "இந்திய வானிலை ஆய்வு மையம்",
    description: "Weather forecasts, rainfall and warnings",
    url: "https://mausam.imd.gov.in/",
    category: "Weather",
  },
  {
    icon: "🌱",
    title: "ICAR",
    tamil: "இந்திய வேளாண் ஆராய்ச்சி நிறுவனம்",
    description: "National agricultural research and technologies",
    url: "https://icar.org.in/",
    category: "Research",
  },
  {
    icon: "🚜",
    title: "Agricultural Mechanization Portal",
    tamil: "வேளாண் இயந்திரமயமாக்கல்",
    description: "Agricultural machinery and subsidy information",
    url: "https://agrimachinery.nic.in/",
    category: "Machinery",
  },
  {
    icon: "📢",
    title: "Tamil Nadu Government Schemes",
    tamil: "தமிழ்நாடு அரசு வேளாண் திட்டங்கள்",
    description: "Agriculture department schemes and applications",
    url: "https://www.tnagrisnet.tn.gov.in/home/schemes/en?dept=A",
    category: "Schemes",
  },
  {
    icon: "🧪",
    title: "Soil Health Card",
    tamil: "மண் வள அட்டை",
    description: "Soil testing and soil health services",
    url: "https://soilhealth.dac.gov.in/",
    category: "Soil",
  },
  {
    icon: "🛒",
    title: "e-NAM",
    tamil: "தேசிய வேளாண் சந்தை",
    description: "Electronic National Agriculture Market",
    url: "https://enam.gov.in/",
    category: "Market",
  },
];

const updateSources = [
  {
    icon: "🌾",
    title: "Agriculture Department Updates",
    tamil: "வேளாண்மைத் துறை அறிவிப்புகள்",
    url: "https://www.tnagrisnet.tn.gov.in/",
  },
  {
    icon: "🌳",
    title: "Horticulture Updates",
    tamil: "தோட்டக்கலைத் துறை அறிவிப்புகள்",
    url: "https://tnhorticulture.tn.gov.in/",
  },
  {
    icon: "🎓",
    title: "TNAU Research & Announcements",
    tamil: "TNAU ஆராய்ச்சி மற்றும் அறிவிப்புகள்",
    url: "https://tnau.ac.in/",
  },
  {
    icon: "🌦️",
    title: "Weather Advisories",
    tamil: "வானிலை அறிவுரைகள்",
    url: "https://mausam.imd.gov.in/",
  },
  {
    icon: "💰",
    title: "Market Price Updates",
    tamil: "சந்தை விலை அறிவிப்புகள்",
    url: "https://agrimark.tn.gov.in/",
  },
];

function SiteHeader() {
  const { language, changeLanguage } = useLanguage();
  const t = words[language] || words.ta;
  const [search, setSearch] = useState("");
  const location = useLocation();

  const navigation = [
    { label: t.home, path: "/" },
    { label: t.agriculture, path: "/agriculture" },
    { label: t.horticulture, path: "/horticulture" },
    { label: t.soil, path: "/about-soil" },
    { label: t.crops, path: "/varieties" },
    { label: t.farm, path: "/crop-calendar" },
    { label: t.smart, path: "/crop-doctor" },
    { label: t.updates, path: "/weather" },
    { label: t.services, path: "/learning" },
  ];

  function handleSearch(event) {
    event.preventDefault();

    const term = search.trim().toLowerCase();
    if (!term) return;

    const match = modules.find((item) =>
      `${item.ta} ${item.en} ${item.id}`
        .toLowerCase()
        .includes(term)
    );

    if (match) {
      window.location.href = match.path;
    } else {
      window.location.href = `/?search=${encodeURIComponent(search)}`;
    }
  }

  return (
    <>
      <header className="main-header">
        <Link to="/" className="header-logo">
          <div className="logo-symbol">🌱</div>
          <span>
            AGRI
            <br />
            NANBAN
          </span>
        </Link>

        <div className="header-title">
          <h1>AGRI NANBAN</h1>
          <p>{t.tagline}</p>
          <small>{t.subtitle}</small>
        </div>

        <div className="header-account">
          <div className="language-switch">
            <button
              className={language === "ta" ? "selected" : ""}
              onClick={() => changeLanguage("ta")}
            >
              தமிழ்
            </button>

            <button
              className={language === "en" ? "selected" : ""}
              onClick={() => changeLanguage("en")}
            >
              English
            </button>
          </div>

          <Link to="/profile" className="profile-link">
            👤 {t.profile}
          </Link>
        </div>
      </header>

      <nav className="main-navigation">
        <div className="nav-links">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={
                location.pathname === item.path ? "nav-active" : ""
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.searchPlaceholder}
          />
          <button type="submit" aria-label={t.search}>
            ⌕
          </button>
        </form>
      </nav>
    </>
  );
}

// Moving strip of official information sources
function AgricultureUpdateTicker() {
  const { language } = useLanguage();

  return (
    <section className="agri-update-ticker">
      <div className="ticker-label">
        <span className="ticker-live-dot" />
        {language === "ta" ? "முக்கிய வேளாண் தகவல்கள்" : "AGRICULTURE UPDATES"}
      </div>

      <div className="ticker-window">
        <div className="ticker-track">
          {[...updateSources, ...updateSources].map((item, index) => (
            <a
              key={`${item.title}-${index}`}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="ticker-item"
            >
              <span>{item.icon}</span>
              {language === "ta" ? item.tamil : item.title}
              <b>↗</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// Large important links section
function ImportantAgricultureLinks() {
  const { language } = useLanguage();
  const t = words[language] || words.ta;

  return (
    <section className="important-links-section">
      <div className="important-links-heading">
        <div>
          <span className="important-links-kicker">
            AGRI NANBAN · USEFUL RESOURCES
          </span>
          <h2>{t.importantLinks}</h2>
          <p>{t.importantDescription}</p>
        </div>
        <span className="important-links-heading-icon">🔗</span>
      </div>

      <div className="important-links-grid">
        {importantLinks.map((item) => (
          <a
            className="important-link-card"
            href={item.url}
            key={item.title}
            target="_blank"
            rel="noreferrer"
          >
            <div className="important-link-icon">{item.icon}</div>

            <div className="important-link-content">
              <span className="important-link-category">
                {item.category}
              </span>
              <h3>{language === "ta" ? item.tamil : item.title}</h3>
              <p>{item.description}</p>
              <strong>
                {language === "ta" ? "இணையதளத்தைத் திறக்க" : "Open Website"}
                <span> ↗</span>
              </strong>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function SiteFooter() {
  const { language } = useLanguage();
  const t = words[language] || words.ta;

  return (
    <footer className="main-footer">
      <div className="footer-columns">
        <div className="footer-about">
          <h3>🌱 AGRI NANBAN</h3>
          <p>{t.aboutText}</p>
          <p><strong>{t.tagline}</strong></p>
        </div>

        <div>
          <h3>{t.about}</h3>
          <Link to="/agriculture">{t.agriculture}</Link>
          <Link to="/horticulture">{t.horticulture}</Link>
          <Link to="/about-soil">{t.soil}</Link>
          <Link to="/varieties">{t.crops}</Link>
        </div>

        <div>
          <h3>{t.useful}</h3>
          <Link to="/weather">{t.updates}</Link>
          <Link to="/government-schemes">
            {language === "ta" ? "அரசுத் திட்டங்கள்" : "Government Schemes"}
          </Link>
          <Link to="/learning">
            {language === "ta" ? "கற்றல்" : "Learning"}
          </Link>
          <Link to="/agri-jobs">
            {language === "ta" ? "வேளாண் வேலைவாய்ப்புகள்" : "Agriculture Jobs"}
          </Link>
        </div>

        <div>
          <h3>{t.contact}</h3>
          <p>
            {language === "ta"
              ? "விவசாயத் தகவல்கள் மற்றும் சேவைகள்"
              : "Agricultural information and services"}
          </p>
          <Link to="/offices">
            {language === "ta" ? "வேளாண்மை அலுவலகங்கள்" : "Agriculture Offices"}
          </Link>
          <Link to="/admin">{t.admin}</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} AGRI NANBAN. {t.copyright}
        </span>
        <span>{t.tagline}</span>
      </div>
    </footer>
  );
}

function HomePage() {
  const { language } = useLanguage();
  const t = words[language] || words.ta;

  const [search, setSearch] = useState(
    new URLSearchParams(window.location.search).get("search") || ""
  );

  const visibleModules = modules.filter(
    (item) =>
      item.section &&
      `${item.ta} ${item.en} ${item.id}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <section className="agri-hero">
        <div className="hero-shade">
          <div className="hero-inner">
            <span className="hero-tag">
              🌾 AGRI NANBAN – FARMER KNOWLEDGE PORTAL
            </span>

            <h2>{t.welcome}</h2>
            <p>{t.description}</p>

            <a href="#agri-sections" className="hero-action">
              {t.explore} <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <main className="home-content" id="agri-sections">
        <div className="home-intro">
          <span className="intro-label">AGRI NANBAN</span>
          <h2>
            {language === "ta"
              ? "வேளாண்மை மற்றும் விவசாயிகள் தகவல் மையம்"
              : "Agriculture & Farmers Information Centre"}
          </h2>
          <p>
            {language === "ta"
              ? "உங்களுக்குத் தேவையான தகவல்களைத் தேர்ந்தெடுத்து அறிந்துகொள்ளுங்கள்."
              : "Choose a category and explore the information you need."}
          </p>
        </div>

        {/* Moving agriculture information sources */}
        <AgricultureUpdateTicker />

        {/* District-wise weather, prices and agriculture information */}
        <LiveScenarioBoard language={language} />

        {/* Important official agricultural websites */}
        <ImportantAgricultureLinks />

        <div className="home-search">
          <span>🔍</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.searchPlaceholder}
          />
          {search && (
            <button onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {homepageSections.map((section) => {
          const items = visibleModules.filter(
            (item) => item.section === section.id
          );

          if (!items.length) return null;

          return (
            <section className="content-section" key={section.id}>
              <div className="content-section-title">
                <div>
                  <span>AGRI NANBAN / {section.id.toUpperCase()}</span>
                  <h2>{language === "ta" ? section.ta : section.en}</h2>
                </div>
                <span className="section-number">{items.length}</span>
              </div>

              <div className="agri-card-grid">
                {items.map((item) => (
                  <Link
                    to={item.path}
                    className="agri-card"
                    key={item.id}
                  >
                    <div className="agri-card-image">
                      <img
                        src={item.image}
                        alt={language === "ta" ? item.ta : item.en}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="agri-card-icon">{item.icon}</span>
                    </div>

                    <div className="agri-card-info">
                      <h3>{language === "ta" ? item.ta : item.en}</h3>
                      <span>{t.view} <b>→</b></span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {visibleModules.length === 0 && (
          <p className="empty-search">{t.noResults}</p>
        )}
      </main>
    </>
  );
}

function ModulePage({ module }) {
  const { language } = useLanguage();

  return (
    <main className="inner-page">
      <div className="inner-page-banner">
        <span>{module.icon}</span>
        <h2>{language === "ta" ? module.ta : module.en}</h2>
        <p>
          {language === "ta"
            ? "விவசாய அறிவு உங்கள் கையில்"
            : "Agricultural Knowledge at Your Fingertips"}
        </p>
      </div>

      <div className="inner-page-content">
        <Link to="/" className="back-home">
          ← {language === "ta" ? "முகப்புக்குத் திரும்ப" : "Back to Home"}
        </Link>
        <CategoryBrowser module={module} language={language} />
      </div>
    </main>
  );
}

function ProfilePage() {
  const { language } = useLanguage();

  return (
    <main className="inner-page">
      <div className="inner-page-content">
        <Link to="/" className="back-home">
          ← {language === "ta" ? "முகப்புக்குத் திரும்ப" : "Back to Home"}
        </Link>

        <h2>
          {language === "ta" ? "எனது சுயவிவரம்" : "My Profile"}
        </h2>

        <p>
          {language === "ta"
            ? "சுயவிவர வசதி அடுத்த கட்டத்தில் இணைக்கப்படும்."
            : "Profile functionality will be connected in a later stage."}
        </p>
      </div>
    </main>
  );
}

function AppContent() {
  return (
    <>
      <SiteHeader />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/profile" element={<ProfilePage />} />

        {modules
          .filter((item) => item.section)
          .map((item) => (
            <Route
              key={item.id}
              path={item.path}
              element={<ModulePage module={item} />}
            />
          ))}

        <Route path="*" element={<HomePage />} />
      </Routes>

      <SiteFooter />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LanguageProvider>
  );
}
