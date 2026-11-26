
import React, { useEffect, useMemo, useState } from "react";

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

const cropGroups = [
  {
    title: "Major crops",
    ta: "முக்கிய பயிர்கள்",
    items: [
      "Paddy", "Maize", "Groundnut", "Cotton", "Sugarcane",
      "Blackgram", "Greengram", "Redgram", "Coconut", "Sesame"
    ]
  },
  {
    title: "Vegetables",
    ta: "காய்கறிகள்",
    items: [
      "Tomato", "Onion", "Brinjal", "Bhendi", "Green chilli",
      "Cabbage", "Cauliflower", "Drumstick", "Carrot", "Potato"
    ]
  },
  {
    title: "Fruits",
    ta: "பழங்கள்",
    items: [
      "Mango", "Banana", "Guava", "Papaya", "Grapes",
      "Pomegranate", "Watermelon", "Lime", "Jackfruit", "Sapota"
    ]
  }
];

// Common names used in mandi datasets
const commodityAliases = {
  paddy: ["paddy", "rice", "dhan"],
  maize: ["maize", "corn"],
  groundnut: ["groundnut", "peanut"],
  cotton: ["cotton"],
  sugarcane: ["sugarcane"],
  blackgram: ["black gram", "blackgram", "urad", "urd"],
  greengram: ["green gram", "greengram", "moong"],
  redgram: ["red gram", "redgram", "arhar", "tur"],
  coconut: ["coconut"],
  sesame: ["sesame", "gingelly", "til"],
  tomato: ["tomato"],
  onion: ["onion"],
  brinjal: ["brinjal", "eggplant"],
  bhendi: ["bhendi", "bhindi", "okra"],
  "green chilli": ["green chilli", "green chili", "chilli", "chili"],
  cabbage: ["cabbage"],
  cauliflower: ["cauliflower"],
  drumstick: ["drumstick", "moringa"],
  carrot: ["carrot"],
  potato: ["potato"],
  mango: ["mango"],
  banana: ["banana"],
  guava: ["guava"],
  papaya: ["papaya"],
  grapes: ["grapes"],
  pomegranate: ["pomegranate"],
  watermelon: ["watermelon"],
  lime: ["lime", "lemon"],
  jackfruit: ["jackfruit"],
  sapota: ["sapota", "chikoo", "chiku"]
};

const importantLinks = [
  { icon: "🌱", en: "Agriculture schemes", ta: "வேளாண் திட்டங்கள்", url: links.schemes },
  { icon: "💰", en: "Market prices", ta: "சந்தை விலைகள்", url: links.market },
  { icon: "🐛", en: "Pest and disease reports", ta: "பூச்சி மற்றும் நோய் அறிக்கைகள்", url: links.pest },
  { icon: "🌦️", en: "District weather advisories", ta: "மாவட்ட வானிலை அறிவுரைகள்", url: links.advisory },
  { icon: "🚜", en: "Farm machinery", ta: "வேளாண் இயந்திரங்கள்", url: links.machinery },
  { icon: "👨‍🌾", en: "Farmer services", ta: "விவசாயிகள் சேவைகள்", url: links.farmer }
];

const cropScenarios = [
  { icon: "🌾", name: "Paddy", ta: "நெல்" },
  { icon: "🌽", name: "Maize", ta: "மக்காச்சோளம்" },
  { icon: "🥜", name: "Groundnut", ta: "நிலக்கடலை" },
  { icon: "🥥", name: "Coconut", ta: "தென்னை" },
  { icon: "🍌", name: "Banana", ta: "வாழை" },
  { icon: "🥭", name: "Mango", ta: "மா" }
];

