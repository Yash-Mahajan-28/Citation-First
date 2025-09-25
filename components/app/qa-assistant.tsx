"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageSquare,
  Send,
  Download,
  Plus,
  ExternalLink,
  Copy,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle,
  FileText,
  Sparkles,
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: Citation[];
  confidence?: "high" | "medium" | "low";
  hasEvidence?: boolean;
}

interface Citation {
  id: string;
  source: string;
  snippet: string;
  confidence: number;
  page: number;
  document: string;
}

interface Thread {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
}

const mockThreads: Thread[] = [
  {
    id: "1",
    title: "EMD Requirements Clarification",
    lastMessage: "EMD of ₹2,50,000 is required as per section 4.2",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    messageCount: 5,
  },
  {
    id: "2",
    title: "Eligibility Criteria Discussion",
    lastMessage: "Class A contractor with 5+ years experience required",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    messageCount: 3,
  },
  {
    id: "3",
    title: "Submission Deadline Query",
    lastMessage: "Deadline is January 22, 2025, 3:00 PM",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    messageCount: 2,
  },
];

const quickTemplates = [
  "Is this tender eligible for our company?",
  "Which documents require EMD?",
  "List all submission deadlines",
  "What are the technical specifications?",
  "Show me the penalty clauses",
  "What is the contract duration?",
];

const mockCitations: Citation[] = [
  {
    id: "1",
    source: "doc123|p8|char:245-280",
    snippet:
      "All bids must be submitted by January 22, 2025, 3:00 PM through the online portal.",
    confidence: 0.95,
    page: 8,
    document: "TND-2025-001",
  },
  {
    id: "2",
    source: "doc123|p12|char:120-180",
    snippet:
      "Bidders must submit EMD of ₹2,50,000 along with their technical bid.",
    confidence: 0.92,
    page: 12,
    document: "TND-2025-001",
  },
];

