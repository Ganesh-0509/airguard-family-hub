/**
 * Chat Modal Component - Real-time conversational AI assistant
 * @module components/chat/ChatModal
 */

"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { QuickQuestions } from "./QuickQuestions";
import { ChatMessageList, type ChatMessageItem } from "./ChatMessageList";
import type { FamilyProfile, AqiReading } from "@/domain/types";

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  familyProfile: FamilyProfile;
  currentReading: AqiReading;
}

const QUICK_QUESTIONS = [
  "Is it safe for kids to play outdoors right now?",
  "What mask is best for severe smog (N95 vs cloth)?",
  "How can I reduce indoor PM2.5 without an expensive purifier?",
  "When will AQI be at its lowest today?",
];

export function ChatModal({
  isOpen,
  onClose,
  familyProfile,
  currentReading,
}: ChatModalProps) {
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello! I'm your AirGuard AI assistant. Current AQI in ${currentReading.cityName || "your city"} is ${currentReading.usAqi} (${currentReading.category}). How can I help protect ${familyProfile.householdName} today?`,
      time: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query || loading) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessageItem = {
      id: `u-${messages.length + 1}`,
      role: "user",
      content: query,
      time: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const assistantMsgId = `a-${messages.length + 2}`;
    const initialAssistantMsg: ChatMessageItem = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      time: timeStr,
    };

    setMessages((prev) => [...prev, initialAssistantMsg]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          familyId: familyProfile.id || "00000000-0000-4000-8000-000000000000",
          conversationHistory: messages.slice(-4).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";

      if (reader) {
        let done = false;
        while (!done) {
          const { value, done: streamDone } = await reader.read();
          done = streamDone;
          if (value) {
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split("\n");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6).trim();
                if (data === "[DONE]") {
                  done = true;
                  break;
                }
                try {
                  const parsed = JSON.parse(data);
                  if (parsed.content) {
                    textBuffer = textBuffer + parsed.content;
                    const updateContent = textBuffer;
                    setMessages((prev) =>
                      prev.map((m) =>
                        m.id === assistantMsgId
                          ? { ...m, content: updateContent }
                          : m
                      )
                    );
                  }
                } catch {
                  if (data) {
                    textBuffer = textBuffer + data;
                    const updateContent = textBuffer;
                    setMessages((prev) =>
                      prev.map((m) =>
                        m.id === assistantMsgId
                          ? { ...m, content: updateContent }
                          : m
                      )
                    );
                  }
                }
              }
            }
          }
        }
      }

      if (!textBuffer) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content:
                    "With current AQI levels, it is recommended to keep sensitive family members indoors and run air filtration if available.",
                }
              : m
          )
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content:
                  "I apologize, I had trouble connecting to the advisory server. Please check your network or try asking again in a moment.",
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-hidden">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-lg">
              💬
            </div>
            <div>
              <h2 className="text-base font-bold">AirGuard AI Assistant</h2>
              <p className="text-xs text-slate-300">
                Live consultation • {currentReading.cityName || "Current City"} (AQI {currentReading.usAqi})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl font-light w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-800 transition-colors"
            aria-label="Close chat"
          >
            ×
          </button>
        </div>

        {/* Messages Body */}
        <ChatMessageList messages={messages} messagesEndRef={messagesEndRef} />

        {/* Quick Suggestion Chips */}
        <QuickQuestions
          questions={QUICK_QUESTIONS}
          onSelect={(q) => sendMessage(q)}
          disabled={loading}
        />

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="p-4 border-t bg-white flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about smog protection, masks, air purifiers, or safe hours..."
            disabled={loading}
            className="flex-1"
          />
          <Button type="submit" disabled={loading || !input.trim()}>
            {loading ? "Thinking..." : "Send"}
          </Button>
        </form>
      </div>
    </div>
  );
}
