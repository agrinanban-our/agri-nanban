
const rawCategoryTree = {
  Agriculture: {
    ta: "வேளாண்மை",
    en: "Agriculture",
    icon: "🌾",
    children: [
      {
        id: "cereals",
        ta: "தானியப் பயிர்கள்",
        en: "Cereal Crops",
        icon: "🌾",
        children: [
          { id: "rice", ta: "நெல்", en: "Rice" },
          { id: "wheat", ta: "கோதுமை", en: "Wheat" },
          { id: "maize", ta: "மக்காச்சோளம்", en: "Maize" },
          { id: "barley", ta: "பார்லி", en: "Barley" },
          { id: "oats", ta: "ஓட்ஸ்", en: "Oats" },
          { id: "sorghum", ta: "சோளம்", en: "Sorghum" },
          { id: "rye", ta: "ரை", en: "Rye" },
          { id: "triticale", ta: "டிரிட்டிகேல்", en: "Triticale" }
        ]
      },
      {
        id: "millets",
        ta: "சிறுதானியப் பயிர்கள்",
        en: "Millets",
        icon: "🌱",
        children: [
          { id: "pearl-millet", ta: "கம்பு", en: "Pearl Millet" },
          { id: "finger-millet", ta: "கேழ்வரகு", en: "Finger Millet" },
          { id: "foxtail-millet", ta: "தினை", en: "Foxtail Millet" },
          { id: "little-millet", ta: "சாமை", en: "Little Millet" },
          { id: "kodo-millet", ta: "வரகு", en: "Kodo Millet" },
          { id: "proso-millet", ta: "பனிவரகு", en: "Proso Millet" },
          { id: "barnyard-millet", ta: "குதிரைவாலி", en: "Barnyard Millet" },
          { id: "browntop-millet", ta: "பிரவுன்டாப் சிறுதானியம்", en: "Browntop Millet" }
        ]
      },
      {
        id: "pulses",
        ta: "பயறு வகைகள்",
        en: "Pulses",
        icon: "🫘",
        children: [
          { id: "blackgram", ta: "உளுந்து", en: "Black Gram" },
          { id: "greengram", ta: "பாசிப்பயறு", en: "Green Gram" },
          { id: "redgram", ta: "துவரை", en: "Pigeon Pea" },
          { id: "chickpea", ta: "கொண்டைக்கடலை", en: "Chickpea" },
          { id: "cowpea", ta: "தட்டைப்பயறு", en: "Cowpea" },
          { id: "horsegram", ta: "கொள்ளு", en: "Horse Gram" },
          { id: "fieldpea", ta: "பட்டாணி", en: "Field Pea" },
          { id: "lentil", ta: "பருப்பு", en: "Lentil" },
          { id: "soybean", ta: "சோயாபீன்", en: "Soybean" }
        ]
      },
      {
        id: "oilseeds",
        ta: "எண்ணெய் வித்துப் பயிர்கள்",
        en: "Oilseed Crops",
        icon: "🌻",
        children: [
          { id: "groundnut", ta: "நிலக்கடலை", en: "Groundnut" },
          { id: "sesame", ta: "எள்", en: "Sesame" },
          { id: "sunflower", ta: "சூரியகாந்தி", en: "Sunflower" },
          { id: "mustard", ta: "கடுகு", en: "Mustard" },
          { id: "castor", ta: "ஆமணக்கு", en: "Castor" },
          { id: "safflower", ta: "குசும்பு", en: "Safflower" },
          { id: "linseed", ta: "ஆளி", en: "Linseed" },
          { id: "rapeseed", ta: "ரேப்சீட்", en: "Rapeseed" }
        ]
      },
      {
        id: "commercial-crops",
        ta: "வணிகப் பயிர்கள்",
        en: "Commercial Crops",
        icon: "🏭",
        children: [
          { id: "sugarcane", ta: "கரும்பு", en: "Sugarcane" },
          { id: "cotton", ta: "பருத்தி", en: "Cotton" },
          { id: "jute", ta: "சணல்", en: "Jute" },
          { id: "tobacco", ta: "புகையிலை", en: "Tobacco" },
          { id: "sugarbeet", ta: "சர்க்கரைவள்ளி", en: "Sugar Beet" }
        ]
      },
      {
        id: "plantation-crops",
        ta: "தோட்டப் பயிர்கள்",
        en: "Plantation Crops",
        icon: "🌴",
        children: [
          { id: "coconut", ta: "தென்னை", en: "Coconut" },
          { id: "arecanut", ta: "பாக்கு", en: "Arecanut" },
          { id: "tea", ta: "தேயிலை", en: "Tea" },
          { id: "coffee", ta: "காபி", en: "Coffee" },
          { id: "rubber", ta: "ரப்பர்", en: "Rubber" },
          { id: "cocoa", ta: "கொக்கோ", en: "Cocoa" },
          { id: "oilpalm", ta: "எண்ணெய் பனை", en: "Oil Palm" }
        ]
      },
      {
        id: "fodder-crops",
        ta: "தீவனப் பயிர்கள்",
        en: "Fodder Crops",
        icon: "🐄",
        children: [
          { id: "fodder-sorghum", ta: "தீவனச் சோளம்", en: "Fodder Sorghum" },
          { id: "fodder-maize", ta: "தீவன மக்காச்சோளம்", en: "Fodder Maize" },
          { id: "napier-grass", ta: "நேப்பியர் புல்", en: "Napier Grass" },
          { id: "lucerne", ta: "அல்ஃபால்ஃபா", en: "Lucerne" },
          { id: "fodder-cowpea", ta: "தீவனத் தட்டைப்பயறு", en: "Fodder Cowpea" }
        ]
      },
      {
        id: "spices",
        ta: "நறுமண மற்றும் மசாலாப் பயிர்கள்",
        en: "Spices and Condiments",
        icon: "🌶️",
        children: [
          { id: "turmeric", ta: "மஞ்சள்", en: "Turmeric" },
          { id: "ginger", ta: "இஞ்சி", en: "Ginger" },
          { id: "chilli", ta: "மிளகாய்", en: "Chilli" },
          { id: "black-pepper", ta: "மிளகு", en: "Black Pepper" },
          { id: "cardamom", ta: "ஏலக்காய்", en: "Cardamom" },
          { id: "coriander", ta: "கொத்தமல்லி", en: "Coriander" },
          { id: "cumin", ta: "சீரகம்", en: "Cumin" },
          { id: "fennel", ta: "சோம்பு", en: "Fennel" },
          { id: "fenugreek", ta: "வெந்தயம்", en: "Fenugreek" },
          { id: "clove", ta: "கிராம்பு", en: "Clove" },
          { id: "nutmeg", ta: "ஜாதிக்காய்", en: "Nutmeg" }
        ]
      },
      {
        id: "medicinal-aromatic",
        ta: "மருத்துவ மற்றும் நறுமணப் பயிர்கள்",
        en: "Medicinal and Aromatic Crops",
        icon: "🌿",
        children: [
          { id: "ashwagandha", ta: "அமுக்கரா", en: "Ashwagandha" },
          { id: "tulsi", ta: "துளசி", en: "Holy Basil" },
          { id: "aloe-vera", ta: "கற்றாழை", en: "Aloe Vera" },
          { id: "lemongrass", ta: "எலுமிச்சைப் புல்", en: "Lemongrass" },
          { id: "vetiver", ta: "வெட்டிவேர்", en: "Vetiver" },
          { id: "senna", ta: "நிலாவரை", en: "Senna" },
          { id: "periwinkle", ta: "நித்தியகல்யாணி", en: "Periwinkle" }
        ]
      }
    ]
  },

  Horticulture: {
    ta: "தோட்டக்கலை",
    en: "Horticulture",
    icon: "🥭",
    children: [
      {
        id: "fruits",
        ta: "பழப் பயிர்கள்",
        en: "Fruit Crops",
        icon: "🍎",
        children: [
          { id: "mango", ta: "மாம்பழம்", en: "Mango" },
          { id: "banana", ta: "வாழை", en: "Banana" },
          { id: "guava", ta: "கொய்யா", en: "Guava" },
          { id: "papaya", ta: "பப்பாளி", en: "Papaya" },
          { id: "grapes", ta: "திராட்சை", en: "Grapes" },
          { id: "citrus", ta: "சிட்ரஸ் பழங்கள்", en: "Citrus" },
          { id: "sweet-orange", ta: "சாத்துக்குடி", en: "Sweet Orange" },
          { id: "lemon", ta: "எலுமிச்சை", en: "Lemon" },
          { id: "pomegranate", ta: "மாதுளை", en: "Pomegranate" },
          { id: "sapota", ta: "சப்போட்டா", en: "Sapota" },
          { id: "jackfruit", ta: "பலா", en: "Jackfruit" },
          { id: "pineapple", ta: "அன்னாசி", en: "Pineapple" },
          { id: "watermelon", ta: "தர்பூசணி", en: "Watermelon" },
          { id: "muskmelon", ta: "முலாம்பழம்", en: "Muskmelon" },
          { id: "apple", ta: "ஆப்பிள்", en: "Apple" },
          { id: "pear", ta: "பேரிக்காய்", en: "Pear" },
          { id: "peach", ta: "பீச்", en: "Peach" },
          { id: "plum", ta: "பிளம்", en: "Plum" },
          { id: "strawberry", ta: "ஸ்ட்ராபெரி", en: "Strawberry" },
          { id: "avocado", ta: "அவகாடோ", en: "Avocado" },
          { id: "dragon-fruit", ta: "டிராகன் பழம்", en: "Dragon Fruit" }
        ]
      },
      {
        id: "vegetables",
        ta: "காய்கறிப் பயிர்கள்",
        en: "Vegetable Crops",
        icon: "🥬",
        children: [
          { id: "tomato", ta: "தக்காளி", en: "Tomato" },
          { id: "brinjal", ta: "கத்தரி", en: "Brinjal" },
          { id: "chilli-vegetable", ta: "குடைமிளகாய்", en: "Capsicum" },
          { id: "okra", ta: "வெண்டை", en: "Okra" },
          { id: "onion", ta: "வெங்காயம்", en: "Onion" },
          { id: "garlic", ta: "பூண்டு", en: "Garlic" },
          { id: "cabbage", ta: "முட்டைக்கோஸ்", en: "Cabbage" },
          { id: "cauliflower", ta: "காலிஃபிளவர்", en: "Cauliflower" },
          { id: "carrot", ta: "கேரட்", en: "Carrot" },
          { id: "radish", ta: "முள்ளங்கி", en: "Radish" },
          { id: "beetroot", ta: "பீட்ரூட்", en: "Beetroot" },
          { id: "potato", ta: "உருளைக்கிழங்கு", en: "Potato" },
          { id: "sweet-potato", ta: "சர்க்கரைவள்ளிக்கிழங்கு", en: "Sweet Potato" },
          { id: "tapioca", ta: "மரவள்ளிக்கிழங்கு", en: "Tapioca" },
          { id: "drumstick", ta: "முருங்கை", en: "Drumstick" },
          { id: "bitter-gourd", ta: "பாகற்காய்", en: "Bitter Gourd" },
          { id: "bottle-gourd", ta: "சுரைக்காய்", en: "Bottle Gourd" },
          { id: "ridge-gourd", ta: "பீர்க்கங்காய்", en: "Ridge Gourd" },
          { id: "snake-gourd", ta: "புடலங்காய்", en: "Snake Gourd" },
          { id: "pumpkin", ta: "பூசணி", en: "Pumpkin" },
          { id: "cucumber", ta: "வெள்ளரி", en: "Cucumber" },
          { id: "beans", ta: "பீன்ஸ்", en: "Beans" },
          { id: "peas", ta: "பட்டாணி", en: "Peas" }
        ]
      },
      {
        id: "flowers",
        ta: "மலர் பயிர்கள்",
        en: "Flower Crops",
        icon: "🌸",
        children: [
          { id: "jasmine", ta: "மல்லிகை", en: "Jasmine" },
          { id: "rose", ta: "ரோஜா", en: "Rose" },
          { id: "marigold", ta: "சாமந்தி", en: "Marigold" },
          { id: "chrysanthemum", ta: "செவ்வந்தி", en: "Chrysanthemum" },
          { id: "tuberose", ta: "சம்பங்கி", en: "Tuberose" },
          { id: "crossandra", ta: "கனகாம்பரம்", en: "Crossandra" },
          { id: "gladiolus", ta: "கிளாடியோலஸ்", en: "Gladiolus" },
          { id: "gerbera", ta: "ஜெர்பரா", en: "Gerbera" },
          { id: "orchid", ta: "ஆர்க்கிட்", en: "Orchid" },
          { id: "lily", ta: "லில்லி", en: "Lily" }
        ]
      },
      {
        id: "plantation-horticulture",
        ta: "தோட்டக்கலைத் தோட்டப் பயிர்கள்",
        en: "Horticultural Plantation Crops",
        icon: "🌴",
        children: [
          { id: "coconut-horti", ta: "தென்னை", en: "Coconut" },
          { id: "arecanut-horti", ta: "பாக்கு", en: "Arecanut" },
          { id: "cashew", ta: "முந்திரி", en: "Cashew" },
          { id: "cocoa-horti", ta: "கொக்கோ", en: "Cocoa" }
        ]
      },
      {
        id: "protected-cultivation",
        ta: "பாதுகாக்கப்பட்ட சாகுபடி",
        en: "Protected Cultivation",
        icon: "🏡",
        children: [
          { id: "greenhouse", ta: "பசுமைக் குடில்", en: "Greenhouse" },
          { id: "polyhouse", ta: "பாலிஹவுஸ்", en: "Polyhouse" },
          { id: "shade-net", ta: "நிழல்வலைக் குடில்", en: "Shade Net House" },
          { id: "hydroponics", ta: "நீர்வழி சாகுபடி", en: "Hydroponics" },
          { id: "vertical-farming", ta: "செங்குத்து வேளாண்மை", en: "Vertical Farming" }
        ]
      }
    ]
  },

  "About Soil": {
    ta: "மண் பற்றிய தகவல்கள்",
    en: "About Soil",
    icon: "🌍",
    children: [
      { id: "soil-types", ta: "மண் வகைகள்", en: "Soil Types" },
      { id: "soil-testing", ta: "மண் பரிசோதனை", en: "Soil Testing" },
      { id: "soil-health", ta: "மண் வளம்", en: "Soil Health" },
      { id: "soil-nutrients", ta: "மண் ஊட்டச்சத்துகள்", en: "Soil Nutrients" },
      { id: "soil-ph", ta: "மண்ணின் pH", en: "Soil pH" },
      { id: "soil-organic-matter", ta: "மண் கரிமப் பொருள்", en: "Soil Organic Matter" },
      { id: "soil-conservation", ta: "மண் பாதுகாப்பு", en: "Soil Conservation" },
      { id: "soil-salinity", ta: "உவர் மண் மேலாண்மை", en: "Saline Soil Management" }
    ]
  },

  Varieties: {
    ta: "பயிர் ரகங்கள்",
    en: "Varieties",
    icon: "🌱",
    children: [
      { id: "released-varieties", ta: "வெளியிடப்பட்ட ரகங்கள்", en: "Released Varieties" },
      { id: "high-yielding", ta: "அதிக மகசூல் ரகங்கள்", en: "High Yielding Varieties" },
      { id: "hybrids", ta: "கலப்பின ரகங்கள்", en: "Hybrid Varieties" },
      { id: "climate-resilient", ta: "காலநிலைத் தாங்கும் ரகங்கள்", en: "Climate-Resilient Varieties" },
      { id: "drought-tolerant", ta: "வறட்சியைத் தாங்கும் ரகங்கள்", en: "Drought-Tolerant Varieties" },
      { id: "short-duration", ta: "குறுகிய கால ரகங்கள்", en: "Short-Duration Varieties" }
    ]
  },

  PestDiseaseInformation: {
    ta: "பூச்சி மற்றும் நோய் தகவல்கள்",
    en: "Pest and Disease Information",
    icon: "🐛",
    children: [
      { id: "insect-pests", ta: "பூச்சித் தாக்குதல்கள்", en: "Insect Pests" },
      { id: "fungal-diseases", ta: "பூஞ்சை நோய்கள்", en: "Fungal Diseases" },
      { id: "bacterial-diseases", ta: "பாக்டீரியா நோய்கள்", en: "Bacterial Diseases" },
      { id: "viral-diseases", ta: "வைரஸ் நோய்கள்", en: "Viral Diseases" },
      { id: "nematodes", ta: "நூற்புழுக்கள்", en: "Nematodes" },
      { id: "weed-management", ta: "களை மேலாண்மை", en: "Weed Management" },
      { id: "integrated-pest-management", ta: "ஒருங்கிணைந்த பூச்சி மேலாண்மை", en: "Integrated Pest Management" },
      { id: "biological-control", ta: "உயிரியல் கட்டுப்பாடு", en: "Biological Control" }
    ]
  },

  IrrigationWaterManagement: {
    ta: "நீர்ப்பாசனம் மற்றும் நீர் மேலாண்மை",
    en: "Irrigation and Water Management",
    icon: "💧",
    children: [
      { id: "drip-irrigation", ta: "சொட்டு நீர்ப்பாசனம்", en: "Drip Irrigation" },
      { id: "sprinkler-irrigation", ta: "தெளிப்பு நீர்ப்பாசனம்", en: "Sprinkler Irrigation" },
      { id: "surface-irrigation", ta: "மேற்பரப்பு நீர்ப்பாசனம்", en: "Surface Irrigation" },
      { id: "water-harvesting", ta: "மழைநீர் சேகரிப்பு", en: "Rainwater Harvesting" },
      { id: "watershed", ta: "நீர்ப்பிடிப்பு மேலாண்மை", en: "Watershed Management" },
      { id: "irrigation-scheduling", ta: "நீர்ப்பாசன அட்டவணை", en: "Irrigation Scheduling" },
      { id: "water-quality", ta: "நீர் தரப் பரிசோதனை", en: "Water Quality Testing" }
    ]
  },

  OrganicFarming: {
    ta: "இயற்கை மற்றும் கரிம வேளாண்மை",
    en: "Organic Farming",
    icon: "🍃",
    children: [
      { id: "organic-manures", ta: "கரிம உரங்கள்", en: "Organic Manures" },
      { id: "vermicompost", ta: "மண்புழு உரம்", en: "Vermicompost" },
      { id: "composting", ta: "மட்குரம் தயாரித்தல்", en: "Composting" },
      { id: "biofertilizers", ta: "உயிர் உரங்கள்", en: "Biofertilizers" },
      { id: "biopesticides", ta: "உயிர் பூச்சிக்கொல்லிகள்", en: "Biopesticides" },
      { id: "green-manuring", ta: "பசுந்தாள் உரம்", en: "Green Manuring" },
      { id: "natural-farming", ta: "இயற்கை வேளாண்மை முறைகள்", en: "Natural Farming Methods" },
      { id: "organic-certification", ta: "கரிமச் சான்றிதழ்", en: "Organic Certification" }
    ]
  }
};

// Automatically assign a cover image to every category and crop.
function addCoverImages(item, level = "category") {
  const imageFolder =
    level === "crop" ? "crops" : "categories";

  return {
    ...item,

    image: `/images/${imageFolder}/${item.id || "main"}.jpg`,

    children: item.children
      ? item.children.map((child) =>
          addCoverImages(
            child,
            child.children?.length ? "category" : "crop"
          )
        )
      : undefined,
  };
}

export const categoryTree = Object.fromEntries(
  Object.entries(rawCategoryTree).map(([key, value]) => [
    key,
    addCoverImages({
      ...value,
      id: key.toLowerCase().replaceAll(" ", "-"),
    }),
  ])
);