export function QAAssistant() {
  const [currentThread, setCurrentThread] = useState("1");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm Citation-First, your AI assistant. Ask me anything about your tender documents.",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCitations, setSelectedCitations] = useState<Citation[]>([]);
  const [expandedEvidence, setExpandedEvidence] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getSimulatedResponse(inputValue),
        timestamp: new Date(),
        citations: mockCitations,
        confidence: "high",
        hasEvidence: true,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setSelectedCitations(mockCitations);
      setIsLoading(false);
    }, 1500);
  };

  const getSimulatedResponse = (question: string) => {
    const lowerQuestion = question.toLowerCase();
    if (
      lowerQuestion.includes("deadline") ||
      lowerQuestion.includes("submit")
    ) {
      return "The submission deadline is January 22, 2025, 3:00 PM.";
    }
    if (lowerQuestion.includes("emd") || lowerQuestion.includes("earnest")) {
      return "EMD of ₹2,50,000 is required along with technical bid.";
    }
    if (
      lowerQuestion.includes("eligible") ||
      lowerQuestion.includes("qualification")
    ) {
      return "Class A contractor with 5+ years experience is required.";
    }
    return "Based on the tender documents, I found relevant information with citations below.";
  };

  const handleTemplateClick = (template: string) => {
    setInputValue(template);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (hours > 24) {
      return `${Math.floor(hours / 24)} days ago`;
    }
    if (hours > 0) {
      return `${hours} hours ago`;
    }
    return `${minutes} minutes ago`;
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Left Panel - Thread History */}
      <div className="w-80 border-r border-border bg-card">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Recent Threads</h2>
            <Button size="sm" variant="outline" className="bg-transparent">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="h-full">
          <div className="p-2">
            {mockThreads.map((thread) => (
              <button
                key={thread.id}
                onClick={() => setCurrentThread(thread.id)}
                className={`w-full p-3 rounded-lg text-left transition-colors mb-2 ${
                  currentThread === thread.id
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-muted/50 border border-transparent"
                }`}
              >
                <div className="font-medium text-foreground text-sm mb-1 truncate">
                  {thread.title}
                </div>
                <div className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {thread.lastMessage}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {formatTimestamp(thread.timestamp)}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {thread.messageCount}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Center Panel - Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MessageSquare className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                Citation-First Assistant
              </h3>
              <p className="text-xs text-muted-foreground">
                Ask questions about your tender documents
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export Thread
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Create Ticket
            </Button>
          </div>
        </div>

        {/* Quick Templates */}
        <div className="p-4 border-b border-border bg-muted/20">
          <div className="flex flex-wrap gap-2">
            {quickTemplates.map((template, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs bg-transparent hover:bg-primary/10 hover:border-primary/20"
                onClick={() => handleTemplateClick(template)}
              >
                {template}
              </Button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-2xl rounded-lg p-4 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {message.type === "assistant" && (
                      <div className="h-6 w-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sparkles className="h-3 w-3 text-primary" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-sm leading-relaxed">
                        {message.content}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs opacity-70">
                          {formatTimestamp(message.timestamp)}
                        </span>
                        {message.confidence && (
                          <Badge
                            variant={
                              message.confidence === "high"
                                ? "default"
                                : "secondary"
                            }
                            className="text-xs"
                          >
                            {message.confidence} confidence
                          </Badge>
                        )}
                      </div>

                      {/* Citations Preview */}
                      {message.citations && message.citations.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.citations.slice(0, 2).map((citation) => (
                            <Card
                              key={citation.id}
                              className="bg-muted/30 border-border/50"
                            >
                              <CardContent className="p-3">
                                <div className="flex items-start justify-between mb-2">
                                  <Badge
                                    variant="outline"
                                    className="text-xs font-mono"
                                  >
                                    {citation.source}
                                  </Badge>
                                  <div className="flex items-center gap-1">
                                    <span className="text-xs text-muted-foreground">
                                      {Math.round(citation.confidence * 100)}%
                                    </span>
                                    <CheckCircle className="h-3 w-3 text-green-500" />
                                  </div>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                  {citation.snippet}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 px-2 text-xs"
                                    onClick={() =>
                                      copyToClipboard(citation.source)
                                    }
                                  >
                                    <Copy className="h-3 w-3 mr-1" />
                                    Copy
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 px-2 text-xs"
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    Jump to Page {citation.page}
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}

                          {message.hasEvidence && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="w-full justify-center text-xs"
                              onClick={() =>
                                setExpandedEvidence(
                                  expandedEvidence === message.id
                                    ? null
                                    : message.id
                                )
                              }
                            >
                              {expandedEvidence === message.id ? (
                                <>
                                  <ChevronUp className="h-3 w-3 mr-1" />
                                  Show Less Evidence
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-3 w-3 mr-1" />
                                  Show More Evidence
                                </>
                              )}
                            </Button>
                          )}

                          {expandedEvidence === message.id && (
                            <Card className="bg-muted/30 border-border/50">
                              <CardContent className="p-3">
                                <h4 className="font-medium text-sm mb-3">
                                  Additional Evidence
                                </h4>
                                <div className="space-y-2 text-xs">
                                  <div className="flex items-start gap-2">
                                    <span className="font-medium text-primary">
                                      1.
                                    </span>
                                    <span>
                                      Section 4.2 explicitly states the EMD
                                      requirement with specific amount details.
                                    </span>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <span className="font-medium text-primary">
                                      2.
                                    </span>
                                    <span>
                                      Cross-referenced with general conditions
                                      to confirm no exemptions apply.
                                    </span>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <span className="font-medium text-primary">
                                      3.
                                    </span>
                                    <span>
                                      Payment terms section corroborates the EMD
                                      processing timeline.
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-card border border-border rounded-lg p-4 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Sparkles className="h-3 w-3 text-primary animate-pulse" />
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                      <div
                        className="h-2 w-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="h-2 w-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-3 max-w-4xl mx-auto">
            <Input
              placeholder="Ask Citation-First about your documents..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="gradient-primary text-white hover-lift"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel - Evidence & Citations */}
      <div className="w-80 border-l border-border bg-card overflow-auto">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Evidence & Citations
          </h3>
        </div>

        <ScrollArea className="h-full">
          <div className="p-4 space-y-4">
            {selectedCitations.length > 0 ? (
              <>
                <div className="text-sm text-muted-foreground mb-4">
                  Found {selectedCitations.length} relevant citations
                </div>

                {selectedCitations.map((citation) => (
                  <Card
                    key={citation.id}
                    className="bg-muted/30 border-border/50"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-xs font-mono">
                          {citation.document}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            {Math.round(citation.confidence * 100)}%
                          </span>
                          <CheckCircle className="h-3 w-3 text-green-500" />
                        </div>
                      </div>

                      <p className="text-sm text-foreground mb-3 leading-relaxed">
                        {citation.snippet}
                      </p>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Source</span>
                          <code className="bg-muted px-2 py-1 rounded text-xs">
                            {citation.source}
                          </code>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Page</span>
                          <span className="font-medium">{citation.page}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-xs flex-1"
                          onClick={() => copyToClipboard(citation.source)}
                        >
                          <Copy className="h-3 w-3 mr-1" />
                          Copy
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-xs flex-1"
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="font-medium text-foreground mb-2">
                  No Citations Yet
                </h4>
                <p className="text-sm text-muted-foreground">
                  Ask a question to see relevant citations and evidence from
                  your documents.
                </p>
              </div>
            )}

            {/* Insufficient Evidence Example */}
            <Card className="bg-yellow-500/10 border-yellow-500/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-700 text-sm mb-1">
                      Insufficient Evidence
                    </h4>
                    <p className="text-xs text-yellow-600 mb-3">
                      Some questions may not have clear answers in the available
                      documents.
                    </p>
                    <div className="text-xs text-yellow-600">
                      <strong>Candidate passages shown:</strong> Related
                      sections that might contain relevant information.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
