import OpenAI from "openai";
import { NextResponse } from "next/server";

// Inisialisasi client OpenAI
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Fungsi mock fallback jika API key error/limit
function mockResponse(article) {
  return {
    score: 7,
    summary: "Artikel ini tampak informatif dan memiliki struktur dasar yang cukup baik.",
    strengths: [
      "Konten relevan dengan topik",
      "Bahasa cukup jelas",
      "Ada alur yang bisa diikuti pembaca"
    ],
    improvements: [
      {
        title: "Penambahan data pendukung",
        description: "Artikel kurang memiliki data statistik atau referensi kuat.",
        example: "Kalimat tidak mendukung fakta yang kuat.",
        suggestion: "Tambahkan sumber data atau contoh nyata."
      }
    ]
  };
}

export async function POST(request) {
  try {
    const { article } = await request.json();

    // Validasi panjang karakter
    const len = article?.length || 0;
    if (len < 200 || len > 10000) {
      return NextResponse.json(
        { error: "Artikel harus antara 200–10.000 karakter." },
        { status: 400 }
      );
    }

    // Panggil OpenAI
    const prompt = `
Beri analisis artikel berikut:
1) Skor 1–10
2) Ringkasan 3–4 kalimat (Bahasa Indonesia)
3) 3 poin kekuatan
4) 3 area perbaikan
Output dalam JSON dengan field: score, summary, strengths, improvements
Artikel:
"""${article}"""
`;

    const response = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Anda adalah AI penilai artikel." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const text = response.choices?.[0]?.message?.content || "";
    let jsonOutput;

    try {
      jsonOutput = JSON.parse(text);
    } catch {
      jsonOutput = null;
    }

    // Jika parsing gagal, pakai mock
    if (!jsonOutput) {
      jsonOutput = mockResponse(article);
    }

    return NextResponse.json(jsonOutput);

  } catch (error) {
    // Fallback mock jika error API key
    return NextResponse.json(mockResponse(""), { status: 200 });
  }
}
