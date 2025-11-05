import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";

export type AIProvider = "anthropic" | "openai" | "google" | "groq";

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIServiceConfig {
  anthropicApiKey?: string;
  openaiApiKey?: string;
  googleApiKey?: string;
  groqApiKey?: string;
}

export class AIService {
  private anthropic?: Anthropic;
  private openai?: OpenAI;
  private google?: GoogleGenAI;
  private groq?: Groq;

  constructor(config: AIServiceConfig) {
    if (config.anthropicApiKey) {
      this.anthropic = new Anthropic({ apiKey: config.anthropicApiKey });
    }
    if (config.openaiApiKey) {
      this.openai = new OpenAI({ apiKey: config.openaiApiKey });
    }
    if (config.googleApiKey) {
      this.google = new GoogleGenAI({ apiKey: config.googleApiKey });
    }
    if (config.groqApiKey) {
      this.groq = new Groq({ apiKey: config.groqApiKey });
    }
  }

  private getProvider(modelId: string): AIProvider {
    if (modelId.includes("claude")) return "anthropic";
    if (modelId.includes("gpt")) return "openai";
    if (modelId.includes("gemini")) return "google";
    return "groq";
  }

  private getActualModelName(modelId: string): string {
    const modelMap: Record<string, string> = {
      "claude-haiku": "claude-3-haiku-20240307",
      "claude-sonnet": "claude-3-5-sonnet-20241022",
      "gpt-4": "gpt-4-turbo-preview",
      "gpt-4-turbo": "gpt-4-turbo-preview",
      "gemini": "gemini-1.5-flash",
      "llama": "llama-3.3-70b-versatile",
      "mixtral": "mixtral-8x7b-32768",
    };
    return modelMap[modelId] || modelId;
  }

  async chat(modelId: string, messages: AIMessage[]): Promise<string> {
    const provider = this.getProvider(modelId);
    const actualModel = this.getActualModelName(modelId);

    switch (provider) {
      case "anthropic":
        return this.chatAnthropic(actualModel, messages);
      case "openai":
        return this.chatOpenAI(actualModel, messages);
      case "google":
        return this.chatGoogle(actualModel, messages);
      case "groq":
        return this.chatGroq(actualModel, messages);
      default:
        throw new Error(`Unknown provider for model: ${modelId}`);
    }
  }

  private async chatAnthropic(model: string, messages: AIMessage[]): Promise<string> {
    if (!this.anthropic) {
      throw new Error("Anthropic API key not configured");
    }

    const response = await this.anthropic.messages.create({
      model,
      max_tokens: 1024,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
    });

    const content = response.content[0];
    return content.type === "text" ? content.text : "";
  }

  private async chatOpenAI(model: string, messages: AIMessage[]): Promise<string> {
    if (!this.openai) {
      throw new Error("OpenAI API key not configured");
    }

    const response = await this.openai.chat.completions.create({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
    });

    return response.choices[0]?.message?.content || "";
  }

  private async chatGoogle(model: string, messages: AIMessage[]): Promise<string> {
    if (!this.google) {
      throw new Error("Google API key not configured");
    }

    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await this.google.models.generateContent({
      model,
      contents,
    });

    return response.text || "";
  }

  private async chatGroq(model: string, messages: AIMessage[]): Promise<string> {
    if (!this.groq) {
      throw new Error("Groq API key not configured");
    }

    const response = await this.groq.chat.completions.create({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
    });

    return response.choices[0]?.message?.content || "";
  }

  async *chatStream(modelId: string, messages: AIMessage[]): AsyncGenerator<string> {
    const provider = this.getProvider(modelId);
    const actualModel = this.getActualModelName(modelId);

    switch (provider) {
      case "anthropic":
        yield* this.chatAnthropicStream(actualModel, messages);
        break;
      case "openai":
        yield* this.chatOpenAIStream(actualModel, messages);
        break;
      case "google":
        yield* this.chatGoogleStream(actualModel, messages);
        break;
      case "groq":
        yield* this.chatGroqStream(actualModel, messages);
        break;
      default:
        throw new Error(`Unknown provider for model: ${modelId}`);
    }
  }

  private async *chatAnthropicStream(model: string, messages: AIMessage[]): AsyncGenerator<string> {
    if (!this.anthropic) {
      throw new Error("Anthropic API key not configured");
    }

    const stream = await this.anthropic.messages.create({
      model,
      max_tokens: 1024,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      stream: true,
    });

    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        yield event.delta.text;
      }
    }
  }

  private async *chatOpenAIStream(model: string, messages: AIMessage[]): AsyncGenerator<string> {
    if (!this.openai) {
      throw new Error("OpenAI API key not configured");
    }

    const stream = await this.openai.chat.completions.create({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        yield content;
      }
    }
  }

  private async *chatGoogleStream(model: string, messages: AIMessage[]): AsyncGenerator<string> {
    if (!this.google) {
      throw new Error("Google API key not configured");
    }

    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await this.google.models.generateContentStream({
      model,
      contents,
    });

    for await (const chunk of response.stream) {
      if (chunk.candidates && chunk.candidates.length > 0) {
        const parts = chunk.candidates[0].content?.parts;
        if (parts) {
          for (const part of parts) {
            if (part.text) {
              yield part.text;
            }
          }
        }
      }
    }
  }

  private async *chatGroqStream(model: string, messages: AIMessage[]): AsyncGenerator<string> {
    if (!this.groq) {
      throw new Error("Groq API key not configured");
    }

    const stream = await this.groq.chat.completions.create({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        yield content;
      }
    }
  }
}

export const createAIService = () => {
  return new AIService({
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    openaiApiKey: process.env.OPENAI_API_KEY,
    googleApiKey: process.env.GEMINI_API_KEY,
    groqApiKey: process.env.GROQ_API_KEY,
  });
};
