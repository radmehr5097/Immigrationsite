import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, ArrowUpRight, Upload, Paperclip, AlertCircle, FileCheck, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success">("idle");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting
  useEffect(() => {
    setMessages([
      {
        id: "greet-1",
        role: "model",
        text: "سلام و عرض ادب! من مشاور هوشمند حقوقی و مهاجرتی «افق ویزا» هستم. 💼🇪🇺\n\nمن می‌توانم به شما در ارزیابی اولیه شرایط، راهنمایی برای اخذ بلوکارت آلمان، روش‌های تمکن مالی، بورسیه‌های تحصیلی و استارت‌آپ ویزا کمک کنم. \n\nبرای شروع، مایلید درباره کدام کشور یا چه نوع ویزایی صحبت کنیم؟ یا می‌توانید دکمه‌های راهنمای زیر را کلیک کنید.",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsgId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Gather history (exclude first greeting if desired, or send all)
      const formattedHistory = messages
        .filter((m) => m.id !== "greet-1")
        .map((m) => ({
          role: m.role,
          text: m.text
        }));

      // Call our secure Express server API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: formattedHistory
        })
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await response.json();
      
      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.text || "متأسفانه پاسخی دریافت نشد. لطفا مجددا تلاش کنید.",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat API error:", error);
      // Fallback response for offline/error states
      const fallbackMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: "model",
        text: "پوزش می‌طلبم، در اتصال به سرور هوش مصنوعی مشکلی پیش آمده است. \n\nاما به طور خلاصه، برای بررسی پرونده شما، کارشناسان ارشد مهاجرتی ما آماده مشاوره تلفنی هستند. لطفاً فرم ارزیابی رایگان پایین سایت را تکمیل کنید یا مستقیماً با شماره **09138665345** تماس حاصل فرمایید. همچنین می‌توانید در تلگرام با آیدی **@assreai** در ارتباط باشید.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (text: string) => {
    handleSendMessage(text);
  };

  // Drag and drop file upload portal simulation
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload(e.dataTransfer.files[0].name);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0].name);
    }
  };

  const simulateUpload = (filename: string) => {
    setUploadStatus("uploading");
    setUploadedFile(filename);
    setTimeout(() => {
      setUploadStatus("success");
      // Add mock system message to chat
      const systemMessage: ChatMessage = {
        id: `sys-${Date.now()}`,
        role: "system",
        text: `فایل «${filename}» با موفقیت در درگاه اسناد بارگذاری شد. جهت تحلیل رزومه توسط هوش مصنوعی، لطفاً پیام ارسال کنید.`,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, systemMessage]);
      
      // AI automatically responds to the file
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          const fileAnalysisMsg: ChatMessage = {
            id: `model-file-${Date.now()}`,
            role: "model",
            text: `من فایل رزومه شما را دریافت کردم. متشکرم! \n\nمن در حال استخراج و تحلیل سوابق تحصیلی و شغلی شما هستم. به نظر می‌رسد رزومه شما پتانسیل فوق‌العاده‌ای برای مهاجرت تخصصی کاری به کشورهای آلمان 🇩🇪 و هلند 🇳🇱 دارد. \n\nآیا مدرک زبان آلمانی یا انگلیسی معتبر دارید تا بتوانیم امتیاز نهایی شما را دقیق‌تر برآورد کنیم؟`,
            timestamp: new Date()
          };
          setMessages((prev) => [...prev, fileAnalysisMsg]);
          setIsTyping(false);
        }, 1500);
      }, 800);

    }, 1500);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-20 sm:bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-gradient-to-r from-[#0A1628] to-[#1E3A5F] hover:from-[#1E3A5F] hover:to-[#0A1628] text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-[#C9A227]/40 relative group"
          title="دستیار هوشمند"
        >
          {/* Animated ping dot */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C9A227]"></span>
          </span>

          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
          </motion.div>
          <span className="hidden sm:inline-block text-xs font-bold font-sans px-1">مشاور هوشمند</span>
        </button>
      </div>

      {/* Expandable Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed bottom-28 sm:bottom-20 right-4 sm:right-6 w-[calc(100vw-32px)] sm:w-[400px] h-[500px] bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-40 flex flex-col text-right"
          >
            {/* Chat Header */}
            <div className="bg-[#0A1628] text-white p-3.5 border-b border-[#C9A227]/30 flex items-center justify-between">
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
                title="بستن"
              >
                <X size={16} />
              </button>
              
              <div className="flex items-center gap-2.5">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold font-sans">وکیل پایه یک هوش مصنوعی</h4>
                  <span className="text-[10px] text-[#C9A227] block">بر خط | پاسخگویی آنی به سوالات</span>
                </div>
                <div className="bg-[#1E3A5F] p-1.5 rounded-full border border-[#C9A227]/30 text-[#C9A227]">
                  <Bot size={18} />
                </div>
              </div>
            </div>

            {/* Chat Screen Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 flex flex-col">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-start" : msg.role === "system" ? "justify-center" : "justify-end"}`}
                >
                  {msg.role === "system" ? (
                    <div className="bg-[#059669]/10 text-[#059669] text-[10px] px-3 py-1 rounded-md border border-[#059669]/25 flex items-center gap-1">
                      <FileCheck size={12} />
                      <span>{msg.text}</span>
                    </div>
                  ) : (
                    <div className="flex gap-2 max-w-[85%] items-start">
                      
                      {/* Avatar for model/user */}
                      {msg.role === "user" && (
                        <div className="bg-gray-200 text-gray-700 p-1.5 rounded-full text-xs">
                          <User size={12} />
                        </div>
                      )}

                      <div
                        className={`p-3 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                          msg.role === "user"
                            ? "bg-gradient-to-br from-[#1E3A5F] to-[#0A1628] text-white rounded-tr-none"
                            : "bg-white text-[#1A1A2E] border border-gray-200 rounded-tl-none shadow-sm"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {msg.role === "model" && (
                        <div className="bg-[#0A1628]/10 text-[#0A1628] p-1.5 rounded-full text-xs">
                          <Bot size={12} />
                        </div>
                      )}

                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-end items-center gap-2 max-w-[80%] self-end">
                  <div className="bg-white p-3 rounded-xl rounded-tl-none border border-gray-200 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-bounce delay-200"></span>
                  </div>
                  <div className="bg-[#0A1628]/10 text-[#0A1628] p-1.5 rounded-full text-xs">
                    <Bot size={12} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Drag and Drop File Portal Overlay if Active */}
            {dragActive && (
              <div
                className="absolute inset-x-0 bottom-24 top-14 bg-[#0A1628]/95 text-white flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#C9A227] z-50 text-center transition-all duration-300"
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
              >
                <Upload size={32} className="text-[#C9A227] mb-2 animate-bounce" />
                <p className="text-xs font-bold text-white mb-1">فایل رزومه یا مدارک خود را رها کنید</p>
                <p className="text-[10px] text-gray-400">فقط فرمت‌های PDF، DOCX و تصاویر مجاز است</p>
              </div>
            )}

            {/* Quick replies */}
            {messages.length === 1 && (
              <div className="px-3 py-2 bg-gray-50 flex flex-wrap gap-1.5 justify-end border-t border-gray-100">
                <button
                  onClick={() => handleQuickReply("شرایط دریافت بلوکارت کاری آلمان چیست؟")}
                  className="bg-white border border-gray-200 hover:border-[#C9A227] hover:text-[#0A1628] text-[10px] px-2 py-1 rounded transition-all flex items-center gap-0.5"
                >
                  <span>بلوکارت آلمان 🇩🇪</span>
                  <ArrowUpRight size={10} />
                </button>
                <button
                  onClick={() => handleQuickReply("نحوه کسب امتیاز کارت قرمز-سفید-قرمز اتریش چگونه است؟")}
                  className="bg-white border border-gray-200 hover:border-[#C9A227] hover:text-[#0A1628] text-[10px] px-2 py-1 rounded transition-all flex items-center gap-0.5"
                >
                  <span>امتیاز اتریش 🇦🇹</span>
                  <ArrowUpRight size={10} />
                </button>
                <button
                  onClick={() => handleQuickReply("شرایط دریافت اقامت تمکن مالی پرتغال (D7) چیست؟")}
                  className="bg-white border border-gray-200 hover:border-[#C9A227] hover:text-[#0A1628] text-[10px] px-2 py-1 rounded transition-all flex items-center gap-0.5"
                >
                  <span>تمکن پرتغال 🇵🇹</span>
                  <ArrowUpRight size={10} />
                </button>
              </div>
            )}

            {/* Chat Controller / Form Input */}
            <div
              className="p-3 border-t border-gray-200 bg-white"
              onDragEnter={handleDrag}
            >
              {/* Optional showing uploaded file */}
              {uploadStatus === "uploading" && (
                <div className="mb-2 text-right text-[10px] text-[#C9A227] bg-[#C9A227]/5 p-1.5 rounded flex items-center justify-between">
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-[#C9A227] border-t-transparent rounded-full"></span>
                  <span>در حال بارگذاری سند «{uploadedFile}»...</span>
                </div>
              )}
              {uploadStatus === "success" && (
                <div className="mb-2 text-right text-[10px] text-[#059669] bg-[#059669]/5 p-1.5 rounded flex items-center justify-between">
                  <CheckCircle2 size={12} />
                  <span>فایل «{uploadedFile}» با موفقیت پیوست شد.</span>
                </div>
              )}

              <div className="flex gap-2">
                {/* File Attachment Button Trigger */}
                <label
                  className="bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-[#0A1628] p-2.5 rounded-lg transition-all duration-300 cursor-pointer flex items-center justify-center shrink-0"
                  title="بارگذاری رزومه جهت تحلیل"
                >
                  <Paperclip size={16} />
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleFileInput}
                  />
                </label>

                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                    placeholder="سوال خود را بنویسید (مثلا: آیلتس ۶.۵ برای سوئد...)"
                    className="w-full bg-[#F5F5F0] border border-gray-200 rounded-lg py-2.5 px-3 pl-10 text-xs text-right focus:border-[#C9A227] focus:outline-none"
                  />
                  
                  {/* Send Button */}
                  <button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim()}
                    className="absolute left-2 top-1/2 -translate-y-1/2 text-[#1E3A5F] hover:text-[#C9A227] disabled:text-gray-300 p-1 transition-all"
                  >
                    <Send size={14} className="transform rotate-180" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-1 text-[9px] text-gray-400 mt-2">
                <span>پشتیبانی شده توسط مدل‌های هوش مصنوعی پیشرفته Gemini 3.5</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
