import { Bot, Sparkles, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  icon?: "bot" | "sparkles" | "zap";
}

interface ModelSelectorProps {
  models: AIModel[];
  selectedModel: string;
  onSelectModel: (modelId: string) => void;
}

const iconMap = {
  bot: Bot,
  sparkles: Sparkles,
  zap: Zap,
};

export default function ModelSelector({ models, selectedModel, onSelectModel }: ModelSelectorProps) {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Sélectionner un modèle IA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {models.map((model) => {
            const Icon = iconMap[model.icon || "bot"];
            const isSelected = selectedModel === model.id;
            
            return (
              <Card
                key={model.id}
                className={`p-4 cursor-pointer transition-all hover-elevate ${
                  isSelected ? "ring-2 ring-primary border-primary" : ""
                }`}
                onClick={() => onSelectModel(model.id)}
                data-testid={`card-model-${model.id}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{model.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{model.provider}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {model.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
