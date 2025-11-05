import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="p-6 space-y-4 max-w-4xl mx-auto">
      <ChatMessage
        role="user"
        content="Qu'est-ce que l'intelligence artificielle ?"
        timestamp={new Date()}
      />
      <ChatMessage
        role="assistant"
        content="L'intelligence artificielle (IA) est un domaine de l'informatique qui vise à créer des systèmes capables d'effectuer des tâches qui nécessitent normalement l'intelligence humaine. Cela inclut :\n\n- **Apprentissage** : Capacité à s'améliorer avec l'expérience\n- **Raisonnement** : Résoudre des problèmes complexes\n- **Perception** : Comprendre le langage, les images, etc.\n\nLes modèles comme moi utilisent l'apprentissage automatique pour traiter et générer du texte."
        modelName="Claude 3.5 Sonnet"
        timestamp={new Date()}
      />
    </div>
  );
}
