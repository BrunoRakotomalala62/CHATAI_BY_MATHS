import { useState } from "react";
import Header from "@/components/Header";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import ModelSelector, { type AIModel } from "@/components/ModelSelector";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const availableModels: AIModel[] = [
  { id: "claude-haiku", name: "Claude 3 Haiku", provider: "Anthropic", description: "Rapide et efficace", icon: "zap" },
  { id: "claude-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic", description: "Équilibre qualité/vitesse", icon: "sparkles" },
  { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Raisonnement complexe", icon: "bot" },
  { id: "gemini", name: "Gemini Pro", provider: "Google", description: "Modèle multimodal", icon: "sparkles" },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedModel, setSelectedModel] = useState("claude-sonnet");
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Réponse simulée de ${currentModelName}. Dans la version complète, ceci sera remplacé par une vraie réponse de l'API.\n\nVotre question était : "${content}"`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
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
            {isLoading && (
              <div className="flex gap-4 mb-6">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-75" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-150" />
                  </div>
                </div>
              </div>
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
