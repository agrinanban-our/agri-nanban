
import React, { useEffect, useState } from "react";

const districts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore",
  "Cuddalore", "Dharmapuri", "Dindigul", "Erode",
  "Kallakurichi", "Kancheepuram", "Kanniyakumari", "Karur",
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam",
  "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai",
  "Ramanathapuram", "Ranipet", "Salem", "Sivaganga",
  "Tenkasi", "Thanjavur", "Theni", "Thoothukudi",
  "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur",
  "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar"
];

const links = {
  news: "https://www.tnagrisnet.tn.gov.in/home/index/en",
  schemes: "https://www.tnagrisnet.tn.gov.in/home/schemes/en?dept=A",
  market: "https://www.agrimark.tn.gov.in/",
  agmarknet: "https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi",
  pest: "https://agritech.tnau.ac.in/crop_protection/surv_fc_reports%202026.html",
  advisory: "https://agritech.tnau.ac.in/agrometeorologicaladvisory/agro_meteorological_advisory_tnau_district.html",
  machinery: "https://agritech.tnau.ac.in/agricultural_engineering/agriengg_index.html",
  farmer: "https://www.tnagrisnet.tn.gov.in/people_app/dashboard/main/en"
};

const newsItems = [
  {
    en: "Tamil Nadu Agriculture Department – latest announcements and farmer services",
    ta: "தமிழ்நாடு வேளாண்மைத் துறை – புதிய அறிவிப்புகள் மற்றும் விவசாயிகள் சேவைகள்",
    date: "Official portal",
    url: links.news
  },
  {
    en: "Agriculture, Horticulture and Agricultural Engineering schemes – 2026–27",
    ta: "வேளாண்மை, தோட்டக்கலை மற்றும் வேளாண் பொறியியல் திட்டங்கள் – 2026–27",
    date: "2026–27",
    url: links.schemes
  },
  {
    en: "TNAU crop pest and disease surveillance reports – 2026",
    ta: "TNAU பயிர் பூச்சி மற்றும் நோய் கண்காணிப்பு அறிக்கைகள் – 2026",
    date: "2026",
    url: links.pest
  },
  {
    en: "Daily wholesale market prices from agricultural markets",
    ta: "வேளாண் சந்தைகளின் தினசரி மொத்த விலை விவரங்கள்",
    date: "Daily dataset",
    url: links.agmarknet
  }
];

const importantLinks = [
  { icon: "🌱", en: "Agriculture schemes 2026–27", ta: "வேளாண் திட்டங்கள் 2026–27", url: links.schemes },
  { icon: "💰", en: "Market prices", ta: "சந்தை விலைகள்", url: links.market },
  { icon: "🐛", en: "Pest and disease reports", ta: "பூச்சி மற்றும் நோய் அறிக்கைகள்", url: links.pest },
  { icon: "🌦️", en: "District weather advisories", ta: "மாவட்ட வானிலை அறிவுரைகள்", url: links.advisory },
  { icon: "🚜", en: "Farm machinery and services", ta: "வேளாண் இயந்திரங்கள் மற்றும் சேவைகள்", url: links.machinery },
  { icon: "👨‍🌾", en: "Uzhavar farmer services", ta: "உழவர் விவசாயிகள் சேவைகள்", url: links.farmer }
];

const cropGroups = [
  {
    title: "Major crops",
    tamilTitle: "முக்கிய பயிர்கள்",
    items: ["Paddy", "Maize", "Groundnut", "Cotton", "Sugarcane", "Blackgram", "Greengram", "Redgram", "Coconut", "Sesame"]
  },
  {
    title: "Vegetables",
    tamilTitle: "காய்கறிகள்",
    items: ["Tomato", "Onion", "Brinjal", "Bhendi", "Green chilli", "Cabbage", "Cauliflower", "Drumstick", "Carrot", "Potato"]
  },
  {
    title: "Fruits",
    tamilTitle: "பழங்கள்",
    items: ["Mango", "Banana", "Guava", "Papaya", "Grapes", "Pomegranate", "Watermelon", "Lime", "Jackfruit", "Sapota"]
  }
];

