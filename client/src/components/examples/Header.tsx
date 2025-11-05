import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      currentModel="Claude 3.5 Sonnet"
      onOpenModelSelector={() => console.log('Open model selector')}
    />
  );
}