const machinery = [
  { name: "Power tiller", range: "₹1.70–2.60 lakh" },
  { name: "Tractor 2WD (up to 20 PTO HP)", range: "₹3.62–4.98 lakh" },
  { name: "Tractor 4WD (up to 20 PTO HP)", range: "₹3.65–6.58 lakh" },
  { name: "Power tiller (above 11 BHP)", range: "₹2.12–2.60 lakh" },
  { name: "Track-type combine harvester", range: "₹23.49–30.50 lakh" },
  { name: "Wheel-type combine harvester", range: "₹32.00–38.62 lakh" }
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

function money(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) return "—";

  return `₹${number.toLocaleString("en-IN", {
    maximumFractionDigits: 2
  })}`;
}

function formatDate(value) {
  if (!value) return "Date not supplied";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function matchesCrop(record, crop) {
  const commodity = String(record.commodity || "").toLowerCase();
  const key = crop.toLowerCase();

  const aliases = commodityAliases[key] || [key];

  return aliases.some(alias => commodity.includes(alias));
}

export default function LiveScenarioBoard({ language = "ta" }) {
  const tamil = language === "ta";

  const [district, setDistrict] = useState("Pudukkottai");
  const [clock, setClock] = useState(new Date());

  // WEATHER STATES
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");
  const [weatherUpdated, setWeatherUpdated] = useState(null);
  const [weatherRetry, setWeatherRetry] = useState(0);

  // MARKET PRICE STATES
  const [marketPrices, setMarketPrices] = useState([]);
  const [marketLoading, setMarketLoading] = useState(false);
  const [marketError, setMarketError] = useState("");
  const [marketUpdated, setMarketUpdated] = useState(null);
  const [marketRetry, setMarketRetry] = useState(0);

  const [activeCropGroup, setActiveCropGroup] = useState("Major crops");

  // NEWS STATES
  const [newsItems, setNewsItems] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [updatesLoading, setUpdatesLoading] = useState(false);

  // LIVE CLOCK
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // DISTRICT WEATHER
  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      setWeatherLoading(true);
      setWeatherError("");

      try {
        const searchUrl =
          "https://geocoding-api.open-meteo.com/v1/search?name=" +
          encodeURIComponent(district) +
          "&count=10&language=en&format=json";

        const searchResponse = await fetch(searchUrl);

        if (!searchResponse.ok) {
          throw new Error("District lookup failed");
        }

        const searchData = await searchResponse.json();

        const matches = (searchData.results || []).filter(
          item => item.country === "India"
        );

        const place =
          matches.find(item => item.admin1 === "Tamil Nadu") ||
          matches.find(item =>
            item.name?.toLowerCase() === district.toLowerCase()
          );

        if (!place) {
          throw new Error("District location not found");
        }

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

        if (!response.ok) {
          throw new Error("Weather service unavailable");
        }

        const data = await response.json();

        if (!cancelled) {
          setWeather({ ...data, placeName: place.name });
          setWeatherUpdated(new Date());
        }
      } catch {
        if (!cancelled) {
          setWeatherError(
            tamil
              ? "வானிலைத் தகவலைப் பெற முடியவில்லை."
              : "Unable to load weather. Please retry."
          );
        }
      } finally {
        if (!cancelled) setWeatherLoading(false);
      }
    }

    loadWeather();

    const refresh = setInterval(
      loadWeather,
      15 * 60 * 1000
    );

    return () => {
      cancelled = true;
      clearInterval(refresh);
    };
  }, [district, tamil, weatherRetry]);

  // DISTRICT MARKET PRICES
  useEffect(() => {
    let cancelled = false;

    async function loadMarketPrices() {
      setMarketLoading(true);
      setMarketError("");
      setMarketPrices([]);

      try {
        const response = await fetch(
          `/api/market-prices?district=${encodeURIComponent(district)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || "Market price service is unavailable."
          );
        }

        if (!cancelled) {
          setMarketPrices(
            Array.isArray(data.records) ? data.records : []
          );

          setMarketUpdated(
            data.fetchedAt || new Date().toISOString()
          );
        }
      } catch (error) {
        if (!cancelled) {
          setMarketError(error.message);
          setMarketPrices([]);
        }
      } finally {
        if (!cancelled) {
          setMarketLoading(false);
        }
      }
    }

    loadMarketPrices();

    const refresh = setInterval(
      loadMarketPrices,
      30 * 60 * 1000
    );

    return () => {
      cancelled = true;
      clearInterval(refresh);
    };
  }, [district, marketRetry]);

  // DISTRICT NEWS AND GOVERNMENT ANNOUNCEMENTS
  useEffect(() => {
    let cancelled = false;

    async function loadUpdates() {
      setUpdatesLoading(true);

      try {
        const response = await fetch(
          `/api/agri-updates?district=${encodeURIComponent(district)}`
        );

        if (!response.ok) {
          throw new Error("Updates not available");
        }

        const data = await response.json();

        if (!cancelled) {
          setNewsItems(
            Array.isArray(data.news) ? data.news : []
          );

          setAnnouncements(
            Array.isArray(data.announcements)
              ? data.announcements
              : []
          );
        }
      } catch {
        if (!cancelled) {
          setNewsItems([]);
          setAnnouncements([]);
        }
      } finally {
        if (!cancelled) {
          setUpdatesLoading(false);
        }
      }
    }

    loadUpdates();

    const refresh = setInterval(
      loadUpdates,
      15 * 60 * 1000
    );

    return () => {
      cancelled = true;
      clearInterval(refresh);
    };
  }, [district]);

  // WEATHER VALUES
  const current = weather?.current;
  const daily = weather?.daily;
  const code = current?.weather_code;

  const dateText = clock.toLocaleDateString(
    tamil ? "ta-IN" : "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  );

  const timeText = clock.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const weatherDescription = tamil
    ? weatherTamil[code] || "வானிலை நிலவரம்"
    : weatherText[code] || "Weather conditions";

  const selectedGroup =
    cropGroups.find(
      group => group.title === activeCropGroup
    ) || cropGroups[0];

  // FILTER MARKET PRICES BY SELECTED CROP GROUP
  const visiblePrices = useMemo(() => {
    return marketPrices.filter(record =>
      selectedGroup.items.some(crop =>
        matchesCrop(record, crop)
      )
    );
  }, [marketPrices, selectedGroup]);

  const tickerNews = newsItems.length
    ? newsItems
    : [{
        title: tamil
          ? "சரிபார்க்கப்பட்ட புதிய வேளாண் செய்திகள் தற்போது கிடைக்கவில்லை."
          : "No verified live agriculture headlines are available right now.",
        url: links.news
      }];

  const tickerAnnouncements = announcements.length
    ? announcements
    : [{
        title: tamil
          ? "அரசுத் திட்ட அறிவிப்புகள் மற்றும் விண்ணப்பத் தேதிகளை அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்."
          : "Check government scheme announcements, eligibility and application dates on the official portal.",
        url: links.schemes
      }];

  const weatherForecastRows = daily?.time || [];

  return (
    <section className="live-board-new">

      {/* AGRICULTURE NEWS TICKER */}
      <div className="board-news-ticker">
        <strong>
          {tamil ? "வேளாண் செய்திகள்" : "AGRICULTURE NEWS"}
        </strong>

        <div className="board-ticker-window">
          <div className="board-ticker-track">
            {[...tickerNews, ...tickerNews].map((item, index) => (
              <a
                key={`news-${index}`}
                href={item.url || links.news}
                target="_blank"
                rel="noreferrer"
              >
                {item.title || item.headline}
                {item.date && (
                  <small>{formatDate(item.date)}</small>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* GOVERNMENT ANNOUNCEMENTS TICKER */}
      <div className="board-alert-ticker">
        <strong>
          🔔 {tamil ? "அரசு அறிவிப்புகள்" : "GOVERNMENT ANNOUNCEMENTS"}
        </strong>

        <div className="moving-strip">
          <div className="moving-strip-track">
            {[...tickerAnnouncements, ...tickerAnnouncements].map(
              (item, index) => (
                <a
                  key={`announcement-${index}`}
                  href={item.url || links.schemes}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.title || item.headline}
                  {item.date && (
                    <small>{formatDate(item.date)}</small>
                  )}
                </a>
              )
            )}
          </div>
        </div>
      </div>

      {/* DASHBOARD HEADING */}
      <div className="board-main-heading">
        <div>
          <span className="board-live-label">
            ● {tamil ? "விவசாய தகவல் பலகை" : "AGRICULTURE LIVE BOARD"}
          </span>

          <h2>
            {tamil
              ? "தமிழ்நாடு விவசாய நிலவரம்"
              : "Tamil Nadu Agricultural Dashboard"}
          </h2>

          <p>{dateText}</p>
        </div>

        <div className="board-clock">
          <small>LIVE CLOCK · IST</small>
          <strong>{timeText}</strong>
        </div>
      </div>

      {/* DISTRICT SELECTOR */}
      <div className="board-district-filter">
        <label htmlFor="board-district">
          📍 {tamil ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Select your district"}
        </label>

        <select
          id="board-district"
          value={district}
          onChange={event => setDistrict(event.target.value)}
        >
          {districts.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <span>
          {tamil ? "தேர்ந்தெடுக்கப்பட்டது:" : "Selected district:"}{" "}
          <b>{district}</b>
        </span>
      </div>

      {/* MARKET PRICES - FIRST MAIN SECTION */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="💰"
          title={
            tamil
              ? "விவசாயப் பொருட்களின் சந்தை விலைகள்"
              : "Agricultural Market Prices"
          }
          subtitle={`${district} · ${
            tamil ? "தினசரி சந்தை அறிக்கை" : "Daily mandi price reports"
          }`}
          link={links.market}
          linkText={
            tamil ? "அனைத்து சந்தை விலைகள்" : "Official market portal"
          }
        />

        <div className="board-market-tabs">
          {cropGroups.map(group => (
            <button
              key={group.title}
              className={
                activeCropGroup === group.title ? "active" : ""
              }
              onClick={() => setActiveCropGroup(group.title)}
            >
              {tamil ? group.ta : group.title}
            </button>
          ))}
        </div>

        {marketLoading && (
          <p className="board-loading">
            {tamil
              ? "சந்தை விலைகள் ஏற்றப்படுகின்றன..."
              : "Loading reported market prices..."}
          </p>
        )}

        {marketError && !marketLoading && (
          <div className="board-error">
            {tamil
              ? "சந்தை விலைத் தகவலைப் பெற முடியவில்லை."
              : "Unable to load market prices."}

            <p>{marketError}</p>

            <button
              onClick={() => setMarketRetry(value => value + 1)}
            >
              {tamil ? "மீண்டும் முயற்சி" : "Retry"}
            </button>

            <a
              href={links.agmarknet}
              target="_blank"
              rel="noreferrer"
            >
              {tamil
                ? "அதிகாரப்பூர்வ தரவைப் பார்க்க"
                : "Check official market data"} ↗
            </a>
          </div>
        )}

        {!marketLoading &&
          !marketError &&
          visiblePrices.length === 0 && (
            <p className="board-data-note">
              {tamil
                ? `${district} மாவட்டத்திற்கு தேர்ந்தெடுத்த பயிர் வகையில் சந்தை பதிவு கிடைக்கவில்லை.`
                : `No matching reported prices were returned for ${district} in this crop group. Try another crop group or check the official market portal.`}
            </p>
          )}

        <div className="board-market-grid">
          {visiblePrices.map((item, index) => (
            <div
              className="board-market-item"
              key={`${item.commodity}-${item.market}-${index}`}
            >
              <b>{item.commodity}</b>

              <span>
                {item.market || district}
                {item.variety ? ` · ${item.variety}` : ""}
              </span>

              <strong>
                {money(item.modal_price)} / quintal
              </strong>

              <small>
                {tamil ? "குறைந்த விலை" : "Min"}:{" "}
                {money(item.min_price)}
                {" · "}
                {tamil ? "அதிக விலை" : "Max"}:{" "}
                {money(item.max_price)}
              </small>

              <small>
                {tamil ? "கிலோவுக்கு" : "Approx. per kg"}:{" "}
                {item.modal_price !== "" &&
                item.modal_price !== null &&
                Number.isFinite(Number(item.modal_price))
                  ? money(Number(item.modal_price) / 100)
                  : "—"}
              </small>

              <small>
                {tamil ? "அறிக்கை தேதி" : "Arrival date"}:{" "}
                {formatDate(item.arrival_date)}
              </small>

              <a
                href={links.agmarknet}
                target="_blank"
                rel="noreferrer"
              >
                {tamil
                  ? "அதிகாரப்பூர்வ விவரம் ↗"
                  : "Official details ↗"}
              </a>
            </div>
          ))}
        </div>

        <p className="board-data-note">
          {tamil
            ? "விலைகள் ₹/குவிண்டால் அடிப்படையில் காட்டப்படுகின்றன. ₹/கிலோ என்பது குவிண்டால் விலையை 100-ஆல் வகுத்த மதிப்பு. சந்தை, ரகம் மற்றும் அறிக்கை தேதியைப் பொறுத்து விலைகள் மாறும்."
            : "Prices are reported in ₹/quintal. Approximate ₹/kg is calculated by dividing by 100. Prices vary by market, variety and reporting date; they are not guaranteed farm-gate prices."}
        </p>

        {marketUpdated && (
          <small className="board-data-note">
            {tamil ? "தரவு பெறப்பட்ட நேரம்:" : "Data fetched:"}{" "}
            {new Date(marketUpdated).toLocaleString("en-IN")}
            {" · Source: data.gov.in / AGMARKNET"}
          </small>
        )}
      </section>

      {/* WEATHER */}
      <div className="board-weather-layout">

        <div className="board-weather-current">
          <div className="board-card-heading">
            <span>
              ☁️ {tamil ? "மாவட்ட வானிலை" : "DISTRICT WEATHER"}
            </span>
            <small>
              {tamil ? "வானிலை முன்னறிவிப்பு" : "Forecast data"}
            </small>
          </div>

          <h3>{district}</h3>

          {weatherLoading && !weather && (
            <p className="board-loading">
              {tamil ? "வானிலை ஏற்றப்படுகிறது..." : "Loading forecast..."}
            </p>
          )}

          {weatherError && (
            <div className="board-error">
              {weatherError}
              <button
                onClick={() => setWeatherRetry(value => value + 1)}
              >
                {tamil ? "மீண்டும் முயற்சி" : "Retry"}
              </button>
            </div>
          )}

          {current && (
            <>
              <div className="board-temperature">
                <strong>
                  {Math.round(current.temperature_2m)}°C
                </strong>
                <span>🌤️</span>
              </div>

              <p className="board-weather-description">
                {weatherDescription}
              </p>

              <div className="board-weather-facts">
                <span>
                  💧 {tamil ? "ஈரப்பதம்" : "Humidity"}{" "}
                  <b>{current.relative_humidity_2m}%</b>
                </span>

                <span>
                  💨 {tamil ? "காற்று" : "Wind"}{" "}
                  <b>{current.wind_speed_10m} km/h</b>
                </span>

                <span>
                  🌧️ {tamil ? "மழை" : "Rain"}{" "}
                  <b>{current.precipitation} mm</b>
                </span>

                <span>
                  🌡️ {tamil ? "உணர்வு" : "Feels like"}{" "}
                  <b>{Math.round(current.apparent_temperature)}°C</b>
                </span>
              </div>
            </>
          )}

          <div className="board-weather-source">
            Source: Open-Meteo · Forecast model data
            {weatherUpdated &&
              ` · ${weatherUpdated.toLocaleTimeString("en-IN")}`}
          </div>
        </div>

        <div className="board-weather-forecast">
          <div className="board-card-heading">
            <span>
              🌦️ {tamil ? "அடுத்த 4 நாட்கள்" : "4-DAY FORECAST"}
            </span>
          </div>

          {weatherForecastRows.map((day, index) => (
            <div className="board-forecast-row" key={day}>
              <span>
                {new Date(`${day}T00:00:00`).toLocaleDateString(
                  "en-IN",
                  { weekday: "short" }
                )}
              </span>

              <span>🌤️</span>

              <b>
                {Math.round(daily.temperature_2m_max[index])}° /{" "}
                {Math.round(daily.temperature_2m_min[index])}°
              </b>

              <small>
                🌧️{" "}
                {daily.precipitation_probability_max?.[index] ?? "—"}%
              </small>
            </div>
          ))}

          {!daily && !weatherLoading && (
            <p>
              {tamil
                ? "முன்னறிவிப்பு கிடைக்கவில்லை"
                : "Forecast not available"}
            </p>
          )}
        </div>

        <div className="board-weather-rain">
          <div className="board-card-heading">
            <span>
              🌧️ {tamil ? "மழை விவரம்" : "RAINFALL"}
            </span>
          </div>

          {daily ? (
            <>
              <strong>
                {daily.precipitation_sum?.[0] ?? "—"}{" "}
                <small>mm</small>
              </strong>

              <p>
                {tamil
                  ? "இன்றைய கணிக்கப்பட்ட மழை"
                  : "Forecast rainfall today"}
              </p>

              <div className="board-rain-facts">
                <span>
                  {tamil ? "மழை வாய்ப்பு" : "Rain probability"}
                </span>
                <b>
                  {daily.precipitation_probability_max?.[0] ?? "—"}%
                </b>
              </div>

              <div className="board-rain-facts">
                <span>
                  {tamil ? "அதிகபட்ச வெப்பநிலை" : "Maximum temperature"}
                </span>
                <b>
                  {daily.temperature_2m_max?.[0] ?? "—"}°C
                </b>
              </div>

              <div className="board-rain-facts">
                <span>
                  {tamil ? "குறைந்தபட்ச வெப்பநிலை" : "Minimum temperature"}
                </span>
                <b>
                  {daily.temperature_2m_min?.[0] ?? "—"}°C
                </b>
              </div>
            </>
          ) : (
            <p>
              {tamil ? "தரவு ஏற்றப்படுகிறது..." : "Waiting for forecast..."}
            </p>
          )}

          <a href={links.advisory} target="_blank" rel="noreferrer">
            {tamil ? "வானிலை அறிவுரை" : "Weather advisory"} →
          </a>
        </div>
      </div>

      {/* AGRICULTURE NEWS AND IMPORTANT LINKS */}
      <div className="board-two-column">

        <section className="board-white-panel">
          <SectionTitle
            icon="📰"
            title={tamil ? "வேளாண் செய்திகள்" : "Agriculture News"}
            subtitle={
              tamil
                ? "சரிபார்க்கப்பட்ட செய்தித் தலைப்புகள்"
                : "Verified news headlines"
            }
            link={links.news}
            linkText={
              tamil ? "அதிகாரப்பூர்வ தளம்" : "Official portal"
            }
          />

          {updatesLoading && (
            <p className="board-loading">Loading updates...</p>
          )}

          {!updatesLoading && newsItems.length === 0 && (
            <p className="board-data-note">
              {tamil
                ? "சரிபார்க்கப்பட்ட நேரடி செய்தி ஊட்டம் இன்னும் இணைக்கப்படவில்லை."
                : "The verified live news feed is not connected yet. Please use the official portal for current announcements."}
            </p>
          )}

          <div className="board-news-list">
            {newsItems.map((item, index) => (
              <a
                href={item.url || links.news}
                target="_blank"
                rel="noreferrer"
                key={index}
              >
                <span className="board-news-number">
                  {index + 1}
                </span>

                <div>
                  <b>{item.title || item.headline}</b>
                  <small>
                    {item.source || "Official source"}
                    {item.date
                      ? ` · ${formatDate(item.date)}`
                      : ""}
                  </small>
                </div>

                <span>↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="board-white-panel board-important-panel">
          <SectionTitle
            icon="🔗"
            title={
              tamil
                ? "முக்கிய வேளாண் இணைப்புகள்"
                : "Important Agricultural Links"
            }
          />

          <div className="board-important-scroll">
            <div className="board-important-track">
              {[...importantLinks, ...importantLinks].map(
                (item, index) => (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    key={index}
                  >
                    <span>{item.icon}</span>
                    <b>{tamil ? item.ta : item.en}</b>
                    <small>↗</small>
                  </a>
                )
              )}
            </div>
          </div>
        </section>
      </div>

      {/* MACHINERY INFORMATION */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🚜"
          title={
            tamil
              ? "வேளாண் இயந்திரங்களின் வழிகாட்டும் செலவு"
              : "Agricultural Machinery Indicative Costs"
          }
          subtitle="NABARD 2025–26 indicative unit costs"
          link={links.machinery}
          linkText={
            tamil ? "அதிகாரப்பூர்வ விவரங்கள்" : "Official details"
          }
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
          These are indicative reference costs, not current dealer
          quotations or district rental prices. Confirm current rates
          with suppliers.
        </p>
      </section>

      {/* PEST AND DISEASE */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🐛"
          title={
            tamil
              ? "பூச்சி மற்றும் நோய் கண்காணிப்பு"
              : "Pest & Disease Monitoring"
          }
          subtitle={`${district} · ${
            tamil ? "மாவட்ட அறிவுரைகள்" : "District advisory resources"
          }`}
          link={links.pest}
          linkText={
            tamil ? "அனைத்து அறிக்கைகள்" : "All surveillance reports"
          }
        />

        <div className="board-pest-grid">
          {cropScenarios.slice(0, 4).map(crop => (
            <div key={crop.name}>
              <span>{crop.icon}</span>
              <b>{tamil ? crop.ta : crop.name}</b>
              <small>
                {tamil
                  ? "அதிகாரப்பூர்வ அறிவுரையைப் பார்க்கவும்"
                  : "Check official crop advisories"}
              </small>
            </div>
          ))}
        </div>

        <a
          className="board-primary-link"
          href={links.advisory}
          target="_blank"
          rel="noreferrer"
        >
          {tamil
            ? "TNAU / IMD மாவட்ட வேளாண் வானிலை அறிவுரை"
            : "TNAU / IMD district agricultural advisory"} →
        </a>
      </section>

      {/* CROP INFORMATION */}
      <section className="board-white-panel board-data-section">
        <SectionTitle
          icon="🌱"
          title={tamil ? "பயிர் தகவல்கள்" : "Crop Information"}
          subtitle={`${district} · ${
            tamil ? "பயிர் வாரியான தகவல்" : "Crop-wise information"
          }`}
          link={links.advisory}
          linkText={
            tamil ? "மேலும் விவரங்கள்" : "More details"
          }
        />

        <div className="board-crop-scenario-grid">
          {cropScenarios.map(crop => (
            <a
              href={links.advisory}
              target="_blank"
              rel="noreferrer"
              key={crop.name}
            >
              <span>{crop.icon}</span>
              <b>{tamil ? crop.ta : crop.name}</b>
              <small>
                {tamil
                  ? "அறிவுரை மற்றும் நிலவரம் பார்க்க ↗"
                  : "View advisory and information ↗"}
              </small>
            </a>
          ))}
        </div>
      </section>

      {/* GOVERNMENT SCHEMES */}
      <section className="board-scheme-banner">
        <div>
          <span>📢</span>
          <div>
            <b>
              {tamil
                ? "தமிழ்நாடு அரசு வேளாண் திட்டங்கள்"
                : "Tamil Nadu Agriculture Schemes"}
            </b>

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

      {/* FOOTER NOTE */}
      <div className="board-footer-note">
        Weather forecast data is refreshed every 15 minutes.
        Market prices depend on the latest available mandi reports.
        News and government announcements appear only when verified
        source feeds are connected. District selection does not
        guarantee that every dataset is available for every district.
      </div>

    </section>
  );
}
