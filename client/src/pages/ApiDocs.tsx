import Header from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ApiDocs() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    console.log('Copied to clipboard:', text);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Documentation API</h1>
            <p className="text-muted-foreground">
              Intégrez ChatAI dans vos applications avec notre API REST simple et puissante.
            </p>
          </div>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Code className="h-5 w-5" />
              Point de terminaison principal
            </h2>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge>POST</Badge>
                  <code className="text-sm font-mono bg-muted px-2 py-1 rounded">/api/chat</code>
                </div>
                <p className="text-sm text-muted-foreground">
                  Envoie un message au modèle IA sélectionné et reçoit une réponse.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Corps de la requête</h3>
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "model": "claude-sonnet",
  "message": "Votre question ici",
  "conversationId": "optional-id"
}`}
                  </pre>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard('{"model":"claude-sonnet","message":"Votre question ici","conversationId":"optional-id"}')}
                    data-testid="button-copy-request"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">Réponse</h3>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "id": "msg_123",
  "role": "assistant",
  "content": "Réponse de l'IA...",
  "model": "claude-sonnet",
  "timestamp": "2025-11-05T21:30:00Z"
}`}
                </pre>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Exemples de code</h2>
            
            <Tabs defaultValue="javascript">
              <TabsList>
                <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
                <TabsTrigger value="curl">cURL</TabsTrigger>
              </TabsList>
              
              <TabsContent value="javascript" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`const response = await fetch('/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'claude-sonnet',
    message: 'Bonjour!',
  }),
});

const data = await response.json();
console.log(data.content);`}
                  </pre>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(`const response = await fetch('/api/chat', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ model: 'claude-sonnet', message: 'Bonjour!' })\n});\n\nconst data = await response.json();`)}
                    data-testid="button-copy-js"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="python" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`import requests

response = requests.post(
    'http://localhost:5000/api/chat',
    json={
        'model': 'claude-sonnet',
        'message': 'Bonjour!'
    }
)

data = response.json()
print(data['content'])`}
                  </pre>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(`import requests\n\nresponse = requests.post(\n    'http://localhost:5000/api/chat',\n    json={'model': 'claude-sonnet', 'message': 'Bonjour!'}\n)\n\ndata = response.json()\nprint(data['content'])`)}
                    data-testid="button-copy-python"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="curl" className="mt-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`curl -X POST http://localhost:5000/api/chat \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet",
    "message": "Bonjour!"
  }'`}
                  </pre>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(`curl -X POST http://localhost:5000/api/chat -H "Content-Type: application/json" -d '{"model":"claude-sonnet","message":"Bonjour!"}'`)}
                    data-testid="button-copy-curl"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Modèles disponibles</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-2">Anthropic</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-muted px-1 rounded">claude-haiku</code> - Claude 3 Haiku</li>
                  <li><code className="bg-muted px-1 rounded">claude-sonnet</code> - Claude 3.5 Sonnet</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">OpenAI</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-muted px-1 rounded">gpt-4</code> - GPT-4</li>
                  <li><code className="bg-muted px-1 rounded">gpt-4-turbo</code> - GPT-4 Turbo</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">Google</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-muted px-1 rounded">gemini</code> - Gemini Pro</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
