import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "MAHRAJA Luxury Fitness API", timestamp: new Date().toISOString() });
  });

  // AI Custom Fitness Analysis Route
  app.post("/api/ai-coaching", async (req, res) => {
    try {
      const { gender, age, weight, height, goal, bodyFat, activityLevel, dietType } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Return a sophisticated fallback response if API key is not configured yet
        return res.json({
          success: true,
          isFallback: true,
          analysis: {
            headline: "THE MAHRAJA ROYAL METABOLIC BLUEPRINT",
            overview: `Based on your metrics (${age} yrs, ${weight}kg, ${height}cm, Target: ${goal}), your baseline metabolic rate requires a precision-targeted approach. As a MAHRAJA athlete, generic advice is discarded in favor of cellular-level metabolic conditioning.`,
            calorieStrategy: goal === 'fat_loss' 
              ? "Implement a 22% dynamic caloric deficit paired with 2.2g/kg protein synthesis threshold to protect lean myofibrillar density while triggering maximum lipolysis."
              : goal === 'muscle_gain'
              ? "Execute a structured 12% surplus focused on peri-workout nutrient timing to maximize muscle protein synthesis with zero unwanted visceral fat storage."
              : "Utilize nutrient timing cycling to re-partition incoming glycogen directly into skeletal muscle tissue while maintaining low systemic inflammation.",
            trainingStrategy: "4-5 Day High-Frequency Wave Periodization targeting Mechanical Tension & Peak Motor Unit Recruitment. Incorporate 2x weekly low-impact Zone 2 vascular recovery sessions.",
            nutritionRule: `Prioritize high bio-availability clean proteins (wild salmon, pasture-raised eggs, grass-fed beef), complex low-glycemic complex carbs (sweet potato, jasmine rice, quinoa), and anti-inflammatory healthy fats. Avoid processed inflammatory seed oils.`,
            estimatedTimeframe: "8 to 12 weeks for elite level physiological transformation under MAHRAJA 1-on-1 supervision.",
            royalAdvice: "Excellence is not an act, but a daily habit. Your body is the ultimate testament to your discipline."
          }
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are MAHRAJA's Chief Fitness Officer and Master Elite Biomechanics & Nutrition Specialist.
Analyze the following client metrics:
- Gender: ${gender}
- Age: ${age} years
- Weight: ${weight} kg
- Height: ${height} cm
- Target Goal: ${goal}
- Estimated Body Fat: ${bodyFat ? bodyFat + '%' : 'Unspecified'}
- Activity Level: ${activityLevel}
- Dietary Preference: ${dietType || 'Standard High-Protein'}

Provide an authoritative, highly encouraging, dark-luxury tone fitness strategy breakdown in JSON format containing exact keys:
- headline (string, powerful regal title)
- overview (string, 2-3 sentences overview)
- calorieStrategy (string, precise calorie & protein advice)
- trainingStrategy (string, workout periodization recommendation)
- nutritionRule (string, key dietary rule)
- estimatedTimeframe (string, estimated weeks/months to reach goal)
- royalAdvice (string, motivational quote/advice)

Return ONLY valid JSON without markdown wrapping.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const rawText = response.text || '';
      const cleanJsonStr = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanJsonStr);

      return res.json({
        success: true,
        analysis: parsedData
      });
    } catch (error: any) {
      console.error("AI Coaching Error:", error);
      return res.status(500).json({
        error: "Failed to generate AI analysis",
        details: error.message
      });
    }
  });

  // Lead Generation endpoint
  app.post("/api/leads", (req, res) => {
    const { name, email, phone, goal, experience, budget } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    const newLead = {
      id: "LEAD-" + Date.now().toString(36).toUpperCase(),
      name,
      email,
      phone: phone || "Not provided",
      goal: goal || "Fat Loss & Muscle Building",
      experience: experience || "Intermediate",
      budget: budget || "VIP Coaching",
      status: "NEW",
      createdAt: new Date().toISOString()
    };

    console.log("New Lead captured:", newLead);
    return res.json({ success: true, lead: newLead, message: "Application received! A MAHRAJA Senior Coach will reach out via WhatsApp/Email within 2 hours." });
  });

  // Newsletter endpoint
  app.post("/api/subscribe", (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: "Please enter a valid email address" });
    }
    return res.json({ success: true, message: "Welcome to MAHRAJA Inner Circle. Check your inbox for your complimentary Luxury Nutrition Guide." });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MAHRAJA Luxury Fitness Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
