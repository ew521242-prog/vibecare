/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getChatResponse, detectCrisis } from "./services/geminiService";
import Header from "./components/Header";
import ChatBubble from "./components/ChatBubble";
import CrisisModal from "./components/CrisisModal";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Halo, selamat datang di VibeCare. Aku di sini untuk mendengarkan apapun yang ingin Kamu sampaikan. Bagaimana perasaanmu hari ini? ✨"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll ke bawah setiap ada pesan baru
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Fungsi pengirim tunggal yang efisien (Bisa menerima input langsung atau dari state)
  const handleSendMessage = async (textToSend?: string) => {
    const targetText = textToSend || input.trim();
    if (!targetText.trim() || isLoading) return;

    // Bersihkan input field segera jika mengirim dari text box
    if (!textToSend) setInput("");
    
    // Deteksi krisis secara real-time
    if (detectCrisis(targetText)) {
      setIsCrisisModalOpen(true);
    }

    const newMessages: Message[] = [...messages, { role: "user", content: targetText }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = newMessages.map(m => ({ 
        role: m.role, 
        parts: m.content 
      }));
      
      const response = await getChatResponse(history);
      
      if (detectCrisis(response)) {
        setIsCrisisModalOpen(true);
      }

      setMessages([...newMessages, { role: "model", content: response }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const actions = [
    { label: "✨ Afirmasi", text: "Boleh minta kata-kata penguat untuk hari ini?" },
    { label: "📔 Mood Journal", text: "Aku mau buat Mood Journal untuk hari ini." },
    { label: "🌊 Bantuan Cepat", text: "Aku merasa panik, tolong bantu aku tenang." },
    { label: "🧘 Hiburan Sehat", text: "Aku butuh rekomendasi kegiatan positif atau hiburan sehat." },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-sage-50 text-sage-900 selection:bg-sage-200">
      <Header />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col overflow-hidden px-4 pb-36 md:px-0">
        <div 
          ref={scrollRef}
          className="chat-container flex flex-1 flex-col gap-6 overflow-y-auto px-2 py-6"
        >
          {messages.map((msg, index) => (
            <div key={index}>
              <ChatBubble role={msg.role} content={msg.content} />
            </div>
          ))}
          
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 px-4 py-2 text-sage-400"
              >
                <div className="flex gap-1">
                  {[0, 0.2, 0.4].map((delay, idx) => (
                    <motion.div
                      key={idx}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay }}
                      className="h-1.5 w-1.5 rounded-full bg-sage-300"
                    />
                  ))}
                </div>
                <span className="text-[12px] font-medium italic">Sedang menulis...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-sage-50 via-sage-50/95 to-transparent pb-6 pt-10">
        <div className="mx-auto max-w-2xl px-4 md:px-0">
          {/* Quick Actions */}
          {!isLoading && (
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              {actions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(action.text)}
                  className="rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-sage-600 shadow-sm ring-1 ring-sage-100 transition-all hover:bg-sage-100 hover:text-sage-700 active:scale-95"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          <div className="relative flex items-center gap-2 overflow-hidden rounded-3xl bg-white p-2 shadow-xl ring-1 ring-sage-100 focus-within:ring-sage-300">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ceritakan perasaanmu..."
              className="flex-1 resize-none bg-transparent px-4 py-3 text-[15px] outline-none placeholder:text-sage-300"
              style={{ maxHeight: '120px' }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || isLoading}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                input.trim() && !isLoading
                  ? "bg-sage-500 text-white shadow-lg shadow-sage-200 hover:bg-sage-600"
                  : "bg-sage-100 text-sage-300 cursor-not-allowed"
              }`}
            >
              <Send size={20} />
            </button>
          </div>
          
          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-sage-400">
            <Sparkles size={12} className="text-sage-300" />
            <span>Curhat aman & anonim bersama VibeCare</span>
          </div>
        </div>
      </div>

      <CrisisModal 
        isOpen={isCrisisModalOpen} 
        onClose={() => setIsCrisisModalOpen(false)} 
      />
    </div>
  );
}