import { useState, useEffect } from "react";
import { Phone, MessageCircle, X } from "lucide-react";

export default function DemoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const isClosed = sessionStorage.getItem("demo-banner-closed");
    if (isClosed === "true") {
      setIsVisible(false);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("demo-banner-closed", "true");
  };

  if (!isVisible) return null;

  return (
    <div id="demo-banner" className="relative z-50 bg-gradient-to-r from-[#0A1628] via-[#1E3A5F] to-[#0A1628] text-white border-b border-[#C9A227]/30 px-4 py-2.5 sm:py-2">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 text-center md:text-right">
        
        {/* Texts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-center md:justify-start gap-1 sm:gap-3">
          <span className="font-semibold text-xs sm:text-sm text-[#C9A227] flex items-center justify-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C9A227] animate-pulse"></span>
            «این یک نمونه طراحی دمو سایت و اپلیکیشن وکالت مهاجرت است»
          </span>
          <span className="text-[11px] sm:text-xs text-gray-300">
            «برای سفارش این سبک سایت و اپلیکیشن با ما تماس بگیرید»
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-2">
          <a
            href="tel:09138665345"
            className="flex items-center gap-1 bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold text-xs px-3 py-1.5 rounded transition-all duration-300 shadow-sm"
          >
            <Phone size={13} />
            <span>تماس: ۰۹۱۳۸۶۶۵۳۴۵</span>
          </a>
          <a
            href="https://t.me/assreai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-[#1E3A5F] hover:bg-[#2c5385] text-white border border-[#C9A227]/40 text-xs px-3 py-1.5 rounded transition-all duration-300"
          >
            <MessageCircle size={13} />
            <span>تلگرام: @assreai</span>
          </a>
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className="mr-2 text-gray-400 hover:text-white p-1 rounded transition-colors"
            title="بستن بنر"
            aria-label="بستن"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
