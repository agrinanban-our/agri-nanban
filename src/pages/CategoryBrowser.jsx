
import React, { useState } from "react";
import { categoryTree } from "../data/categoryTree";

export default function CategoryBrowser({
  module,
  language = "ta",
}) {
  const [path, setPath] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const root = categoryTree?.[module?.id];

  const getName = (item) => {
    if (!item) return "";

    return language === "ta"
      ? item.ta || item.en || item.id
      : item.en || item.ta || item.id;
  };

  const current = path.length
    ? path[path.length - 1]
    : root;

  const goBack = () => {
    if (selectedItem) {
      setSelectedItem(null);
    } else {
      setPath((previous) => previous.slice(0, -1));
    }
  };

  const openItem = (item) => {
    if (item.children?.length > 0) {
      setPath((previous) => [...previous, item]);
      setSelectedItem(null);
    } else {
      setSelectedItem(item);
    }
  };

  const resetBrowser = () => {
    setPath([]);
    setSelectedItem(null);
  };

  if (!root) {
    return (
      <div className="category-empty">
        <h2>
          {language === "ta"
            ? "இந்தப் பிரிவுக்கான தகவல்கள் விரைவில் சேர்க்கப்படும்"
            : "Content for this section will be added soon"}
        </h2>
      </div>
    );
  }

  const items = selectedItem
    ? []
    : current?.children || [];

  return (
    <div className="category-browser">

      {/* Breadcrumb navigation */}
      <div className="category-breadcrumb">
        <button onClick={resetBrowser}>
          {getName(root)}
        </button>

        {path.map((item, index) => (
          <React.Fragment key={item.id}>
            <span> / </span>
            <button
              onClick={() => {
                setPath(path.slice(0, index + 1));
                setSelectedItem(null);
              }}
            >
              {getName(item)}
            </button>
          </React.Fragment>
        ))}

        {selectedItem && (
          <>
            <span> / </span>
            <span>{getName(selectedItem)}</span>
          </>
        )}
      </div>

      {/* Heading */}
      <div className="category-heading">
        {(path.length > 0 || selectedItem) && (
          <button
            className="category-back-button"
            onClick={goBack}
          >
            ← {language === "ta" ? "பின்னால்" : "Back"}
          </button>
        )}

        <h2>
          {selectedItem
            ? getName(selectedItem)
            : getName(current)}
        </h2>

        <p>
          {selectedItem
            ? language === "ta"
              ? "பயிர் பற்றிய தகவல்கள்"
              : "Crop Information"
            : language === "ta"
              ? "பிரிவைத் தேர்ந்தெடுத்து மேலும் விவரங்களைப் பார்க்கவும்"
              : "Select a category to explore its contents"}
        </p>
      </div>

      {/* Selected crop detail */}
      {selectedItem && (
        <div className="crop-detail-page">

          <div className="crop-detail-image">
            <img
              src={selectedItem.image}
              alt={getName(selectedItem)}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add(
                  "image-missing"
                );
              }}
            />

            <span className="crop-image-fallback">
              🌱
            </span>
          </div>

          <div className="crop-detail-content">
            <h2>{getName(selectedItem)}</h2>

            <p>
              {language === "ta"
                ? "இந்தப் பயிரின் முழுமையான சாகுபடி வழிகாட்டி இங்கு சேர்க்கப்படும்."
                : "The complete cultivation guide for this crop will be provided here."}
            </p>

            <div className="crop-information-grid">
              {[
                {
                  ta: "பயிர் அறிமுகம்",
                  en: "Crop Introduction",
                  icon: "🌱",
                },
                {
                  ta: "காலநிலை மற்றும் மண்",
                  en: "Climate and Soil",
                  icon: "🌍",
                },
                {
                  ta: "ரகங்கள்",
                  en: "Varieties",
                  icon: "🌾",
                },
                {
                  ta: "நிலம் தயாரித்தல் மற்றும் விதைப்பு",
                  en: "Land Preparation and Sowing",
                  icon: "🚜",
                },
                {
                  ta: "உர மேலாண்மை",
                  en: "Nutrient Management",
                  icon: "🧪",
                },
                {
                  ta: "நீர்ப்பாசன மேலாண்மை",
                  en: "Irrigation Management",
                  icon: "💧",
                },
                {
                  ta: "பூச்சி மற்றும் நோய் மேலாண்மை",
                  en: "Pest and Disease Management",
                  icon: "🐛",
                },
                {
                  ta: "அறுவடை மற்றும் மகசூல்",
                  en: "Harvesting and Yield",
                  icon: "🌾",
                },
              ].map((section, index) => (
                <div
                  className="crop-information-card"
                  key={index}
                >
                  <span>{section.icon}</span>
                  <strong>
                    {language === "ta"
                      ? section.ta
                      : section.en}
                  </strong>
                </div>
              ))}
            </div>

            <p className="crop-content-note">
              {language === "ta"
                ? "குறிப்பு: இவை தகவல் பிரிவுகள் மட்டுமே. சரிபார்க்கப்பட்ட பயிர் சார்ந்த உள்ளடக்கம் அடுத்த கட்டத்தில் சேர்க்கப்படும்."
                : "Note: These are information sections only. Verified crop-specific content will be added in the next stage."}
            </p>
          </div>
        </div>
      )}

      {/* Category and crop image cards */}
      {!selectedItem && (
        <div className="category-grid">
          {items.map((item) => (
            <button
              className="category-card"
              key={item.id}
              onClick={() => openItem(item)}
            >
              <div className="category-card-image">
                <img
                  src={item.image}
                  alt={getName(item)}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.classList.add(
                      "image-missing"
                    );
                  }}
                />

                <span className="category-image-fallback">
                  {item.icon || "🌱"}
                </span>
              </div>

              <div className="category-card-info">
                <span className="category-card-icon">
                  {item.icon || "🌱"}
                </span>

                <strong>{getName(item)}</strong>

                {item.children?.length > 0 && (
                  <small>
                    {language === "ta"
                      ? `${item.children.length} பிரிவுகள்`
                      : `${item.children.length} items`}
                  </small>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {!selectedItem && items.length === 0 && (
        <div className="category-empty">
          {language === "ta"
            ? "இந்தப் பிரிவில் தகவல்கள் இல்லை."
            : "No items available in this category."}
        </div>
      )}
    </div>
  );
}
