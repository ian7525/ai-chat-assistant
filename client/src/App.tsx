import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>AI Chat Assistant</CardTitle>
          <CardDescription>shadcn/ui 組件正常運行！</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">所有組件都正常工作。</p>
          <Button className="w-full">開始使用!</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
