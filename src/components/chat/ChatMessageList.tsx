/**
 * Chat Message List Component
 * @module components/chat/ChatMessageList
 */

import { RefObject } from "react";

export interface ChatMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

interface ChatMessageListProps {
  messages: ChatMessageItem[];
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

export function ChatMessageList({ messages, messagesEndRef }: ChatMessageListProps) {
  return (
    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
              m.role === "user"
                ? "bg-blue-600 text-white rounded-tr-none"
                : "bg-white text-slate-800 border border-slate-200 rounded-tl-none leading-relaxed"
            }`}
          >
            {m.content ? (
              <p className="whitespace-pre-wrap">{m.content}</p>
            ) : (
              <div className="flex items-center gap-1.5 py-1 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75"></span>
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-150"></span>
              </div>
            )}
            <div
              className={`text-[10px] mt-1 ${
                m.role === "user" ? "text-blue-200 text-right" : "text-slate-400"
              }`}
            >
              {m.time}
            </div>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}
