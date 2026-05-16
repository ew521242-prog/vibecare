import { motion } from "motion/react";

interface ChatBubbleProps {
  role: "user" | "model";
  content: string;
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-3xl px-5 py-3 shadow-sm ${
          isUser
            ? "bg-sage-500 text-white rounded-tr-none"
            : "bg-white text-sage-900 rounded-tl-none ring-1 ring-sage-100"
        }`}
      >
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed tracking-tight">
          {content}
        </p>
      </div>
    </motion.div>
  );
}
