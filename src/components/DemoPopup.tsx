import { useState, useEffect } from "react";
import { X, Phone, MessageCircle, Layers, Star, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function DemoPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isClosed = sessionStorage.getItem("demo-popup-closed");
    if (isClosed === "true") return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000); // Trigger after 10 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("demo-popup-closed", "true");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1628]/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden bg-white rounded-xl shadow-2xl border border-[#C9A227]/30"
          >
            {/* Design accents */}
            <div className="h-2 bg-gradient-to-r from-[#0A1628] via-[#C9A227] to-[#1E3A5F]"></div>

            {/* Header / Brand */}
            <div className="px-6 pt-6 flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="bg-[#0A1628] p-1.5 rounded-lg text-[#C9A227]">
                  <Layers size={18} />
                </div>
                <span className="font-bold text-[#0A1628] text-sm font-serif tracking-wider">PORTFOLIO DEMO</span>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-[#0A1628] p-1 rounded-full hover:bg-gray-100 transition-all"
                title="بستن"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 text-right">
              <div className="inline-flex items-center gap-1 bg-[#C9A227]/10 text-[#C9A227] px-2.5 py-1 rounded-full text-[11px] font-bold mb-3">
                <Star size={12} className="fill-[#C9A227]" />
                <span>نمونه طراحی خلاقانه و تخصصی</span>
              </div>

              <h3 className="text-xl font-bold text-[#0A1628] mb-2 font-sans leading-relaxed">
                این یک نمونه طراحی تخصصی است
              </h3>
              
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
                این وب‌سایت پورتال هوشمند، به عنوان ویترین و دمو برای نمایش تخصص ما در طراحی رابط کاربری (UI/UX) و توسعه پلتفرم‌های وکالت و مهاجرتی طراحی شده است. 
              </p>

              <div className="bg-[#F5F5F0] p-4 rounded-lg border border-gray-200 mb-6">
                <p className="text-xs text-[#0A1628] font-semibold mb-2.5">💡 ویژگی‌های پیاده‌سازی شده در این دمو:</p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-700">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span>دستیار هوشمند حقوقی هوش مصنوعی</span>
                    <CheckCircle size={12} className="text-[#059669]" />
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span>سیستم رهگیری آنلاین پرونده</span>
                    <CheckCircle size={12} className="text-[#059669]" />
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span>طراحی مدرن و صد درصد پاسخگو</span>
                    <CheckCircle size={12} className="text-[#059669]" />
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span>ماشین‌حساب هوشمند امتیازات</span>
                    <CheckCircle size={12} className="text-[#059669]" />
                  </div>
                </div>
              </div>

              <p className="text-xs text-center text-[#1E3A5F] font-bold mb-5 bg-[#C9A227]/5 py-2 rounded">
                آیا مایلید سایت یا اپلیکیشن سفارشی و منحصربه‌فرد خود را داشته باشید؟
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href="tel:09138665345"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold py-2.5 px-4 rounded-lg transition-all duration-300 shadow-md text-sm"
                >
                  <Phone size={16} />
                  <span>تماس: ۰۹۱۳۸۶۶۵۳۴۵</span>
                </a>
                <a
                  href="https://t.me/assreai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#0A1628] hover:bg-[#1E3A5F] text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 text-sm border border-[#C9A227]/40"
                >
                  <MessageCircle size={16} />
                  <span>تلگرام: @assreai</span>
                </a>
              </div>
            </div>

            {/* Footer decoration */}
            <div className="px-6 py-3.5 bg-[#F5F5F0] border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
              <span>توسعه‌دهنده: تیم تصویرتو & عصر هوش مصنوعی</span>
              <span>© طراحی اختصاصی ۱۴۰۴</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
