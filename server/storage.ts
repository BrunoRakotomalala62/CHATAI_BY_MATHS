import { type Conversation, type Message } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getConversation(id: string): Promise<Conversation | undefined>;
  createConversation(model: string): Promise<Conversation>;
  addMessage(conversationId: string, message: Omit<Message, "id" | "conversationId" | "timestamp">): Promise<Message>;
  getConversationMessages(conversationId: string): Promise<Message[]>;
}

export class MemStorage implements IStorage {
  private conversations: Map<string, Conversation>;

  constructor() {
    this.conversations = new Map();
  }

  async getConversation(id: string): Promise<Conversation | undefined> {
    return this.conversations.get(id);
  }

  async createConversation(model: string): Promise<Conversation> {
    const id = randomUUID();
    const now = new Date();
    const conversation: Conversation = {
      id,
      model,
      messages: [],
      createdAt: now,
      updatedAt: now,
    };
    this.conversations.set(id, conversation);
    return conversation;
  }

  async addMessage(
    conversationId: string,
    message: Omit<Message, "id" | "conversationId" | "timestamp">
  ): Promise<Message> {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) {
      throw new Error(`Conversation ${conversationId} not found`);
    }

    const newMessage: Message = {
      ...message,
      id: randomUUID(),
      conversationId,
      timestamp: new Date(),
    };

    conversation.messages.push(newMessage);
    conversation.updatedAt = new Date();
    
    if (!conversation.title && message.role === "user") {
      conversation.title = message.content.substring(0, 50);
    }

    return newMessage;
  }

  async getConversationMessages(conversationId: string): Promise<Message[]> {
    const conversation = this.conversations.get(conversationId);
    return conversation?.messages || [];
  }
}

export const storage = new MemStorage();
