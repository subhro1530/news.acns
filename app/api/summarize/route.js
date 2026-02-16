import { NextResponse } from "next/server";

// Collect all Gemini API keys from env
function getGeminiKeys() {
  const keys = [];
  for (let i = 1; i <= 10; i++) {
    const key = process.env[`GEMINI_KEY_${i}`];
    if (key && key !== `your_gemini_key_${i}`) {
      keys.push(key);
    }
  }
  return keys;
}

let currentKeyIndex = 0;

async function callGemini(prompt, keys, retries = 0) {
  if (keys.length === 0) {
    throw new Error("No Gemini API keys configured");
  }

  const key = keys[currentKeyIndex % keys.length];
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 300,
          topP: 0.8,
        },
      }),
    });

    if (response.status === 429 || response.status === 403) {
      // Quota exceeded — rotate key
      currentKeyIndex++;
      if (retries < keys.length) {
        return callGemini(prompt, keys, retries + 1);
      }
      throw new Error("All API keys exhausted");
    }

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No summary generated.";
    return text;
  } catch (err) {
    if (retries < keys.length - 1) {
      currentKeyIndex++;
      return callGemini(prompt, keys, retries + 1);
    }
    throw err;
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, description, content } = body;

    const articleText = content || description || title || "";

    if (!articleText.trim()) {
      return NextResponse.json(
        { summary: "No content available to summarize." },
        { status: 400 },
      );
    }

    const prompt = `You are a professional news summarizer. Summarize the following news article in 2-3 concise sentences. Focus on the key facts and make it easy to understand.

Title: ${title || ""}
Content: ${articleText}

Summary:`;

    const keys = getGeminiKeys();
    const summary = await callGemini(prompt, keys);

    return NextResponse.json({ summary: summary.trim() });
  } catch (err) {
    console.error("Summarization error:", err);
    return NextResponse.json(
      { summary: "Unable to generate summary at this time." },
      { status: 500 },
    );
  }
}
