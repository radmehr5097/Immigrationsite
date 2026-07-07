import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse request bodies as JSON
app.use(express.json());

// Initialize Gemini client (server-side only)
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined in environment variables.");
  }
} catch (error) {
  console.error("Failed to initialize Gemini client:", error);
}

// AI Assistant Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!ai) {
      // Return beautiful fallback responses when API Key is missing, so the demo is always functional
      return res.json({
        text: `سلام! خوشحالم که به پورتال افق ویزا سر زدید. متأسفانه کلید اتصال به هوش مصنوعی تنظیم نشده است، اما من می‌توانم به شما بگویم که ما خدمات بی‌نظیری برای مهاجرت به آلمان 🇩🇪، اتریش 🇦🇹، هلند 🇳🇱 و سایر کشورهای اروپایی ارائه می‌دهیم. \n\nلطفاً فرم مشاوره رایگان را پر کنید یا با شماره **09138665345** تماس بگیرید تا مستقیماً به مشاوران ارشد ما متصل شوید!`
      });
    }

    // Prepare contents with chat history for context
    const contents: any[] = [];
    
    // Add history
    if (history && Array.isArray(history)) {
      history.forEach((turn: { role: string; text: string }) => {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.text }]
        });
      });
    }

    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `شما یک دستیار هوش مصنوعی و وکیل مهاجرتی فوق‌العاده حرفه‌ای، مودب و باوقار برای دفتر حقوقی "افق ویزا" (Visa Horizon) هستید.
لحن شما باید بسیار محترمانه، متخصصانه، امیدوارکننده و حقوقی باشد.
تمامی پاسخ‌های شما باید به زبان فارسی و با ادبیات شیک و ساختار یافته نوشته شود.
به کاربران در پاسخ به سوالات مهاجرت به اروپا (آلمان، اتریش، هلند، فرانسه، سوئد و غیره) کمک کنید.
اطلاعات دقیق و کاربردی ارائه دهید، مثلاً:
- برای آلمان: اشاره به ویزای جستجوی کار، ویزای کار مستقیم، نیاز به مدرک تحصیلی معتبر (آنابین)، سطح زبان آلمانی B1/B2 یا انگلیسی قوی.
- برای اتریش: اشاره به کارت قرمز-سفید-قرمز (Red-White-Red Card) و سیستم امتیازبندی آن بر اساس سن، مدرک تحصیلی، زبان و سابقه کار.
- برای هلند: اشاره به ویزای نوآوری و استارت‌آپ یا مهاجران متخصص (Highly Skilled Migrant).
پاسخ‌ها را خیلی طولانی نکنید که خسته‌کننده شود. در پایان پاسخ‌ها به زیبایی یادآوری کنید که برای ارزیابی دقیق‌تر و رسمی‌تر پرونده، بهتر است فرم مشاوره رایگان سایت را تکمیل کنند یا با کارشناسان ما تماس بگیرند (09138665345 | تلگرام: @assreai).`,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in AI Chat:", error);
    res.status(500).json({ error: "Failed to generate AI response" });
  }
});

// Setup Vite middleware or static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
