"use client"

import { useState, useRef, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Send, 
  Bot, 
  User, 
  Loader2, 
  AlertTriangle, 
  ArrowRight,
  Stethoscope,
  Volume2,
  Mic
} from "lucide-react"
import { aiSymptomChecker } from "@/ai/flows/ai-symptom-checker-flow"
import { Badge } from "@/components/ui/badge"

type Message = {
  role: "user" | "model"
  content: string
  suggestedConditions?: string[]
  recommendedNextSteps?: string
  followUpQuestions?: string[]
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I'm your AI health assistant. How are you feeling today? Please describe any symptoms you're experiencing.",
    }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setLoading(true)

    try {
      const history = messages.map(m => ({
        role: m.role,
        content: m.content
      }))

      const result = await aiSymptomChecker({
        patientQuery: userMessage,
        conversationHistory: history
      })

      setMessages(prev => [...prev, {
        role: "model",
        content: result.response,
        suggestedConditions: result.suggestedConditions,
        recommendedNextSteps: result.recommendedNextSteps,
        followUpQuestions: result.followUpQuestions
      }])
    } catch (error) {
      console.error("Chat error:", error)
      setMessages(prev => [...prev, {
        role: "model",
        content: "I'm sorry, I'm having trouble processing that right now. Please try again or seek professional medical advice if this is an emergency.",
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="h-[calc(100vh-10rem)] flex flex-col max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold font-headline flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" /> Symptom Checker
            </h1>
            <p className="text-sm text-muted-foreground">Conversational AI for triage and guidance</p>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
              <Volume2 className="h-4 w-4" />
              Voice Mode
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 pr-4 mb-4 border rounded-xl bg-muted/10 p-4">
          <div className="space-y-6">
            {messages.map((message, i) => (
              <div key={i} className={cn(
                "flex gap-3",
                message.role === "user" ? "flex-row-reverse" : "flex-row"
              )}>
                <Avatar className={cn(
                  "h-8 w-8 border",
                  message.role === "user" ? "border-primary/20" : "border-accent/20"
                )}>
                  {message.role === "user" ? (
                    <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                  ) : (
                    <Bot className="h-5 w-5 text-accent m-auto" />
                  )}
                  <AvatarFallback>{message.role === "user" ? "U" : "AI"}</AvatarFallback>
                </Avatar>
                <div className={cn(
                  "flex flex-col gap-2 max-w-[80%]",
                  message.role === "user" ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed",
                    message.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : "bg-background border rounded-tl-none"
                  )}>
                    {message.content}
                  </div>

                  {message.role === "model" && message.suggestedConditions && (
                    <div className="space-y-2 mt-2 w-full">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Potential Considerations</div>
                      <div className="flex flex-wrap gap-2">
                        {message.suggestedConditions.map((cond, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                            {cond}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {message.role === "model" && message.recommendedNextSteps && (
                    <Card className="mt-2 border-accent/20 bg-accent/5 overflow-hidden">
                      <CardContent className="p-4 flex gap-3 items-start">
                        <div className="bg-accent/10 p-2 rounded-lg text-accent shrink-0">
                          <Stethoscope className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-accent mb-1">Recommendation</p>
                          <p className="text-xs text-muted-foreground">{message.recommendedNextSteps}</p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 border border-accent/20">
                  <Bot className="h-5 w-5 text-accent m-auto" />
                </Avatar>
                <div className="bg-muted/30 px-4 py-3 rounded-2xl animate-pulse flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Analysing symptoms...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="relative">
          <Input
            placeholder="Describe how you're feeling (e.g., 'I have a sharp pain in my chest'...)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="pr-24 h-14 rounded-xl border-2 focus-visible:ring-primary shadow-lg"
          />
          <div className="absolute right-2 top-2 flex gap-1">
             <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-primary h-10 w-10"
            >
              <Mic className="h-5 w-5" />
            </Button>
            <Button 
              size="icon" 
              onClick={handleSend} 
              disabled={loading || !input.trim()}
              className="h-10 w-10 shadow-sm"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-muted-foreground text-center">
          <AlertTriangle className="h-3 w-3" />
          HealthBot AI is for informational purposes only. In case of emergency, call local emergency services immediately.
        </div>
      </div>
    </AppShell>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}