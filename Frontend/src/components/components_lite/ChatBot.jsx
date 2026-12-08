import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  Bot,
  Briefcase,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { CHAT_API_ENDPOINT } from "@/utils/data";

const QUICK_PROMPTS = [
  "Show latest jobs",
  "Remote jobs available?",
  "Best jobs for my skills",
];

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! Ask me about live jobs, locations, salaries, or skills.",
      jobs: [],
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  const sendMessage = async (textToSend) => {
    const text = textToSend?.trim();
    if (!text || loading) return;

    const history = messages;
    setMessages((prev) => [...prev, { role: "user", text, jobs: [] }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        CHAT_API_ENDPOINT,
        { message: text, history },
        { withCredentials: true }
      );

      if (res.data?.success) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: res.data.reply,
            jobs: res.data.recommendedJobs || [],
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: error?.response?.data?.message || "Something went wrong.",
          jobs: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Window UI */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[350px] sm:w-[390px] h-[520px] rounded-2xl border border-gray-200 bg-white shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#6B3AC2] to-[#7c3aed] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-white/15">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-tight">
                  Career AI Assistant
                </h3>
                <p className="text-[11px] text-purple-100">
                  Live jobs • Personalized recommendations
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              type="button"
              className="p-1 rounded-lg hover:bg-white/15 transition cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-[#6B3AC2] text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Clickable Job Cards (agar bot ne jobs recommend ki hon) */}
                {msg.role === "bot" && msg.jobs?.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-2">
                    {msg.jobs.map((job) => (
                      <a
                        key={job._id}
                        href={`/Details/${job._id}`}
                        className="block rounded-xl border border-purple-200 bg-white p-2.5 hover:border-[#6B3AC2] hover:shadow-md transition"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-xs text-gray-900 line-clamp-1">
                              {job.title}
                            </p>
                            <p className="text-[11px] text-[#6B3AC2] font-medium">
                              {job.company?.name || "Company"}
                            </p>
                          </div>
                          {job.salary !== undefined && (
                            <span className="shrink-0 rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-semibold text-[#6B3AC2]">
                              {job.salary} LPA
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {job.location || "India"}
                          </span>
                          {job.jobType && (
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3 h-3" />
                              {job.jobType}
                            </span>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Quick Prompt Chips (jab sirf welcome message ho) */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-white px-3 py-1 text-xs text-[#6B3AC2] hover:bg-purple-50 transition cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6B3AC2]" />
                Thinking...
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-gray-200 bg-white flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={handleInput}
              placeholder="Ask about jobs or skills..."
              className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6B3AC2]"
            />
            <button
              disabled={!input.trim() || loading}
              type="submit"
              className="bg-[#6B3AC2] disabled:opacity-50 hover:bg-[#5a2fa8] text-white p-2.5 rounded-xl transition cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        type="button"
        className="fixed bottom-6 right-5 z-50 h-14 w-14 rounded-full bg-[#6B3AC2] hover:bg-[#5a2fa8] text-white shadow-xl flex items-center justify-center transition cursor-pointer"
        aria-label="Toggle AI Assistant"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  );
};

export default ChatBot;
