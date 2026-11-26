
import { useState } from "react";
import { Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../Firebase/config";
import { useLanguage } from "../context/LanguageContext";

function Admin() {
  const { language, changeLanguage } = useLanguage();
  const isTamil = language === "ta";

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("agriculture");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const t = {
    heading: isTamil ? "நிர்வாகப் பலகை" : "Admin Dashboard",
    subtitle: isTamil
      ? "அக்ரி நண்பன் இணையதள உள்ளடக்கங்களை நிர்வகிக்கவும்"
      : "Manage Agri Nanban website content",
    home: isTamil ? "முகப்புப் பக்கம்" : "Home",
    article: isTamil ? "புதிய கட்டுரை சேர்க்கவும்" : "Add New Article",
    title: isTamil ? "கட்டுரை தலைப்பு" : "Article Title",
    titlePlaceholder: isTamil
      ? "கட்டுரையின் தலைப்பை உள்ளிடவும்"
      : "Enter article title",
    category: isTamil ? "பிரிவு" : "Category",
    content: isTamil ? "கட்டுரை உள்ளடக்கம்" : "Article Content",
    contentPlaceholder: isTamil
      ? "கட்டுரை விவரங்களை இங்கே உள்ளிடவும்"
      : "Enter article details here",
    save: isTamil ? "கட்டுரையைச் சேமிக்கவும்" : "Save Article",
    saving: isTamil ? "சேமிக்கப்படுகிறது..." : "Saving...",
    success: isTamil
      ? "கட்டுரை வெற்றிகரமாகச் சேமிக்கப்பட்டது!"
      : "Article saved successfully!",
    error: isTamil ? "சேமிப்பதில் பிழை: " : "Error saving article: ",
    categories: isTamil
      ? [
          ["agriculture", "வேளாண்மை"],
          ["horticulture", "தோட்டக்கலை"],
          ["about_soil", "மண் பற்றிய தகவல்கள்"],
          ["varieties", "பயிர் ரகங்கள்"],
        ]
      : [
          ["agriculture", "Agriculture"],
          ["horticulture", "Horticulture"],
          ["about_soil", "About Soil"],
          ["varieties", "Crop Varieties"],
        ],
  };

  const saveArticle = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage(
        isTamil
          ? "தலைப்பு மற்றும் உள்ளடக்கத்தை நிரப்பவும்."
          : "Please enter the title and content."
      );
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await addDoc(collection(db, "articles"), {
        title: title.trim(),
        categoryId,
        content: content.trim(),
        status: "draft",
        createdAt: serverTimestamp(),
      });

      setMessage(t.success);
      setTitle("");
      setContent("");
      setCategoryId("agriculture");
    } catch (error) {
      console.error("Article save error:", error);
      setMessage(t.error + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <Link to="/" className="brand">
          <span className="brand-icon">🌱</span>
          <span>
            <strong>{isTamil ? "அக்ரி நண்பன்" : "Agri Nanban"}</strong>
            <small>ADMINISTRATION</small>
          </span>
        </Link>

        <div className="header-actions">
          <div className="language-switch">
            <button
              type="button"
              className={isTamil ? "active" : ""}
              onClick={() => changeLanguage("ta")}
            >
              தமிழ்
            </button>
            <button
              type="button"
              className={!isTamil ? "active" : ""}
              onClick={() => changeLanguage("en")}
            >
              English
            </button>
          </div>

          <Link to="/" className="admin-link">
            ← {t.home}
          </Link>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-heading">
          <span className="section-label">AGRI NANBAN</span>
          <h1>{t.heading}</h1>
          <p>{t.subtitle}</p>
        </div>

        <section className="admin-card">
          <div className="admin-card-heading">
            <span className="admin-card-icon">📝</span>
            <div>
              <h2>{t.article}</h2>
              <p>{isTamil ? "கட்டுரை விவரங்களை நிரப்பவும்" : "Fill in the article details"}</p>
            </div>
          </div>

          <form onSubmit={saveArticle} className="admin-form">
            <div className="form-group">
              <label htmlFor="article-title">{t.title}</label>
              <input
                id="article-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.titlePlaceholder}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="article-category">{t.category}</label>
              <select
                id="article-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                {t.categories.map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="article-content">{t.content}</label>
              <textarea
                id="article-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t.contentPlaceholder}
                rows={9}
                required
              />
            </div>

            <button type="submit" className="admin-save-btn" disabled={saving}>
              {saving ? t.saving : `💾 ${t.save}`}
            </button>

            {message && (
              <p className="admin-message" role="status">
                {message}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <h3>🌱 {isTamil ? "அக்ரி நண்பன்" : "Agri Nanban"}</h3>
        <p>{isTamil ? "விவசாய வளர்ச்சிக்காக!" : "Growing Agriculture Together!"}</p>
      </footer>
    </div>
  );
}

export default Admin;
