"use client";

import { useState } from "react";
import { Send, Sparkles, User, Bot, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatInterface() {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([
    {
      role: "assistant",
      content: "Salam! How can I help you explore Pashto data today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    // Mock response for now
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `I found some connections for "${userMsg}". Check the graph view!`,
        },
      ]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-md bg-white/70 dark:bg-black/70 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl overflow-hidden relative">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-black/50 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-500" />
        <span className="font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Pashto Semantic AI
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${
                m.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 
                ${
                  m.role === "user"
                    ? "bg-indigo-500 text-white"
                    : "bg-green-500 text-white"
                }`}
              >
                {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div
                className={`p-3 rounded-2xl text-sm max-w-[80%] 
                ${
                  m.role === "user"
                    ? "bg-indigo-50 text-indigo-900 dark:bg-indigo-900/30 dark:text-indigo-100 rounded-tr-none"
                    : "bg-white text-gray-800 dark:bg-zinc-800 dark:text-gray-100 border border-gray-100 dark:border-zinc-700 rounded-tl-none"
                }`}
              >
                {m.content}
              </div>
            </motion.div>
          ))}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                <Bot size={14} />
              </div>
              <div className="p-3 bg-white dark:bg-zinc-800 rounded-2xl rounded-tl-none border border-gray-100 dark:border-zinc-700 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                <span className="text-xs text-gray-400">Thinking...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-4 bg-white/50 dark:bg-black/50 border-t border-gray-100 dark:border-gray-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a Pashto term..."
            className="flex-1 bg-white dark:bg-zinc-900 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/50 shadow-sm"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
