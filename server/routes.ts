import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createAIService } from "./ai-service";
import { chatRequestSchema } from "@shared/schema";
import { z } from "zod";

const aiService = createAIService();

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const validatedData = chatRequestSchema.parse(req.body);
      const { model, message, conversationId } = validatedData;

      let convId = conversationId;
      if (!convId) {
        const newConv = await storage.createConversation(model);
        convId = newConv.id;
      }

      const userMessage = await storage.addMessage(convId, {
        role: "user",
        content: message,
        model,
      });

      const conversationMessages = await storage.getConversationMessages(convId);
      const aiMessages = conversationMessages.map(m => ({
        role: m.role,
        content: m.content,
      }));

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      let fullResponse = "";

      try {
        for await (const chunk of aiService.chatStream(model, aiMessages)) {
          fullResponse += chunk;
          res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
        }

        const assistantMessage = await storage.addMessage(convId, {
          role: "assistant",
          content: fullResponse,
          model,
        });

        res.write(`data: ${JSON.stringify({ 
          done: true, 
          message: assistantMessage,
          conversationId: convId 
        })}\n\n`);
        res.end();
      } catch (aiError: any) {
        const errorMessage = `Erreur: ${aiError.message}. Veuillez vérifier que vous avez configuré la clé API appropriée pour ce modèle.`;
        const assistantMessage = await storage.addMessage(convId, {
          role: "assistant",
          content: errorMessage,
          model,
        });

        res.write(`data: ${JSON.stringify({ 
          done: true, 
          error: true,
          message: assistantMessage,
          conversationId: convId 
        })}\n\n`);
        res.end();
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid request", details: error.errors });
      } else {
        console.error("Chat error:", error);
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  app.get("/api/models", (_req: Request, res: Response) => {
    res.json({
      models: [
        { id: "llama", name: "Llama 3.3 70B", provider: "Groq", description: "Modèle open source rapide et gratuit" },
        { id: "mixtral", name: "Mixtral 8x7B", provider: "Groq", description: "Modèle Mixtral ultra-rapide" },
        { id: "claude-haiku", name: "Claude 3 Haiku", provider: "Anthropic", description: "Rapide et efficace" },
        { id: "claude-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic", description: "Équilibre qualité/vitesse" },
        { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Raisonnement complexe" },
        { id: "gemini", name: "Gemini Pro", provider: "Google", description: "Modèle multimodal" },
      ]
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
