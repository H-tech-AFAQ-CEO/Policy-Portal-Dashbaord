"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Send, MessageSquare, Loader2 } from "lucide-react"
import { policies, countryMetrics } from "@/lib/data"

interface Message {
  role: "user" | "assistant"
  content: string
}

const suggestedQuestions = [
  "Which markets have the highest regulatory burden?",
  "What are the main risks for MedTech companies in China?",
  "Compare policy environments between US and EU",
  "Which policies were updated most recently?",
]

function generateResponse(question: string): string {
  const q = question.toLowerCase()

  if (q.includes("regulatory burden") || q.includes("burden")) {
    const sorted = [...countryMetrics].sort((a, b) => b.regulatoryBurden - a.regulatoryBurden)
    return `Based on our analysis, the markets with the highest regulatory burden are:\n\n1. **${sorted[0].country}** (${sorted[0].regulatoryBurden}%)\n2. **${sorted[1].country}** (${sorted[1].regulatoryBurden}%)\n3. **${sorted[2].country}** (${sorted[2].regulatoryBurden}%)\n\nThese markets typically require more extensive documentation, longer approval timelines, and stricter compliance requirements.`
  }

  if (q.includes("china") && (q.includes("medtech") || q.includes("risk"))) {
    const chinaPolicies = policies.filter((p) => p.country === "China" && (p.riskLevel === "high" || p.riskLevel === "critical"))
    return `For MedTech companies operating in China, key risks include:\n\n1. **Localization Requirements** - Mandatory local manufacturing for Class II/III medical devices\n2. **Data Transfer Restrictions** - Health data must be stored and processed locally\n3. **Technology Transfer** - IP protection concerns with required local partnerships\n\nWe're currently tracking ${chinaPolicies.length} high-risk policies affecting this sector.`
  }

  if ((q.includes("us") || q.includes("united states")) && q.includes("eu")) {
    const us = countryMetrics.find((m) => m.countryCode === "US")
    const eu = countryMetrics.find((m) => m.countryCode === "EU")
    return `**US vs EU Policy Comparison:**\n\n| Metric | US | EU |\n|--------|----|----|  \n| Market Openness | ${us?.opennessScore}% | ${eu?.opennessScore}% |\n| Regulatory Burden | ${us?.regulatoryBurden}% | ${eu?.regulatoryBurden}% |\n| Policy Stability | ${us?.policyStability}% | ${eu?.policyStability}% |\n\n**Key Differences:**\n- US offers more flexibility with digital health approvals (FDA guidance)\n- EU MDR has stricter clinical evidence requirements\n- Both markets are moving toward enhanced cybersecurity standards`
  }

  if (q.includes("recent") || q.includes("updated")) {
    const sorted = [...policies].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    const recent = sorted.slice(0, 3)
    return `The most recently updated policies are:\n\n${recent.map((p, i) => `${i + 1}. **${p.title}** (${p.country})\n   Updated: ${new Date(p.lastUpdated).toLocaleDateString()}\n   Risk: ${p.riskLevel}`).join("\n\n")}`
  }

  // Default response
  return `I can help you analyze our policy database. Here's a quick overview:\n\n- **${policies.length}** policies tracked across **${countryMetrics.length}** markets\n- **${policies.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical").length}** high-risk policies requiring attention\n- Most active sectors: Pharma, MedTech, Digital Health\n\nTry asking about specific markets, risk levels, or policy comparisons.`
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (question: string) => {
    if (!question.trim()) return

    const userMessage: Message = { role: "user", content: question }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const response = generateResponse(question)
    const assistantMessage: Message = { role: "assistant", content: response }
    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Chat Area */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Policy Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Messages */}
          <div className="min-h-[400px] max-h-[500px] overflow-y-auto space-y-4 rounded-lg border border-border bg-secondary/30 p-4">
            {messages.length === 0 ? (
              <div className="flex h-full min-h-[350px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                  <MessageSquare className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-medium text-foreground">Ask me anything about policies</h3>
                <p className="mt-1 text-sm text-muted-foreground max-w-md">
                  I can help you compare markets, identify risks, and find relevant policies.
                </p>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border text-foreground"
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {message.content}
                    </div>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  <span className="text-sm text-muted-foreground">Analyzing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSubmit(input)
            }}
            className="flex gap-2"
          >
            <Input
              placeholder="Ask about policies, markets, or risks..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Suggested Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Suggested Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              onClick={() => handleSubmit(question)}
              disabled={isLoading}
              className="w-full text-left rounded-lg border border-border p-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
            >
              {question}
            </button>
          ))}

          <div className="pt-4 border-t border-border mt-4">
            <p className="text-xs text-muted-foreground">
              The AI assistant provides analysis based on the policy database. For complex queries, consider consulting with a policy expert.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
