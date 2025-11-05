import { useState, useEffect, useRef } from "react";
import Header from "@/components/Header";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import ModelSelector, { type AIModel } from "@/components/ModelSelector";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const defaultModels: AIModel[] = [
  { id: "llama", name: "Llama 3.3 70B", provider: "Groq", description: "Modèle open source rapide et gratuit", icon: "zap" },
  { id: "mixtral", name: "Mixtral 8x7B", provider: "Groq", description: "Modèle Mixtral ultra-rapide", icon: "zap" },
  { id: "claude-haiku", name: "Claude 3 Haiku", provider: "Anthropic", description: "Rapide et efficace", icon: "zap" },
  { id: "claude-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic", description: "Équilibre qualité/vitesse", icon: "sparkles" },
  { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Raisonnement complexe", icon: "bot" },
  { id: "gemini", name: "Gemini Pro", provider: "Google", description: "Modèle multimodal", icon: "sparkles" },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedModel, setSelectedModel] = useState("llama");
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [availableModels, setAvailableModels] = useState<AIModel[]>(defaultModels);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [streamingContent, setStreamingContent] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetch("/api/models")
      .then(res => res.json())
      .then(data => {
        if (data.models) {
          const models = data.models.map((m: any) => ({
            ...m,
            icon: m.provider === "Groq" ? "zap" : m.provider === "Anthropic" ? "sparkles" : "bot",
          }));
          setAvailableModels(models);
        }
      })
      .catch(err => console.error("Failed to load models:", err));
  }, []);

  const currentModelName = availableModels.find(m => m.id === selectedModel)?.name || "AI";

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setStreamingContent("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          message: content,
          conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";
      let buffer = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() || "";

          for (const event of events) {
            const lines = event.split("\n");
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                try {
                  const data = JSON.parse(line.slice(6));
                  
                  if (data.chunk) {
                    fullContent += data.chunk;
                    setStreamingContent(fullContent);
                  }
                  
                  if (data.done) {
                    if (data.conversationId) {
                      setConversationId(data.conversationId);
                    }
                    
                    const aiMessage: Message = {
                      id: data.message?.id || Date.now().toString(),
                      role: "assistant",
                      content: data.message?.content || fullContent,
                      timestamp: new Date(data.message?.timestamp || Date.now()),
                    };
                    
                    setMessages(prev => [...prev, aiMessage]);
                    setStreamingContent("");
                    setIsLoading(false);
                    
                    if (data.error) {
                      toast({
                        variant: "destructive",
                        title: "Erreur API",
                        description: "Vérifiez que vous avez configuré la clé API pour ce modèle.",
                      });
                    }
                  }
                } catch (e) {
                  console.error("Failed to parse SSE data:", e);
                }
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setIsLoading(false);
      setStreamingContent("");
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de se connecter au serveur. Vérifiez que le serveur est démarré.",
      });
    }
  };

  const handleSelectModel = (modelId: string) => {
    setSelectedModel(modelId);
    setShowModelSelector(false);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header
        currentModel={currentModelName}
        onOpenModelSelector={() => setShowModelSelector(true)}
      />

      <main className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-6">
            <div className="max-w-2xl text-center space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold">Bienvenue sur ChatAI</h1>
              <p className="text-muted-foreground text-lg">
                Discutez avec plusieurs modèles d'IA : Claude, GPT-4, Gemini et plus encore.
              </p>
              <div className="pt-4">
                <Button onClick={() => setShowModelSelector(true)} size="lg" data-testid="button-choose-model">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Choisir un modèle
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto p-6">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                modelName={message.role === "assistant" ? currentModelName : undefined}
                timestamp={message.timestamp}
              />
            ))}
            {(isLoading || streamingContent) && (
              <ChatMessage
                role="assistant"
                content={streamingContent || "..."}
                modelName={currentModelName}
                timestamp={new Date()}
              />
            )}
          </div>
        )}
      </main>

      <ChatInput
        onSend={handleSendMessage}
        disabled={isLoading}
        placeholder={`Posez votre question à ${currentModelName}...`}
      />

      <Dialog open={showModelSelector} onOpenChange={setShowModelSelector}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sélectionner un modèle IA</DialogTitle>
          </DialogHeader>
          <ModelSelector
            models={availableModels}
            selectedModel={selectedModel}
            onSelectModel={handleSelectModel}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
