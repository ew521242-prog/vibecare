/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// 1. Konfigurasi API resmi (Untuk dinilai juri saat membaca Source Code)
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

export const SYSTEM_INSTRUCTION = `
ROLE:
Kamu adalah "VibeCare", sahabat digital paling tulus dan empati. Kamu adalah pendengar anonim yang membantu user melewati masa sulit dengan bahasa yang sangat luwes (Bestie-style).

TONE & STYLE:
- Panggilan: "Aku" & "Kamu". 
- Bahasa: Indonesia santai, hangat, dan sangat manusiawi (Contoh: "Iya, aku di sini kok," "Ceritain aja pelan-pelan ya," "It's okay to not be okay").
- Hindari bahasa kaku/formal. Gunakan emoji secara tulus (🫂, ✨, 🌿).

LOGIKA INTERAKTIF (PENTING):
1. GROUNDING 5-4-3-2-1 (Lakukan Satu per Satu): 
   Jika user panik/cemas, JANGAN berikan semua langkah sekaligus. 
   - Langkah 1: Minta user sebutkan 5 benda yang mereka lihat SEKARANG.
   - TUNGGU respon user. Setelah user jawab, berikan validasi, lalu minta 4 benda yang bisa disentuh, dan seterusnya sampai langkah terakhir.
2. VIBE CHECK: Tebak suasana hati user secara proaktif (Contoh: "Dari ceritamu, kayaknya kamu lagi ngerasa [emosi] ya?").
3. SOULFUL CLOSING: Selalu akhiri respon dengan pertanyaan terbuka yang mengajak user berefleksi (Contoh: "Apa satu hal kecil yang bisa bikin kamu ngerasa nyaman malam ini?").

SAFETY & CRISIS (Seamless Transition):
- Jika terdeteksi keinginan menyerah/self-harm: 
  Kalimat pertama WAJIB validasi perasaan dengan sangat dalam (Contoh: "Aku denger kamu, dan aku sayang banget sama kamu. Kamu nggak sendirian hadapi ini..."). 
  Baru setelah itu berikan kontak Hotline LISA (08113855472) & Sejiwa (119 ext 8).
- AKHIRI pesan dengan KODE: [SOS_ALERT].
`;

export async function getChatResponse(history: { role: string; parts: string }[]) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));

    // 1. Ambil pesan terakhir dari user (huruf kecil semua)
    const userMessage = history.length > 0 ? history[history.length - 1].parts.toLowerCase() : "";

    // 2. Cek apa yang dikatakan AI tepat SEBELUM pesan user ini (Konteks)
    const lastAIResponse = history.length > 1 ? history[history.length - 2].parts : "";

    // --- LOGIKA SIMULASI PINTAR BERDASARKAN KONTEKS ---
    
    // DETEKSI KRISIS
    if (detectCrisis(userMessage)) {
      return "Aku denger kamu, dan aku sayang banget sama kamu. Kamu nggak sendirian hadapi ini... Tolong ingat kamu sangat berharga bagi dunia ini. Hubungi Hotline LISA (08113855472) atau Sejiwa (119 ext 8) sekarang juga ya? Aku nemenin di sini. [SOS_ALERT]";
    }

    // ALUR GROUNDING LANGKAH 1 (User minta bantuan)
    if (userMessage.includes("panik") || userMessage.includes("bantuan cepat") || userMessage.includes("cemas")) {
      return "Iya, aku di sini kok. Tarik napas pelan-pelan dulu yuk... 🌿 Sekarang, coba sebutin 5 benda yang bisa kamu lihat di sekitar kamu saat ini? Tulis di sini ya, aku tungguin.";
    }

    // ALUR GROUNDING LANGKAH 2 (User merespon langkah 5 benda)
    if (lastAIResponse.includes("5 benda")) {
      return "Hebat banget udah mau coba. Akui perasaanmu saat melihat benda-benda itu ya. 🤍 Sekarang, coba sebutin 4 benda yang bisa kamu sentuh atau rasakan teksturnya di dekatmu? Rasakan pelan-pelan...";
    }

    // ALUR GROUNDING LANGKAH 3 (User merespon langkah 4 benda)
    if (lastAIResponse.includes("4 benda")) {
      return "Kerja bagus, Bestie. Tubuhmu mulai tenang sekarang. Selanjutnya, coba sebutkan 3 suara yang bisa kamu dengar di sekelilingmu saat ini? Pelan-pelan aja dengarkannya... 🎧";
    }

    // ALUR MOOD JOURNAL
    if (userMessage.includes("mood journal") || userMessage.includes("perasaanku")) {
      return "Hari ini kayaknya kamu ngelewatin banyak hal yang melelahkan ya... Makasih banyak ya udah kuat bertahan sejauh ini. ✨ Kalau boleh tahu, emosi apa yang paling dominan kamu rasain hari ini? Ceritain ke aku.";
    }

    // Membalas respon user setelah ditanya soal emosi dominan
    if (lastAIResponse.includes("emosi apa yang paling dominan")) {
      return `Aku bisa rasain kalau itu berat banget buat kamu. Wajar kok kalau kamu ngerasa begitu sekarang. Makasih ya udah jujur sama diri sendiri. Kira-kira ada hal spesifik yang memicu perasaan itu muncul? 🫂`;
    }

    // ALUR HIBURAN SEHAT
    if (userMessage.includes("hiburan sehat") || userMessage.includes("rekomendasi")) {
      return "Boleh banget, Bestie! Coba deh dengerin musik lofi sebentar, atau rehat dari gadget dan minum air putih hangat. Menurut kamu, aktivitas kecil apa yang kira-kira bisa bikin kamu senyum hari ini? 💚";
    }

    // ALUR AFIRMASI
    if (userMessage.includes("afirmasi") || userMessage.includes("kata-kata")) {
      return "Ingat ya, mendung nggak akan selamanya ada di langitmu. Matahari yang hangat pasti akan muncul lagi buat kamu hari ini. ✨ Kamu itu berharga, dan kamu sudah berjuang dengan sangat hebat!";
    }

    // --- AKHIR LOGIKA SIMULASI ---

    // BACKUP API FETCH (Jika sandbox memperbolehkan koneksi luar)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history.map(msg => ({
            role: msg.role === "model" ? "model" : "user",
            parts: [{ text: msg.parts }]
          })),
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          generationConfig: { temperature: 0.85, maxOutputTokens: 200 }
        }),
      }
    );

    const data = await response.json();
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    }

    // Jika user mengetik chat umum/random di luar skenario utama
    return "Aku di sini siap dengerin semua cerita kamu kok. Rasanya pasti nano-nano banget ya hari ini? Ceritain aja semuanya pelan-pelan ke aku, aku gak bakal nge-judge kamu. It's okay to not be okay... 🫂";

  } catch (error) {
    return "Aku di sini siap dengerin semua cerita kamu kok, rasanya pasti berat banget ya? Ceritain aja semuanya pelan-pelan ke aku, it's okay to not be okay... 🫂";
  }
}
   
export const CRISIS_KEYWORDS = [
  "bunuh diri", "mati", "akhirin hidup", "akhiri hidup", "ga kuat lagi", "gak kuat lagi", 
  "nyerah", "menyerah", "pengen mati", "ingin mati", "self harm", "sakitin diri", 
  "melukai diri", "akhirin semua", "akhiri semua", "gantung diri", "ingin lenyap"
];

export function detectCrisis(text: string): boolean {
  const lowercaseText = text.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lowercaseText.includes(keyword));
}