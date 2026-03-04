"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Message {
  id: string;
  sender: "player" | "npc";
  text: string;
}

export default function AINPCPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "npc",
      text: "Greetings, traveler. I sense you've come from the Outer Rim. My memory cores tell me you defeated the Spanner Bot last cycle. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: "player",
      text: input,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responses = [
        "Interesting. I will store that in my vector embeddings for future reference.",
        "The AlloyDB core processes your request. It seems feasible.",
        "My latency is sub-millisecond, but even I need a moment to ponder that.",
        "I recall a player asking something similar in Sector 4. The outcome was... explosive.",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "npc",
          text: randomResponse,
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans flex flex-col items-center">
      <div className="w-full max-w-3xl flex-1 flex flex-col">
        <header className="mb-8 flex justify-between items-end border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 inline-block">&larr; Back to Home</Link>
            <h1 className="text-4xl font-extrabold tracking-tight">AI-Native NPC</h1>
            <p className="text-slate-400 mt-2">Powered by AlloyDB pgvector and Google AI</p>
          </div>
          <div className="text-right flex items-center gap-3">
             <div className="text-sm bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20">
               Context Window: Active
             </div>
          </div>
        </header>

        {/* Chat Window */}
        <div className="flex-1 bg-slate-900 border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">

          {/* NPC Header */}
          <div className="bg-slate-800/80 p-4 border-b border-white/10 flex items-center gap-4 backdrop-blur-sm">
             <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
               🤖
             </div>
             <div>
               <h2 className="font-bold text-lg">Zeta-9</h2>
               <p className="text-xs text-green-400 flex items-center gap-1">
                 <span className="h-2 w-2 bg-green-400 rounded-full inline-block"></span> Online
               </p>
             </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[80%] flex ${msg.sender === "player" ? "self-end" : "self-start"}`}
              >
                <div
                  className={`p-4 rounded-2xl ${
                    msg.sender === "player"
                      ? "bg-cyan-600 text-white rounded-tr-sm"
                      : "bg-slate-800 border border-white/10 text-slate-200 rounded-tl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="self-start max-w-[80%]">
                 <div className="p-4 rounded-2xl bg-slate-800 border border-white/10 text-slate-400 rounded-tl-sm flex gap-1 items-center h-12">
                   <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                   <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                   <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                 </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-white/10">
            <div className="flex gap-2 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Zeta-9 a question..."
                className="flex-1 bg-slate-800 border border-white/10 rounded-full px-6 py-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder-slate-500"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-4 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
