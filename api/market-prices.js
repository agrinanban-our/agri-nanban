
export default async function handler(req, res) {
  res.setHeader(
    "Cache-Control",
    "s-maxage=900, stale-while-revalidate=1800"
  );

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.AGRI_MARKET_API_KEY;
  const resourceId =
    process.env.AGRI_MARKET_RESOURCE_ID ||
    "9ef84268-d588-465a-a308-a864a43d0070";

  if (!apiKey) {
    return res.status(500).json({
      error: "Market API key is not configured in Vercel."
    });
  }

  const district = String(req.query.district || "").trim();

  if (!district) {
    return res.status(400).json({
      error: "Please select a district."
    });
  }

  try {
    const params = new URLSearchParams();

    params.set("api-key", apiKey);
    params.set("format", "json");
    params.set("limit", "100");
    params.set("offset", "0");

    // Government dataset filters
    params.set("filters[state.keyword]", "Tamil Nadu");
    params.set("filters[district]", district);

    const apiUrl =
      `https://api.data.gov.in/resource/${resourceId}?${params.toString()}`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(
        `Government API returned status ${response.status}`
      );
    }

    const data = await response.json();

    const records = (data.records || []).map((record) => ({
      state: record.state || "",
      district: (record.district || "").trim(),
      market: record.market || "",
      commodity: record.commodity || "",
      variety: record.variety || "",
      grade: record.grade || "",
      arrival_date: record.arrival_date || "",
      min_price: record.min_price ?? null,
      max_price: record.max_price ?? null,
      modal_price: record.modal_price ?? null
    }));

    return res.status(200).json({
      success: true,
      district,
      source: "data.gov.in / AGMARKNET",
      fetchedAt: new Date().toISOString(),
      total: Number(data.total || records.length),
      records
    });
  } catch (error) {
    console.error("Market API error:", error);

    return res.status(502).json({
      success: false,
      error: "Unable to retrieve market prices. Please try again later."
    });
  }
}
