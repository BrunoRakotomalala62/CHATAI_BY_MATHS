import { useState } from 'react';
import ModelSelector from '../ModelSelector';

export default function ModelSelectorExample() {
  const [selected, setSelected] = useState("claude-haiku");
  
  const models = [
    { id: "claude-haiku", name: "Claude 3 Haiku", provider: "Anthropic", description: "Rapide et efficace pour les tâches quotidiennes", icon: "zap" as const },
    { id: "claude-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic", description: "Équilibre parfait entre vitesse et qualité", icon: "sparkles" as const },
    { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Modèle puissant pour raisonnement complexe", icon: "bot" as const },
    { id: "gemini", name: "Gemini Pro", provider: "Google", description: "Modèle multimodal de Google", icon: "sparkles" as const },
  ];

  return (
    <ModelSelector
      models={models}
      selectedModel={selected}
      onSelectModel={(id) => {
        console.log('Model selected:', id);
        setSelected(id);
      }}
    />
  );
}
