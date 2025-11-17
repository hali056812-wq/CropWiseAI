import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Send, Sparkles, Leaf, Droplet, Sun, Bug } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import emptyStateImage from "@assets/generated_images/Empty_state_chatbot_fb0bad38.png";
import type { ChatMessage } from "@shared/schema";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};

const suggestedPrompts = [
  { text: "When should I plant tomatoes?", icon: Leaf },
  { text: "How often should I water lettuce?", icon: Droplet },
  { text: "Best vegetables for full sun?", icon: Sun },
  { text: "How to prevent aphids naturally?", icon: Bug },
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      return await apiRequest("POST", "/api/chat/messages", {
        role: "user",
        content,
        planId: null,
      });
    },
    onSuccess: (data: { userMessage: ChatMessage; aiMessage: ChatMessage }) => {
      setMessages((prev) => [
        ...prev,
        {
          id: data.userMessage.id,
          role: data.userMessage.role,
          content: data.userMessage.content,
          timestamp: new Date(data.userMessage.timestamp!),
        },
        {
          id: data.aiMessage.id,
          role: data.aiMessage.role,
          content: data.aiMessage.content,
          timestamp: new Date(data.aiMessage.timestamp!),
        },
      ]);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || sendMessageMutation.isPending) return;

    setInput("");
    sendMessageMutation.mutate(textToSend);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          AI Garden Assistant
        </h1>
        <p className="text-muted-foreground text-lg">
          Get instant answers to your gardening questions
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="flex flex-col h-[700px]">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Chat with AI
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <img src={emptyStateImage} alt="Start chatting" className="w-64 h-64 opacity-50 mb-6" />
                    <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
                    <p className="text-sm text-muted-foreground mb-6 max-w-md">
                      Ask me anything about gardening, plant care, or growing tips. 
                      I'm here to help you succeed!
                    </p>
                  </div>
                ) : (
                  <>
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        data-testid={`message-${message.role}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-4 ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          {message.role === "assistant" && (
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                                <Sparkles className="w-3 h-3 text-primary" />
                              </div>
                              <span className="text-xs font-medium">AI Assistant</span>
                            </div>
                          )}
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        </div>
                      </div>
                    ))}
                    {sendMessageMutation.isPending && (
                      <div className="flex justify-start">
                        <div className="bg-muted rounded-lg p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                              <Sparkles className="w-3 h-3 text-primary" />
                            </div>
                            <div className="flex gap-1">
                              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" />
                              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-75" />
                              <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-150" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              <div className="border-t p-4 space-y-3">
                {messages.length === 0 && (
                  <div className="flex flex-wrap gap-2 mb-2">
                    {suggestedPrompts.map((prompt, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer hover-elevate"
                        onClick={() => handleSend(prompt.text)}
                        data-testid={`badge-prompt-${index}`}
                      >
                        <prompt.icon className="w-3 h-3 mr-1" />
                        {prompt.text}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about planting, watering, pest control, or anything else..."
                    className="resize-none min-h-[60px]"
                    data-testid="textarea-message"
                  />
                  <Button
                    size="icon"
                    onClick={() => handleSend()}
                    disabled={!input.trim() || sendMessageMutation.isPending}
                    className="h-[60px] w-[60px]"
                    data-testid="button-send"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSend("How do I diagnose plant diseases?")}
                data-testid="button-diagnose"
              >
                <Bug className="w-4 h-4 mr-2" />
                Diagnose Issue
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSend("What are the best growing tips for beginners?")}
                data-testid="button-growing-tips"
              >
                <Leaf className="w-4 h-4 mr-2" />
                Growing Tips
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleSend("When is the best time to harvest?")}
                data-testid="button-harvest-timing"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Harvest Timing
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chat Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Be specific about your location and climate for better advice
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Describe symptoms in detail for accurate problem diagnosis
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Ask follow-up questions to dive deeper into topics
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
