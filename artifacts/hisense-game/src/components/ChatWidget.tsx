import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const SUGGESTIONS = [
  "How do I handle 'Samsung is better quality'?",
  "Why buy Hisense TV over Samsung or LG OLED?",
  "What makes the PureView fridge unique?",
  "Washer 5i vs LG ThinQ — give me the killer facts",
  "How to sell Gorenje to a customer who wants European brand?",
  "Best pitch for a hygiene-conscious family?",
];

interface ChatWidgetProps {
  initialPrompt?: string;
}

export default function ChatWidget({ initialPrompt }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your SalesIQ Assistant — trained on every Hisense and Gorenje product, feature, and competitor comparison. Ask me anything: objection handling, product specs, selling angles, or competitor differences.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const didAutoSend = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!initialPrompt || didAutoSend.current) return;
    didAutoSend.current = true;
    const timer = setTimeout(() => sendMessage(initialPrompt), 300);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: Message = { role: "user", content: trimmed };
      const history = [...messages, userMsg];
      setMessages(history);
      setInput("");
      setLoading(true);

      const assistantIdx = history.length;
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "", streaming: true },
      ]);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map(({ role, content }) => ({ role, content })),
          }),
        });

        if (!res.ok || !res.body) throw new Error("Request failed");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            try {
              const parsed = JSON.parse(line.slice(6));
              if (parsed.done) break;
              if (parsed.content) {
                accumulated += parsed.content;
                setMessages((prev) => {
                  const next = [...prev];
                  next[assistantIdx] = {
                    role: "assistant",
                    content: accumulated,
                    streaming: true,
                  };
                  return next;
                });
              }
            } catch {
            }
          }
        }

        setMessages((prev) => {
          const next = [...prev];
          next[assistantIdx] = {
            role: "assistant",
            content: accumulated,
            streaming: false,
          };
          return next;
        });
      } catch {
        setMessages((prev) => {
          const next = [...prev];
          next[assistantIdx] = {
            role: "assistant",
            content: "Sorry, I couldn't reach the server. Please try again.",
            streaming: false,
          };
          return next;
        });
      } finally {
        setLoading(false);
        inputRef.current?.focus();
      }
    },
    [messages, loading]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const isEmpty = messages.length === 1;

  return (
    <div
      className="flex flex-col"
      style={{ height: "calc(100% - 52px)" }}
    >
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {/* Suggestions when empty */}
        {isEmpty && (
          <div className="pt-1 pb-2">
            <p
              className="text-xs font-semibold mb-2"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              TRY ASKING
            </p>
            <div className="flex flex-col gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-left px-3 py-2 rounded-xl text-xs transition-all hover:opacity-80 active:scale-95"
                  style={{
                    backgroundColor: "rgba(0,212,184,0.07)",
                    border: "1px solid rgba(0,212,184,0.18)",
                    color: "rgba(0,212,184,0.9)",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* Avatar */}
            <div
              className="flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center mt-0.5"
              style={{
                background:
                  msg.role === "assistant"
                    ? "linear-gradient(135deg, #00D4B8, #009E8A)"
                    : "rgba(255,255,255,0.08)",
              }}
            >
              {msg.role === "assistant" ? (
                <Bot className="w-3.5 h-3.5 text-white" />
              ) : (
                <User className="w-3.5 h-3.5 text-white" />
              )}
            </div>

            {/* Bubble */}
            <div
              className="max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed"
              style={{
                backgroundColor:
                  msg.role === "assistant"
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,212,184,0.12)",
                border:
                  msg.role === "assistant"
                    ? "1px solid rgba(255,255,255,0.07)"
                    : "1px solid rgba(0,212,184,0.2)",
                color:
                  msg.role === "assistant"
                    ? "rgba(255,255,255,0.85)"
                    : "rgba(255,255,255,0.9)",
                borderTopLeftRadius: msg.role === "assistant" ? 4 : undefined,
                borderTopRightRadius: msg.role === "user" ? 4 : undefined,
              }}
            >
              <FormattedContent content={msg.content} />
              {msg.streaming && msg.content === "" && (
                <span
                  className="inline-block"
                  style={{ color: "rgba(0,212,184,0.7)" }}
                >
                  <Loader2 className="w-3 h-3 animate-spin inline" />
                </span>
              )}
              {msg.streaming && msg.content !== "" && (
                <span
                  className="inline-block w-0.5 h-3 ml-0.5 animate-pulse"
                  style={{ backgroundColor: "#00D4B8", verticalAlign: "text-bottom" }}
                />
              )}
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div
        className="px-3 py-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div
          className="flex items-end gap-2 rounded-xl px-3 py-2"
          style={{
            backgroundColor: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about products, objections, competitors..."
            rows={1}
            disabled={loading}
            className="flex-1 resize-none bg-transparent text-xs outline-none placeholder:text-white/25"
            style={{
              color: "rgba(255,255,255,0.85)",
              maxHeight: 80,
              lineHeight: "1.5",
            }}
          />
          <AnimatePresence>
            {(input.trim() || loading) && (
              <motion.button
                key="send"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.12 }}
                onClick={() => sendMessage(input)}
                disabled={loading || !input.trim()}
                className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-opacity disabled:opacity-40"
                style={{
                  background: "linear-gradient(135deg, #00D4B8, #009E8A)",
                }}
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5 text-white" />
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <p
          className="text-center mt-1.5 text-xs"
          style={{ color: "rgba(255,255,255,0.18)", fontSize: "10px" }}
        >
          Trained on Hisense & Gorenje product data · Enter to send
        </p>
      </div>
    </div>
  );
}

function FormattedContent({ content }: { content: string }) {
  if (!content) return null;

  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      elements.push(
        <p key={i} className="font-bold mt-2 mb-0.5" style={{ color: "#00D4B8", fontSize: "11px" }}>
          {line.slice(4)}
        </p>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <p key={i} className="font-bold mt-2 mb-0.5" style={{ color: "#ffffff", fontSize: "11px" }}>
          {line.slice(3)}
        </p>
      );
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <p key={i} className="font-semibold mt-1" style={{ color: "rgba(255,255,255,0.9)" }}>
          {line.slice(2, -2)}
        </p>
      );
    } else if (line.startsWith("- ") || line.startsWith("• ")) {
      elements.push(
        <div key={i} className="flex gap-1.5 mt-0.5">
          <span style={{ color: "#00D4B8", flexShrink: 0 }}>•</span>
          <span style={{ color: "rgba(255,255,255,0.8)" }}>{inlineFormat(line.slice(2))}</span>
        </div>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const num = line.match(/^(\d+)\.\s/)?.[1];
      elements.push(
        <div key={i} className="flex gap-1.5 mt-0.5">
          <span className="font-bold flex-shrink-0" style={{ color: "#00D4B8", minWidth: 14 }}>{num}.</span>
          <span style={{ color: "rgba(255,255,255,0.8)" }}>{inlineFormat(line.replace(/^\d+\.\s/, ""))}</span>
        </div>
      );
    } else if (line.startsWith("→")) {
      elements.push(
        <div key={i} className="flex gap-1.5 mt-1 pl-1">
          <span style={{ color: "#00D4B8", flexShrink: 0 }}>→</span>
          <span style={{ color: "rgba(255,255,255,0.8)" }}>{inlineFormat(line.slice(1).trim())}</span>
        </div>
      );
    } else if (line.startsWith("|")) {
      elements.push(
        <p key={i} className="font-mono" style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>
          {line}
        </p>
      );
    } else if (line.trim() === "") {
      if (elements.length > 0) elements.push(<div key={i} className="h-1" />);
    } else {
      elements.push(
        <p key={i} className="leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
          {inlineFormat(line)}
        </p>
      );
    }
    i++;
  }

  return <>{elements}</>;
}

function inlineFormat(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} style={{ color: "#ffffff" }}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="px-1 rounded" style={{ backgroundColor: "rgba(0,212,184,0.12)", color: "#00D4B8", fontSize: "10px" }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
