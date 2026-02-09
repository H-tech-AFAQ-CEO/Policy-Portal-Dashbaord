"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { AIAssistant as AIAssistantComponent } from "@/components/ai-assistant"
import { Sparkles, Send, Bot, User, Lightbulb } from "lucide-react"

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI Policy Assistant. I can help you with policy analysis, risk assessment, market insights, and compliance guidance. What would you like to know?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response (in a real app, this would call an AI API)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(input),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1000)
  }

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    if (input.includes('risk') || input.includes('compliance')) {
      return 'Based on current policy analysis, I recommend reviewing your data protection measures. High-risk policies in your portfolio include those related to healthcare data privacy. Would you like me to provide specific recommendations?'
    }

    if (input.includes('market') || input.includes('trend')) {
      return 'Current market trends show increasing focus on AI regulation and data privacy. European markets are leading with GDPR compliance, while US markets are focusing on healthcare data protection. I can provide detailed trend analysis if needed.'
    }

    if (input.includes('opportunity') || input.includes('advantage')) {
      return 'Market opportunities include early adoption of AI governance frameworks and proactive compliance measures. Companies that invest in robust policy management systems typically see 30-40% reduction in compliance costs.'
    }

    if (input.includes('policy') || input.includes('create') || input.includes('new')) {
      return 'To create a new policy, I recommend starting with a comprehensive risk assessment. Consider the regulatory environment, stakeholder impacts, and implementation timeline. Would you like me to guide you through the policy creation process?'
    }

    return 'I understand you\'re asking about policy intelligence. Could you provide more specific details about what you need help with? I can assist with risk analysis, market trends, compliance guidance, or policy creation.'
  }

  const suggestedQuestions = [
    'What are the current high-risk policies in my portfolio?',
    'Show me market trends for AI regulation',
    'How can I improve compliance efficiency?',
    'What opportunities exist in healthcare policy?',
    'Guide me through creating a new data privacy policy'
  ]

  return (
    <DashboardLayout>
      <DashboardHeader
        title="AI Assistant"
        description="Intelligent policy analysis and guidance powered by AI"
      />

      <main className="flex-1 overflow-hidden">
        <div className="h-full flex gap-6 p-6">
          {/* Chat Interface */}
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                Policy Intelligence Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Bot className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      <div
                        className={`max-w-[70%] rounded-lg px-4 py-3 ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      {message.role === 'user' && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                          <User className="h-4 w-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div className="bg-muted rounded-lg px-4 py-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me about policies, risks, trends, or compliance..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!input.trim() || isLoading}
                    size="icon"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <Card className="w-80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-chart-3" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Suggested Questions</h4>
                <div className="space-y-2">
                  {suggestedQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-left h-auto py-2 px-3"
                      onClick={() => setInput(question)}
                    >
                      <Sparkles className="h-3 w-3 mr-2 shrink-0" />
                      <span className="text-xs leading-relaxed">{question}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Capabilities</h4>
                <div className="space-y-2">
                  <Badge variant="secondary" className="text-xs">
                    Risk Assessment
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Policy Analysis
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Compliance Guidance
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Market Intelligence
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Strategic Planning
                  </Badge>
                </div>
              </div>

              <div className="pt-4 border-t">
                <AIAssistantComponent />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </DashboardLayout>
  )
}