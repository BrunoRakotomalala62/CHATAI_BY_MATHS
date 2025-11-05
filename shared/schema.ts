import { z } from "zod";

export const messageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  model: z.string().optional(),
  timestamp: z.date(),
});

export const conversationSchema = z.object({
  id: z.string(),
  title: z.string().optional(),
  model: z.string(),
  messages: z.array(messageSchema),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const chatRequestSchema = z.object({
  model: z.string(),
  message: z.string(),
  conversationId: z.string().optional(),
});

export type Message = z.infer<typeof messageSchema>;
export type Conversation = z.infer<typeof conversationSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
