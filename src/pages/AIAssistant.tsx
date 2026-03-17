import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Bot, Send, Sparkles, UtensilsCrossed, ShoppingCart, BarChart3 } from "lucide-react";
import { useState } from "react";

const suggestions = [
  { icon: UtensilsCrossed, text: "Which menu items have the highest margins?", color: "text-primary" },
  { icon: ShoppingCart, text: "What should I reorder this week?", color: "text-success" },
  { icon: BarChart3, text: "How can I reduce food waste?", color: "text-warning" },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

const demoMessages: Message[] = [
  { role: "user", content: "What's our food cost trend looking like?" },
  { role: "assistant", content: "Your food cost has been **trending down** over the last 8 weeks — from 32.1% to **29.3%**, which is below your 30% target. 🎉\n\nKey drivers:\n• Switched salmon supplier — saved $2.50/lb\n• Reduced portion waste on risotto by 15%\n• Seasonal produce prices dropped 8%\n\nI'd recommend locking in current seafood prices with Premium Seafood Inc for Q2. Want me to draft a purchase order?" },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(demoMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I've analyzed your kitchen data. Your top 3 highest-margin dishes are **Margherita Pizza** (78% margin), **Caesar Salad** (79% margin), and **Mushroom Risotto** (76% margin). Consider featuring these as daily specials to boost profitability."
      }]);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">AI Kitchen Assistant</h1>
            <p className="text-sm text-muted-foreground">Powered by AI · Analyzes your restaurant data in real-time</p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => setInput(s.text)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-card hover:bg-muted/50 transition-colors text-sm"
            >
              <s.icon className={`w-4 h-4 ${s.color}`} />
              <span>{s.text}</span>
            </button>
          ))}
        </div>

        <div className="kpi-card min-h-[500px] flex flex-col">
          <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
                <div className={`max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50"
                }`}>
                  {msg.content.split("\n").map((line, j) => (
                    <p key={j} className={j > 0 ? "mt-2" : ""}>
                      {line.split("**").map((part, k) =>
                        k % 2 === 1 ? <strong key={k}>{part}</strong> : part
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 border-t pt-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about menu costing, inventory, food waste..."
              className="flex-1 text-sm bg-muted/30 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <Button onClick={handleSend} size="icon" className="rounded-xl">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
