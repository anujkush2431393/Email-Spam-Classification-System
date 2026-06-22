import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Gemini client initialization
const initializeAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not set. AI classification will fail.");
    return null;
  }
  return new GoogleGenAI({ 
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const ai = initializeAI();

async function startServer() {
  const app = express();

  // Parse JSON bodies with a larger limit for MBOX batch processing
  app.use(express.json({ limit: '10mb' }));

  // API Route: Classify a single email
  app.post("/api/predict", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ error: "No text provided" });
      }

      if (!ai) {
        return res.status(500).json({ error: "Gemini API key not configured on server" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are an expert AI Spam Email Classifier. Read the following email text and classify it as SPAM or HAM.
Also provide a confidence score from 0.0 to 1.0 representing how confident you are.
Provide a short 1-sentence reason for the classification.

Email text:
${text}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              prediction: {
                type: Type.STRING,
                description: "The classification of the email: exactly 'SPAM' or 'HAM'."
              },
              confidence: {
                type: Type.NUMBER,
                description: "Confidence score between 0.0 and 1.0."
              },
              reason: {
                type: Type.STRING,
                description: "Short reason for the classification."
              }
            },
            required: ["prediction", "confidence", "reason"]
          }
        }
      });

      if (!response.text) {
        throw new Error("Empty response from AI");
      }

      const result = JSON.parse(response.text);
      res.json(result);

    } catch (error: any) {
      console.error("Error predicting:", error);
      res.status(500).json({ error: "Failed to classify email. " + error.message });
    }
  });

  // API Route: Process a batch of emails (simulating MBOX)
  app.post("/api/process-batch", async (req, res) => {
    try {
      const { emails } = req.body;
      if (!emails || !Array.isArray(emails)) {
        return res.status(400).json({ error: "Valid emails array is required" });
      }

      if (!ai) {
        return res.status(500).json({ error: "Gemini API key not configured on server" });
      }

      // We process batches of up to 10 to avoid excessive waiting/timeouts or rate limits in demo
      const emailsToProcess = emails.slice(0, 10);
      
      const payloadFormat = emailsToProcess.map((e, index) => `--- Email ${index + 1} ---\n${e}\n`).join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are an expert AI Spam Email Classifier. I will provide you with a batch of emails, separated by '--- Email X ---'.
Classify each email as SPAM or HAM, provide a confidence score (0.0 to 1.0) and a short reason.

Batch of emails:
${payloadFormat}
`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER, description: "The email sequence number starting from 1" },
                prediction: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                reason: { type: Type.STRING }
              },
              required: ["id", "prediction", "confidence", "reason"]
            }
          }
        }
      });

      if (!response.text) {
        throw new Error("Empty response from AI");
      }

      const results = JSON.parse(response.text);
      res.json({ results, totalProcessed: emailsToProcess.length, totalProvided: emails.length });
    } catch (error: any) {
      console.error("Error batch processing:", error);
      res.status(500).json({ error: "Failed to process batch. " + error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // in Express 4, catch-all is '*'
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
