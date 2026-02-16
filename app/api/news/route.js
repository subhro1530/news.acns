import { NextResponse } from "next/server";
import axios from "axios";

const GNEWS_API_KEY = process.env.GNEWS_API_KEY;
const NEWSAPI_KEY = process.env.NEWSAPI_KEY;

const CATEGORY_MAP = {
  general: "general",
  technology: "technology",
  cybersecurity: "technology",
  "artificial intelligence": "technology",
  business: "business",
  world: "world",
  science: "science",
};

const SEARCH_KEYWORDS = {
  cybersecurity: "cybersecurity OR hacking OR infosec OR data breach",
  "artificial intelligence":
    "artificial intelligence OR machine learning OR AI OR deep learning",
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "general";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const query = searchParams.get("q") || "";

  try {
    const articles = await fetchFromGNews(category, page, query);
    return NextResponse.json({ articles });
  } catch (gnewsError) {
    console.error("GNews failed:", gnewsError.message);

    try {
      const articles = await fetchFromNewsAPI(category, page, query);
      return NextResponse.json({ articles });
    } catch (newsapiError) {
      console.error("NewsAPI failed:", newsapiError.message);
      return NextResponse.json({ articles: [] }, { status: 200 });
    }
  }
}

async function fetchFromGNews(category, page, query = "") {
  if (!GNEWS_API_KEY) throw new Error("No GNews API key");

  let url;

  if (query) {
    url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=10&page=${page}&apikey=${GNEWS_API_KEY}`;
  } else {
    const searchKey = SEARCH_KEYWORDS[category];
    if (searchKey) {
      url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(searchKey)}&lang=en&max=10&page=${page}&apikey=${GNEWS_API_KEY}`;
    } else {
      const gnewsCat = CATEGORY_MAP[category] || "general";
      url = `https://gnews.io/api/v4/top-headlines?category=${gnewsCat}&lang=en&max=10&page=${page}&apikey=${GNEWS_API_KEY}`;
    }
  }

  const res = await axios.get(url, { timeout: 10000 });
  const data = res.data;

  return (data.articles || []).map((a) => ({
    title: a.title,
    description: a.description,
    content: a.content,
    url: a.url,
    image: a.image,
    publishedAt: a.publishedAt,
    source: { name: a.source?.name || "Unknown" },
    category: category === "general" ? "General" : category,
  }));
}

async function fetchFromNewsAPI(category, page, query = "") {
  if (!NEWSAPI_KEY) throw new Error("No NewsAPI key");

  let url;

  if (query) {
    url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&pageSize=10&page=${page}&sortBy=publishedAt&apiKey=${NEWSAPI_KEY}`;
  } else {
    const searchKey = SEARCH_KEYWORDS[category];
    if (searchKey) {
      url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchKey)}&language=en&pageSize=10&page=${page}&sortBy=publishedAt&apiKey=${NEWSAPI_KEY}`;
    } else {
      const cat = CATEGORY_MAP[category] || "general";
      url = `https://newsapi.org/v2/top-headlines?category=${cat}&language=en&pageSize=10&page=${page}&apiKey=${NEWSAPI_KEY}`;
    }
  }

  const res = await axios.get(url, { timeout: 10000 });
  const data = res.data;

  return (data.articles || []).map((a) => ({
    title: a.title,
    description: a.description,
    content: a.content,
    url: a.url,
    image: a.urlToImage,
    publishedAt: a.publishedAt,
    source: { name: a.source?.name || "Unknown" },
    category: category === "general" ? "General" : category,
  }));
}