const machinery = [
  { name: "Power tiller", range: "₹1.70–2.60 lakh" },
  { name: "Tractor 2WD (up to 20 PTO HP)", range: "₹3.62–4.98 lakh" },
  { name: "Tractor 4WD (up to 20 PTO HP)", range: "₹3.65–6.58 lakh" },
  { name: "Power tiller (above 11 BHP)", range: "₹2.12–2.60 lakh" },
  { name: "Track-type combine harvester", range: "₹23.49–30.50 lakh" },
  { name: "Wheel-type combine harvester", range: "₹32.00–38.62 lakh" }
];

const cropScenarios = [
  { icon: "🌾", name: "Paddy", tamil: "நெல்", note: "Check district crop advisory" },
  { icon: "🌽", name: "Maize", tamil: "மக்காச்சோளம்", note: "Check district crop advisory" },
  { icon: "🥜", name: "Groundnut", tamil: "நிலக்கடலை", note: "Check district crop advisory" },
  { icon: "🥥", name: "Coconut", tamil: "தென்னை", note: "Check district crop advisory" },
  { icon: "🍌", name: "Banana", tamil: "வாழை", note: "Check district crop advisory" },
  { icon: "🥭", name: "Mango", tamil: "மாம்பழம்", note: "Check district crop advisory" }
];

const weatherText = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm"
};

const weatherTamil = {
  0: "வானம் தெளிவு",
  1: "பெரும்பாலும் தெளிவு",
  2: "ஓரளவு மேகமூட்டம்",
  3: "மேகமூட்டம்",
  45: "மூடுபனி",
  48: "மூடுபனி",
  51: "லேசான தூறல்",
  53: "மிதமான தூறல்",
  55: "அடர்ந்த தூறல்",
  61: "லேசான மழை",
  63: "மிதமான மழை",
  65: "கனமழை",
  80: "மழைத் தூறல்",
  81: "மிதமான மழை",
  82: "கனமழை",
  95: "இடியுடன் கூடிய மழை"
};

function MovingText({ children, className = "" }) {
  return (
    <div className={`moving-strip ${className}`}>
      <div className="moving-strip-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </div>
    </div>
  );
}

