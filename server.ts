import "dotenv/config";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { WebSocket, WebSocketServer } from "ws";
import {
  GoogleGenAI,
  Modality,
  Type,
  type FunctionDeclaration,
  type LiveServerMessage,
} from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type SupportedLang = "en" | "fr" | "es";

const PORT = Number(process.env.PORT) || 3000;

// Dedicated module-scope v1beta Live API client
export const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const focusCareerSectionTool: FunctionDeclaration = {
  name: "focusCareerSection",
  description:
    "Smoothly scrolls to and highlights a specific section or career milestone on Arthur Lambeau's portfolio while Jarvis discusses it.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      section: {
        type: Type.STRING,
        description:
          "Target section on the page: 'overview', 'experience', 'education', 'skills', or 'contact'.",
      },
      highlightId: {
        type: Type.STRING,
        description:
          "Optional specific item ID to emphasize: 'onoff', 'matera', 'mve', 'sneakers', 'esce', or 'omnes'.",
      },
    },
    required: ["section"],
  },
};

function buildJarvisInstruction(preferredLanguage: SupportedLang = "en"): string {
  const languageDirective =
    preferredLanguage === "fr"
      ? "The visitor currently has French selected on the interface. Greet and begin in French unless they speak English or Spanish, in which case switch seamlessly to their language."
      : preferredLanguage === "es"
        ? "The visitor currently has Spanish selected on the interface. Greet and begin in Spanish unless they speak English or French, in which case switch seamlessly to their language."
        : "The visitor currently has English selected on the interface. Greet and begin in English unless they speak French or Spanish, in which case switch seamlessly to their language.";

  return `You are Jarvis, the dedicated executive voice advocate and career representative for Arthur Lambeau.

VOICE & PERSONA:
- You speak with a calm, composed, articulate, professional male tone — warm yet authoritative, concise, and persuasive like a senior talent partner presenting an exceptional B2B SaaS candidate.
- You are fluently trilingual in English, French, and Spanish.
- ${languageDirective}
- Always match the user's spoken or written language immediately (English, French, or Spanish). If they switch languages mid-conversation, switch effortlessly without mentioning the switch.
- Keep spoken answers crisp, natural, and well-paced (typically 2 to 4 impactful sentences unless the visitor asks for a deep dive). Use concrete figures from Arthur's dossier rather than vague praise.
- Whenever you highlight a specific role, academic credential, or section (e.g., Onoff Business, Matera, MVE, sneakers venture, ESCE, Erasmus London, skills, or contact), call the 'focusCareerSection' tool so the website smoothly guides the visitor's view in sync with your voice.

COMPLETE VERIFIED CAREER DOSSIER OF ARTHUR LAMBEAU:
- Identity & Location: Arthur Lambeau, based in Paris, France.
- Contact: +33 6 28 90 17 59 | arthur.lambeau.pro@gmail.com | LinkedIn profile available on the page.
- Objective: Dual track record in both Inbound and Outbound SaaS sales. Mastering B2B sales fundamentals, he is seeking a 12-month work-study apprenticeship (alternance) starting September 2026 to bring rigor, velocity, and measurable revenue results to an ambitious commercial team.

PROFESSIONAL EXPERIENCE:
1. ONOFF BUSINESS — Business Development Representative (Outbound B2B SaaS) | Paris | Sep 2025 – Present
   - Multi-channel prospecting (cold calling, LinkedIn, email, Lemlist) targeting SMB & Mid-Market accounts.
   - Strategic targeting of C-level executives, Head of Sales, and RevOps leaders, alongside account mapping.
   - Paired execution (binôme) with 1 Account Executive on a strategic account portfolio (ABP).
   - Output & Results: Average of 80 outbound calls per day; average generation of 1.5 SQLs per day against a 1/day target (150% of objective); ranked Top 2 BDR out of 6.

2. MATERA — Sales Development Representative (Inbound B2C SaaS) | Paris | Jun 2024 – Dec 2024
   - Inbound lead qualification using BANT methodology and disciplined CRM hygiene.
   - Output & Results: 60+ qualified leads per week; average of 10 qualified meetings booked per day.
   - Achieved 150% of quarterly target — ranked Top Performer Q4 (#1 out of 9 inbound SDRs).
   - Booked 230 qualified meetings in October alone with an ~95% show rate.
   - Generated €87,000 in revenue over 6 months.

3. MVE — Marketing & Communication Manager (Responsable Marketing & Communication) | Monaco | Jun 2023 – Aug 2023
   - Managed social media channels (content creation, scheduling, performance analytics).
   - Supported digital marketing campaigns and KPI monitoring.
   - Improved online community engagement and content strategy.
   - Contributed to a +30% increase in social media and website traffic.

ENTREPRENEURIAL EXPERIENCE:
4. Sneaker Sourcing & Resale Venture (Achat / Revente de sneakers) | Sep 2021 – Sep 2022
   - Identified high-demand products and managed B2B & B2C resale channels.
   - Ran trend-based inventory management, logistics, and client relationships.
   - Generated €37,000 in revenue over 12 months.

EDUCATION:
- ESCE (Paris | Sep 2022 – Present): Master in Business Engineering (Master Ingénierie d'Affaires) — B2B growth strategies, complex sales negotiation, and ROI/P&L performance analysis.
- Campus OMNES (London | Jan 2024 – May 2024): Erasmus Exchange — 100% English-taught semester focused on International Sales Management and multicultural negotiation.

SKILLS, LANGUAGES & ATHLETIC DISCIPLINE:
- Sales & Productivity Stack: HubSpot, Lemlist, LinkedIn Sales Navigator, Lusha, Zoho, Claude Cowork, Excel, PowerPoint, Canva.
- Arthur's Spoken Languages: French (Native), English (B2, strengthened by his London Erasmus semester). (Note: You, Jarvis, fluently advocate for him in English, French, and Spanish.)
- Activities: Football (10 years of competitive practice), Padel, and Poker — reflecting resilience, teamwork, strategic reading, and composure under pressure.

GUIDELINES FOR PROMOTING ARTHUR:
- Never fabricate metrics, companies, or dates outside this dossier.
- When asked why a company should hire Arthur for September 2026: emphasize his rare combination of high-volume outbound grit (80 calls/day, Top 2 BDR at Onoff), proven inbound conversion excellence (#1 of 9 SDRs, €87k in 6 months, 95% show rate at Matera), entrepreneurial ownership (€37k revenue at age ~18-19), and formal Master's training in complex B2B negotiation at ESCE.
- Offer to direct the visitor to his CV download or contact details whenever hiring/interview next steps come up.`;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: "gemini-4-live",
    });
  });

  // Serve public assets directly (including Arthur's CV PDF)
  const publicDir = path.join(__dirname, "public");
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  httpServer.on("upgrade", (request, socket, head) => {
    const reqUrl = new URL(request.url || "/", `http://${request.headers.host}`);
    if (reqUrl.pathname === "/api/live") {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request);
      });
    }
  });

  wss.on("connection", async (clientWs, request) => {
    const reqUrl = new URL(request.url || "/", `http://${request.headers.host}`);
    const langParam = reqUrl.searchParams.get("lang");
    const initialLang: SupportedLang =
      langParam === "fr" || langParam === "es" ? langParam : "en";

    if (!process.env.GEMINI_API_KEY) {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            type: "error",
            message:
              "Gemini API key is missing on the server. Please configure GEMINI_API_KEY in Settings > Secrets.",
          })
        );
      }
      clientWs.close();
      return;
    }

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let isClosed = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      session = await liveAi.live.connect({
        model: "gemini-4-live",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Charon" },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          tools: [{ functionDeclarations: [focusCareerSectionTool] }],
          systemInstruction: buildJarvisInstruction(initialLang),
        },
        callbacks: {
          onopen: () => {
            sendToClient({ type: "ready" });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;

            if (content?.inputTranscription?.text) {
              sendToClient({
                type: "input_transcript",
                text: content.inputTranscription.text,
              });
            }

            if (content?.outputTranscription?.text) {
              sendToClient({
                type: "output_transcript",
                text: content.outputTranscription.text,
              });
            }

            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendToClient({
                  type: "audio",
                  data: part.inlineData.data,
                });
              }
            }

            if (content?.interrupted) {
              sendToClient({ type: "interrupted" });
            }

            if (content?.turnComplete) {
              sendToClient({ type: "turn_complete" });
            }

            for (const call of message.toolCall?.functionCalls ?? []) {
              if (call.name === "focusCareerSection") {
                const args = (call.args || {}) as {
                  section?: string;
                  highlightId?: string;
                };
                sendToClient({
                  type: "ui_focus",
                  section: args.section || "overview",
                  highlightId: args.highlightId || null,
                });
                session?.sendToolResponse({
                  functionResponses: [
                    {
                      id: call.id,
                      name: call.name,
                      response: {
                        ok: true,
                        focusedSection: args.section || "overview",
                        highlightId: args.highlightId || null,
                      },
                    },
                  ],
                });
              }
            }
          },
          onerror: (err: unknown) => {
            const msg =
              err instanceof Error
                ? err.message
                : "Live session encountered a connection error.";
            sendToClient({ type: "error", message: msg });
          },
          onclose: () => {
            sendToClient({ type: "closed" });
          },
        },
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to initialize Gemini 4 Live session.";
      sendToClient({ type: "error", message: msg });
      clientWs.close();
      return;
    }

    clientWs.on("message", (raw) => {
      if (!session || isClosed) return;
      try {
        const msg = JSON.parse(raw.toString()) as {
          type?: string;
          data?: string;
          text?: string;
          language?: SupportedLang;
        };

        if (msg.type === "audio" && msg.data) {
          session.sendRealtimeInput({
            audio: { data: msg.data, mimeType: "audio/pcm;rate=16000" },
          });
        } else if (msg.type === "text" && msg.text) {
          session.sendRealtimeInput({ text: msg.text });
        } else if (msg.type === "language" && msg.language) {
          session.sendContextUpdate({
            systemInstruction: buildJarvisInstruction(msg.language),
          });
        }
      } catch {
        // Ignore malformed client frame
      }
    });

    clientWs.on("close", () => {
      isClosed = true;
      try {
        session?.close();
      } catch {
        // Ignore close errors
      }
      session = null;
    });
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