function SectionTitle({ icon, title, subtitle, link, linkText }) {
  return (
    <div className="board-section-title">
      <div>
        <h3>{icon} {title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {link && (
        <a href={link} target="_blank" rel="noreferrer">
          {linkText || "View details"} ↗
        </a>
      )}
    </div>
  );
}

export default function LiveScenarioBoard({ language = "ta" }) {
  const tamil = language === "ta";
  const [district, setDistrict] = useState("Pudukkottai");
  const [clock, setClock] = useState(new Date());
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [activeCropGroup, setActiveCropGroup] = useState("Major crops");

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const searchUrl =
          "https://geocoding-api.open-meteo.com/v1/search?name=" +
          encodeURIComponent(district) +
          "&count=10&language=en&format=json";

        const searchResponse = await fetch(searchUrl);
        if (!searchResponse.ok) throw new Error("District lookup failed");

        const searchData = await searchResponse.json();
        const matches = (searchData.results || []).filter(
          item => item.country === "India"
        );

        const place =
          matches.find(item => item.admin1 === "Tamil Nadu") ||
          matches.find(item => item.name?.toLowerCase() === district.toLowerCase());

        if (!place) throw new Error("District location not found");

        const weatherUrl =
          "https://api.open-meteo.com/v1/forecast" +
          `?latitude=${place.latitude}` +
          `&longitude=${place.longitude}` +
          "&current=temperature_2m,relative_humidity_2m,apparent_temperature," +
          "precipitation,weather_code,wind_speed_10m" +
          "&daily=temperature_2m_max,temperature_2m_min," +
          "precipitation_sum,precipitation_probability_max" +
          "&timezone=Asia%2FKolkata&forecast_days=4";

        const response = await fetch(weatherUrl);
        if (!response.ok) throw new Error("Weather service unavailable");

        const data = await response.json();

        if (!cancelled) {
          setWeather({ ...data, placeName: place.name });
          setLastUpdated(new Date());
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            tamil
              ? "வானிலைத் தகவலைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
              : "Unable to load weather. Please retry."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadWeather();
    const refresh = setInterval(loadWeather, 15 * 60 * 1000);

    return () => {
      cancelled = true;
      clearInterval(refresh);
    };
  }, [district, tamil, retryCount]);

  const current = weather?.current;
  const daily = weather?.daily;
  const code = current?.weather_code;
  const dateText = clock.toLocaleDateString(tamil ? "ta-IN" : "en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const timeText = clock.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const weatherDescription = tamil
    ? weatherTamil[code] || "வானிலை நிலவரம்"
    : weatherText[code] || "Weather conditions";

  const openLink = url => window.open(url, "_blank", "noopener,noreferrer");

  const selectedGroup =
    cropGroups.find(group => group.title === activeCropGroup) || cropGroups[0];

  return (
    <section className="live-board-new">

      {/* LIVE NEWS TICKER */}
      <div className="board-news-ticker">
        <strong>{tamil ? "சமீபத்திய செய்திகள்" : "LATEST UPDATES"}</strong>
        <div className="board-ticker-window">
          <div className="board-ticker-track">
            {[...newsItems, ...newsItems].map((item, index) => (
              <a
                key={`${item.date}-${index}`}
                href={item.url}
                target="_blank"
                rel="noreferrer"
              >
                {tamil ? item.ta : item.en}
                <small>{item.date}</small>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* IMPORTANT NOTIFICATIONS */}
      <div className="board-alert-ticker">
        <strong>🔔 {tamil ? "முக்கிய அறிவிப்புகள்" : "IMPORTANT NOTIFICATIONS"}</strong>
        <MovingText>
          {tamil
            ? "அரசுத் திட்டத் தகுதி மற்றும் விண்ணப்ப விவரங்களை அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும் • சந்தை விலையை அதன் அறிக்கை தேதியுடன் பார்க்கவும் • பூச்சி மற்றும் நோய் அறிவுரையை மாவட்டம் மற்றும் பயிருக்கு ஏற்ப சரிபார்க்கவும்"
            : "Check scheme eligibility and application details on the official portal • Check market prices with their reported date • Verify pest and disease advisories for the selected district and crop"}
        </MovingText>
      </div>

      {/* DASHBOARD HEADER */}
      <div className="board-main-heading">
        <div>
          <span className="board-live-label">● {tamil ? "விவசாய தகவல் பலகை" : "AGRICULTURE LIVE BOARD"}</span>
          <h2>{tamil ? "தமிழ்நாடு விவசாய நிலவரம்" : "Tamil Nadu Agricultural Dashboard"}</h2>
          <p>{dateText}</p>
        </div>
        <div className="board-clock">
          <small>LIVE CLOCK · IST</small>
          <strong>{timeText}</strong>
        </div>
      </div>

      {/* DISTRICT FILTER */}
      <div className="board-district-filter">
        <label htmlFor="board-district">
          📍 {tamil ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Choose district"}
        </label>
        <select
          id="board-district"
          value={district}
          onChange={event => {
            setDistrict(event.target.value);
            setWeather(null);
            setLastUpdated(null);
          }}
        >
          {districts.map(item => <option key={item}>{item}</option>)}
        </select>
        <span>
          {tamil ? "தேர்ந்தெடுக்கப்பட்டது:" : "Selected district:"} <b>{district}</b>
        </span>
      </div>

      {/* WEATHER FORECAST */}
      <div className="board-weather-layout">
        <div className="board-weather-current">
          <div className="board-card-heading">
            <span>☁️ {tamil ? "மாவட்ட வானிலை" : "DISTRICT WEATHER"}</span>
            <small>{tamil ? "வானிலை முன்னறிவிப்பு" : "Forecast data"}</small>
          </div>

          <h3>{district}</h3>

          {loading && !weather && (
            <p className="board-loading">
              {tamil ? "வானிலை ஏற்றப்படுகிறது..." : "Loading forecast..."}
            </p>
          )}

          {error && (
            <div className="board-error">
              {error}
              <button onClick={() => setRetryCount(value => value + 1)}>
                {tamil ? "மீண்டும் முயற்சி" : "Retry"}
              </button>
            </div>
          )}

          {current && (
            <>
              <div className="board-temperature">
                <strong>{Math.round(current.temperature_2m)}°</strong>
                <span>🌤️</span>
              </div>
              <p className="board-weather-description">{weatherDescription}</p>
              <div className="board-weather-facts">
                <span>💧 {tamil ? "ஈரப்பதம்" : "Humidity"} <b>{current.relative_humidity_2m}%</b></span>
                <span>💨 {tamil ? "காற்று" : "Wind"} <b>{current.wind_speed_10m} km/h</b></span>
                <span>🌧️ {tamil ? "மழை" : "Rain"} <b>{current.precipitation} mm</b></span>
                <span>🌡️ {tamil ? "உணர்வு" : "Feels like"} <b>{Math.round(current.apparent_temperature)}°C</b></span>
              </div>
            </>
          )}

          <div className="board-weather-source">
            {tamil ? "மூலம்: Open-Meteo" : "Source: Open-Meteo"}
            {lastUpdated && ` · ${lastUpdated.toLocaleTimeString("en-IN")}`}
          </div>
        </div>

        <div className="board-weather-forecast">
          <div className="board-card-heading">
            <span>🌦️ {tamil ? "அடுத்த 4 நாட்கள்" : "4-DAY FORECAST"}</span>
            <small>{tamil ? "முன்னறிவிப்பு" : "Forecast"}</small>
          </div>

          {daily?.time?.map((day, index) => (
            <div className="board-forecast-row" key={day}>
              <span>{new Date(`${day}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short" })}</span>
              <span>🌤️</span>
              <b>{Math.round(daily.temperature_2m_max[index])}° / {Math.round(daily.temperature_2m_min[index])}°</b>
              <small>🌧️ {daily.precipitation_probability_max?.[index] ?? "—"}%</small>
            </div>
          ))}

          {!daily && !loading && (
            <p>{tamil ? "முன்னறிவிப்பு கிடைக்கவில்லை" : "Forecast not available"}</p>
          )}
        </div>

        <div className="board-weather-rain">
          <div className="board-card-heading">
            <span>🌧️ {tamil ? "மழை விவரம்" : "RAINFALL"}</span>
          </div>
          {daily ? (
            <>
              <strong>{daily.precipitation_sum?.[0] ?? "—"} <small>mm</small></strong>
              <p>{tamil ? "இன்றைய கணிக்கப்பட்ட மழை" : "Forecast rainfall today"}</p>
              <div className="board-rain-facts">
                <span>{tamil ? "மழை வாய்ப்பு" : "Rain probability"}</span>
                <b>{daily.precipitation_probability_max?.[0] ?? "—"}%</b>
              </div>
              <div className="board-rain-facts">
                <span>{tamil ? "அதிகபட்ச வெப்பநிலை" : "Maximum temperature"}</span>
                <b>{daily.temperature_2m_max?.[0] ?? "—"}°C</b>
              </div>
              <div className="board-rain-facts">
                <span>{tamil ? "குறைந்தபட்ச வெப்பநிலை" : "Minimum temperature"}</span>
                <b>{daily.temperature_2m_min?.[0] ?? "—"}°C</b>
              </div>
            </>
          ) : (
            <p>{tamil ? "தரவு ஏற்றப்படுகிறது..." : "Waiting for forecast..."}</p>
          )}
          <a href={links.advisory} target="_blank" rel="noreferrer">
            {tamil ? "வானிலை அறிவுரை" : "Weather advisory"} →
          </a>
        </div>
      </div>

      {/* NEWS AND IMPORTANT LINKS */}
      <div className="board-two-column">
        <section className="board-white-panel">
          <SectionTitle
            icon="📰"
            title={tamil ? "வேளாண் செய்திகள்" : "Agriculture News"}
            subtitle={tamil ? "அதிகாரப்பூர்வ அறிவிப்புகள்" : "Official announcements"}
            link={links.news}
            linkText={tamil ? "அனைத்து செய்திகள்" : "All news"}
          />
          <div className="board-news-list">
            {newsItems.map((item, index) => (
              <a href={item.url} target="_blank" rel="noreferrer" key={index}>
                <span className="board-news-number">{index + 1}</span>
                <div>
                  <b>{tamil ? item.ta : item.en}</b>
                  <small>{item.date}</small>
                </div>
                <span>↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="board-white-panel board-important-panel">
          <SectionTitle
            icon="🔗"
            title={tamil ? "முக்கிய வேளாண் இணைப்புகள்" : "Important Agricultural Links"}
          />
          <div className="board-important-scroll">
            <div className="board-important-track">
              {[...importantLinks, ...importantLinks].map((item, index) => (
                <a href={item.url} target="_blank" rel="noreferrer" key={index}>
                  <span>{item.icon}</span>
                  <b>{tamil ? item.ta : item.en}</b>
                  <small>↗</small>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* MARKET PRICES */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="💰"
          title={tamil ? "விவசாயப் பொருட்களின் சந்தை விலைகள்" : "Agricultural Market Prices"}
          subtitle={`${district} · ${tamil ? "பயிர், காய்கறி மற்றும் பழங்கள்" : "Crops, vegetables and fruits"}`}
          link={links.market}
          linkText={tamil ? "அனைத்து சந்தை விலைகள்" : "View all market prices"}
        />

        <div className="board-market-tabs">
          {cropGroups.map(group => (
            <button
              key={group.title}
              className={activeCropGroup === group.title ? "active" : ""}
              onClick={() => setActiveCropGroup(group.title)}
            >
              {tamil ? group.tamilTitle : group.title}
            </button>
          ))}
        </div>

        <div className="board-market-grid">
          {selectedGroup.items.map(item => (
            <div className="board-market-item" key={item}>
              <b>{item}</b>
              <span>{tamil ? "சமீபத்திய விலையைப் பார்க்க" : "Check latest reported rate"}</span>
              <a href={links.agmarknet} target="_blank" rel="noreferrer">
                {tamil ? "விலை விவரம் ↗" : "Market rate ↗"}
              </a>
            </div>
          ))}
        </div>

        <p className="board-data-note">
          {tamil
            ? "சந்தை விலைகள் சந்தை, ரகம் மற்றும் அறிக்கை தேதியைப் பொறுத்து மாறும். உறுதிப்படுத்தப்படாத விலைகள் இங்கு காட்டப்படவில்லை."
            : "Market rates vary by market, variety and report date. Unverified prices are not displayed here."}
        </p>
      </section>

      {/* MACHINERY PRICES */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🚜"
          title={tamil ? "வேளாண் இயந்திரங்களின் விலை" : "Agricultural Machinery Cost"}
          subtitle={tamil ? "NABARD 2025–26 வழிகாட்டும் அலகுச் செலவு" : "NABARD 2025–26 indicative unit costs"}
          link={links.machinery}
          linkText={tamil ? "மேலும் இயந்திர விவரங்கள்" : "More machinery details"}
        />

        <div className="board-machinery-grid">
          {machinery.map(item => (
            <div className="board-machinery-item" key={item.name}>
              <span>🚜</span>
              <div>
                <b>{item.name}</b>
                <strong>{item.range}</strong>
              </div>
            </div>
          ))}
        </div>

        <p className="board-data-note">
          {tamil
            ? "இவை NABARD 2025–26 வழிகாட்டும் அலகுச் செலவுகள் மட்டுமே; இன்றைய விற்பனையாளர் விலை அல்லது மாவட்ட வாடகைக் கட்டணம் அல்ல."
            : "These are NABARD 2025–26 indicative unit costs, not today's dealer quotations or district rental charges."}
        </p>
      </section>

      {/* PEST AND DISEASE */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🐛"
          title={tamil ? "பூச்சி மற்றும் நோய் கண்காணிப்பு" : "Pest & Disease Monitoring"}
          subtitle={`${district} · ${tamil ? "மாவட்டத்தைத் தேர்ந்தெடுத்து அதிகாரப்பூர்வ அறிவுரையைச் சரிபார்க்கவும்" : "Check official advisories for the selected district"}`}
          link={links.pest}
          linkText={tamil ? "அனைத்து அறிக்கைகள்" : "All surveillance reports"}
        />

        <div className="board-pest-grid">
          <div>
            <span>🌾</span>
            <b>{tamil ? "நெல்" : "Paddy"}</b>
            <small>{tamil ? "நெல் பயிர் கண்காணிப்பு அறிக்கையைப் பார்க்கவும்" : "Check paddy surveillance reports"}</small>
          </div>
          <div>
            <span>🥥</span>
            <b>{tamil ? "தென்னை" : "Coconut"}</b>
            <small>{tamil ? "தென்னைப் பயிர் அறிவுரையைப் பார்க்கவும்" : "Check coconut crop advisories"}</small>
          </div>
          <div>
            <span>🍌</span>
            <b>{tamil ? "வாழை" : "Banana"}</b>
            <small>{tamil ? "வாழைப் பயிர் அறிவுரையைப் பார்க்கவும்" : "Check banana crop advisories"}</small>
          </div>
          <div>
            <span>🥭</span>
            <b>{tamil ? "மா" : "Mango"}</b>
            <small>{tamil ? "மாம்பயிர் அறிவுரையைப் பார்க்கவும்" : "Check mango crop advisories"}</small>
          </div>
        </div>
        <a className="board-primary-link" href={links.advisory} target="_blank" rel="noreferrer">
          {tamil ? "TNAU / IMD மாவட்ட வேளாண் வானிலை அறிவுரை" : "TNAU / IMD district agricultural advisory"} →
        </a>
      </section>

      {/* CROP SCENARIO */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🌱"
          title={tamil ? "பயிர் நிலவரம்" : "Crop Scenario"}
          subtitle={`${district} · ${tamil ? "பயிர் வாரியான தகவல்" : "Crop-wise information"}`}
          link={links.advisory}
          linkText={tamil ? "மேலும் விவரங்கள்" : "More details"}
        />

        <div className="board-crop-scenario-grid">
          {cropScenarios.map(crop => (
            <a href={links.advisory} target="_blank" rel="noreferrer" key={crop.name}>
              <span>{crop.icon}</span>
              <b>{tamil ? crop.tamil : crop.name}</b>
              <small>{tamil ? "அறிவுரை மற்றும் நிலவரம் பார்க்க ↗" : "View advisory and status ↗"}</small>
            </a>
          ))}
        </div>
      </section>

      {/* SCHEME NOTIFICATION */}
      <section className="board-scheme-banner">
        <div>
          <span>📢</span>
          <div>
            <b>{tamil ? "தமிழ்நாடு அரசு வேளாண் திட்டங்கள் 2026–27" : "Tamil Nadu Agriculture Schemes 2026–27"}</b>
            <p>
              {tamil
                ? "திட்டங்கள், மானியங்கள், தகுதி மற்றும் விண்ணப்ப விவரங்களை அதிகாரப்பூர்வ தளத்தில் பார்க்கவும்."
                : "Check current schemes, subsidies, eligibility and application details on the official portal."}
            </p>
          </div>
        </div>
        <a href={links.schemes} target="_blank" rel="noreferrer">
          {tamil ? "திட்டங்களைப் பார்க்க" : "View schemes"} →
        </a>
      </section>

      <div className="board-footer-note">
        {tamil
          ? "வானிலைத் தரவு 15 நிமிடங்களுக்கு ஒருமுறை புதுப்பிக்கப்படும். மற்ற தகவல்களின் புதுப்பிப்பு அவற்றின் அதிகாரப்பூர்வ மூலத்தைப் பொறுத்தது. மாவட்டம் தேர்வு செய்வது வானிலை மற்றும் காட்சிப்படுத்தப்படும் மாவட்டத் தலைப்புகளை மாற்றும்; ஒவ்வொரு தரவுத் தொகுப்பும் மாவட்ட வாரியாக கிடைக்கிறது என்று அர்த்தமல்ல."
          : "Weather refreshes every 15 minutes. Other information depends on updates from its official source. Selecting a district changes the weather and district labels; it does not mean every dataset is available district-wise."}
      </div>
    </section>
  );
}
