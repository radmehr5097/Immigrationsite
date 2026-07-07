import React, { useState } from "react";
import { Search, MapPin, CheckCircle2, Clock, AlertTriangle, Sparkles, FileText, Compass, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CaseStep {
  label: string;
  date: string;
  status: "completed" | "active" | "pending";
  desc: string;
}

interface CaseDetails {
  code: string;
  clientName: string;
  country: string;
  flag: string;
  visaType: string;
  statusText: string;
  overallProgress: number; // percentage
  passportStatus: string;
  agentInCharge: string;
  logs: CaseStep[];
}

const mockCases: Record<string, CaseDetails> = {
  "VISA-2026": {
    code: "VISA-2026",
    clientName: "آقای نوید رادپور",
    country: "آلمان",
    flag: "🇩🇪",
    visaType: "ویزای کار تخصصی (بلوکارت آلمان)",
    statusText: "موافقت نهایی صادر شد - آماده الصاق ویزا در سفارت",
    overallProgress: 100,
    passportStatus: "آماده تحویل در بخش کارگزاری سفارت (ویزا متریک)",
    agentInCharge: "سرکار خانم وکیل فرزانه مرادی (کارشناس ارشد آلمان)",
    logs: [
      { label: "اخذ ویزا و ثبت نهایی در مراجع قانونی آلمان", date: "۱۵ تیر ۱۴۰۴", status: "completed", desc: "اداره مهاجرت کل آلمان (BAMF) موافقت رسمی صادر نمود و پاسپورت جهت درج ویزا ارسال شد." },
      { label: "انجام مصاحبه حضوری در سفارت", date: "۲۲ اردیبهشت ۱۴۰۴", status: "completed", desc: "مصاحبه با آفیسر سفارت با موفقیت انجام شد و مدارک تکمیلی ارائه گردید." },
      { label: "ارسال مدارک و رزرو وقت رسمی سفارت", date: "۱۰ اسفند ۱۴۰۳", status: "completed", desc: "پرونده کامل ترجمه شده در کارگزاری سابمیت و وقت مصاحبه رزرو گردید." },
      { label: "تاییدیه مدارک تحصیلی (ارزیابی آنابین)", date: "۰۵ بهمن ۱۴۰۳", status: "completed", desc: "تایید رسمی وزارت علوم آلمان مبنی بر معادل‌سازی مدرک لیسانس دریافت شد." },
      { label: "انعقاد قرارداد وکالت مهاجرتی", date: "۲۰ آذر ۱۴۰۳", status: "completed", desc: "قرارداد رسمی همکاری تنظیم و تیم ارزیابی کار تخصصی را آغاز نمود." }
    ]
  },
  "RWR-AT": {
    code: "RWR-AT",
    clientName: "خانم مریم احمدی",
    country: "اتریش",
    flag: "🇦🇹",
    visaType: "ویزای تخصصی کارت قرمز-سفید-قرمز اتریش",
    statusText: "پرونده در حال ارزیابی نهایی در اداره کار اتریش (AMS)",
    overallProgress: 70,
    passportStatus: "دپو شده در سفارت جهت دریافت پاسخ نهایی از وین",
    agentInCharge: "جناب آقای وکیل سام رضایی (وکیل پایه یک اتریش)",
    logs: [
      { label: "ارزیابی نهایی در اداره کار و اشتغال اتریش (AMS)", date: "۱۰ خرداد ۱۴۰۴", status: "active", desc: "شرایط سنجش امتیاز جاب‌آفر بر اساس حقوق قانونی و کمبود نیروی کار در اتریش در جریان است." },
      { label: "سابمیت پرونده در بخش کنسولی سفارت تهران", date: "۱۵ فروردین ۱۴۰۴", status: "completed", desc: "مدارک متقاضی همراه با فرم‌های رسمی تحویل سفارت اتریش گردید." },
      { label: "ارزیابی امتیازات و تکمیل رزومه بر اساس استانداردهای AMS", date: "۱۲ بهمن ۱۴۰۳", status: "completed", desc: "سنجش ۷۵ امتیاز طلایی بر اساس زبان، سن و تحصیلات با موفقیت تایید شد." },
      { label: "انعقاد قرارداد وکالت مهاجرتی", date: "۰۲ دی ۱۴۰۳", status: "completed", desc: "قرارداد همکاری منعقد و فرآیند ترجمه رسمی آغاز گردید." }
    ]
  },
  "GOLD-PT": {
    code: "GOLD-PT",
    clientName: "آقای دکتر کامران پارسا",
    country: "پرتغال",
    flag: "🇵🇹",
    visaType: "ویزای تمکن مالی D7 پرتغال",
    statusText: "تایید مدارک مالی و تعیین وقت رسمی مصاحبه سفارت",
    overallProgress: 45,
    passportStatus: "نزد متقاضی (آماده‌سازی جهت مصاحبه سفارت)",
    agentInCharge: "سرکار خانم مینا آذرخش (مسئول دپارتمان جنوب اروپا)",
    logs: [
      { label: "انتظار برای وقت مصاحبه رسمی سفارت پرتغال", date: "در انتظار (تیر ۱۴۰۴)", status: "active", desc: "وقت ملاقات سفارت هماهنگ شده و پکیج تمرین مصاحبه تحویل متقاضی شد." },
      { label: "افتتاح حساب بانکی در پرتغال و اخذ شماره مالیاتی (NIF)", date: "۱۸ اردیبهشت ۱۴۰۴", status: "completed", desc: "کد مالیاتی پرتغال به صورت وکالتی صادر و حساب بانکی در بانک Millenium افتتاح گردید." },
      { label: "تایید مدارک درآمد غیرفعال و تمکن در ایران", date: "۰۵ فروردین ۱۴۰۴", status: "completed", desc: "ترجمه سند ملکی و فیش بازنشستگی به تایید امور خارجه رسید." },
      { label: "عقد قرارداد وکالت و ثبت‌نام اولیه", date: "۲۰ بهمن ۱۴۰۳", status: "completed", desc: "پرونده تشکیل و ارزیابی درآمدهای غیرفعال آغاز شد." }
    ]
  }
};

export default function CaseTracker() {
  const [searchCode, setSearchCode] = useState("");
  const [activeCase, setActiveCase] = useState<CaseDetails | null>(null);
  const [errorText, setErrorText] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = searchCode.trim().toUpperCase();
    if (mockCases[cleanCode]) {
      setActiveCase(mockCases[cleanCode]);
      setErrorText("");
    } else {
      setActiveCase(null);
      setErrorText("پرونده‌ای با این کد رهگیری یافت نشد. لطفاً از یکی از کدهای تستی استفاده کنید.");
    }
  };

  const handleSampleClick = (code: string) => {
    setSearchCode(code);
    setActiveCase(mockCases[code]);
    setErrorText("");
  };

  return (
    <div id="case-tracker" className="legal-card bg-white dark:bg-[#0E1B2D] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
      
      {/* Tracker Header */}
      <div className="bg-[#0A1628] text-white px-6 py-5 border-b border-[#C9A227]/30 text-right">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#C9A227]/10 text-[#C9A227] rounded-lg">
              <Compass size={22} className="animate-spin-slow" />
            </div>
            <div>
              <h4 className="text-base font-bold font-sans">سامانه هوشمند رهگیری پرونده‌های مهاجرتی</h4>
              <p className="text-xs text-gray-400">شفافیت کامل از اولین روز تا اخذ ویزا و فرود در اروپا</p>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs text-[#C9A227] bg-[#C9A227]/10 px-3 py-1 rounded-full border border-[#C9A227]/30 font-semibold self-start sm:self-center">
            بروزرسانی شده: امروز ساعت ۰۹:۳۰
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto text-right mb-6">
          <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-2">شناسه رهگیری پرونده را وارد کنید:</label>
          <div className="relative">
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="مثال: VISA-2026 یا RWR-AT یا GOLD-PT"
              className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border-2 border-gray-200 dark:border-gray-700 text-[#0A1628] dark:text-gray-200 rounded-xl py-3 px-4 pr-11 text-xs text-right focus:border-[#C9A227] focus:outline-none font-mono tracking-wider placeholder:font-sans placeholder:tracking-normal"
            />
            <button
              type="submit"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#0A1628] dark:bg-[#C9A227] hover:bg-[#1E3A5F] dark:hover:bg-[#b08e22] text-[#C9A227] dark:text-[#0A1628] px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <span>جستجو</span>
              <Search size={14} />
            </button>
          </div>
          
          {errorText && (
            <p className="text-xs text-[#DC2626] font-semibold mt-2.5 flex items-center gap-1 justify-end">
              <span>{errorText}</span>
              <AlertTriangle size={13} />
            </p>
          )}

          {/* Preset Buttons for Demo */}
          <div className="mt-4 flex flex-wrap gap-2 justify-end items-center">
            <span className="text-[11px] text-[#6B7280] dark:text-gray-400">کدهای تستی جهت بررسی پورتال:</span>
            {Object.keys(mockCases).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSampleClick(code)}
                className="bg-[#C9A227]/10 hover:bg-[#C9A227]/25 text-[#0A1628] dark:text-[#C9A227] font-mono text-[11px] font-bold px-3 py-1 rounded-full border border-[#C9A227]/20 transition-all"
              >
                {code}
              </button>
            ))}
          </div>
        </form>

        <AnimatePresence mode="wait">
          {activeCase ? (
            <motion.div
              key={activeCase.code}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-right space-y-6 pt-2 border-t border-gray-100 dark:border-gray-800"
            >
              {/* Profile Card & Progress */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-[#F5F5F0] dark:bg-[#1E2E42] p-5 rounded-xl border border-gray-200 dark:border-gray-700">
                
                {/* Meta details */}
                <div className="space-y-3 md:col-span-2">
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <span className="bg-[#059669]/10 text-[#059669] text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Sparkles size={11} className="fill-[#059669]" />
                      پرونده فعال حقوقی
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">شناسه: {activeCase.code}</span>
                  </div>

                  <h5 className="text-base font-black text-[#0A1628] dark:text-white flex items-center gap-2 justify-end">
                    <span className="text-xs font-normal text-gray-500 dark:text-gray-400">متقاضی پرونده:</span>
                    <span>{activeCase.clientName}</span>
                    <span className="text-lg">{activeCase.flag}</span>
                  </h5>

                  <p className="text-xs text-[#1E3A5F] dark:text-[#C9A227] font-semibold flex items-center gap-1.5 justify-end">
                    <span>{activeCase.visaType}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]"></span>
                  </p>

                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                    <span className="font-bold text-[#0A1628] dark:text-[#C9A227]">آخرین وضعیت پرونده: </span>
                    <span className="text-[#059669] font-bold">{activeCase.statusText}</span>
                  </p>
                </div>

                {/* Passport & Legal Agent */}
                <div className="bg-white dark:bg-[#0D1B2D] p-4 rounded-lg border border-gray-300 dark:border-gray-700 flex flex-col justify-between space-y-2 text-right">
                  <div>
                    <span className="text-[10px] text-[#6B7280] dark:text-gray-400 block font-bold">وکیل و کارشناس پرونده:</span>
                    <span className="text-[11px] font-bold text-[#0A1628] dark:text-white">{activeCase.agentInCharge}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-[10px] text-[#6B7280] dark:text-gray-400 block font-bold">وضعیت فیزیکی پاسپورت:</span>
                    <span className="text-[11px] font-semibold text-[#1E3A5F] dark:text-gray-200">{activeCase.passportStatus}</span>
                  </div>
                </div>

              </div>

              {/* Progress Slider */}
              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="font-bold text-[#0A1628] dark:text-white">{activeCase.overallProgress}% پیشرفت حقوقی</span>
                  <span className="text-[#6B7280] dark:text-gray-400">فرآیند پرونده مهاجرتی</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#C9A227] to-[#059669] h-full rounded-full transition-all duration-1000"
                    style={{ width: `${activeCase.overallProgress}%` }}
                  ></div>
                </div>
              </div>

              {/* Detailed Stamp Timeline */}
              <div className="space-y-4">
                <h6 className="text-xs font-bold text-[#0A1628] dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">تاریخچه جزئی و مراحل رسیدگی پرونده:</h6>
                
                <div className="relative pr-4 mr-2 border-r-2 border-gray-200 dark:border-gray-800 space-y-6">
                  {activeCase.logs.map((log, index) => (
                    <div key={index} className="relative">
                      {/* Circle indicator */}
                      <span className={`absolute -right-[23px] top-1 flex items-center justify-center w-5 h-5 rounded-full ${
                        log.status === "completed"
                          ? "bg-[#059669] text-white"
                          : log.status === "active"
                          ? "bg-[#C9A227] text-white animate-pulse"
                          : "bg-gray-200 dark:bg-gray-800 text-gray-400"
                      }`}>
                        {log.status === "completed" ? (
                          <CheckCircle2 size={12} />
                        ) : log.status === "active" ? (
                          <Clock size={12} />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                        )}
                      </span>

                      {/* Log details */}
                      <div className="mr-4">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <h5 className={`text-xs sm:text-sm font-bold ${log.status === "active" ? "text-[#C9A227]" : "text-[#0A1628] dark:text-white"}`}>
                            {log.label}
                          </h5>
                          <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded font-mono">
                            {log.date}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-gray-600 dark:text-gray-300 mt-1 leading-relaxed text-justify">
                          {log.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal seal decoration */}
              <div className="flex justify-between items-center bg-[#F5F5F0]/50 dark:bg-[#1E2E42]/40 p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
                <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed text-right">
                  <p className="font-bold text-[#0A1628] dark:text-[#C9A227]">مهر اصالت و تایید الکترونیک:</p>
                  <p>این پرونده تحت نظارت مراجع حقوقی فدرال اروپا و وکلای رسمی ثبت گردیده است.</p>
                </div>
                {/* Visual Seal stamp */}
                <div className="w-16 h-16 rounded-full border-4 border-[#C9A227]/30 border-double flex items-center justify-center transform -rotate-12 select-none shrink-0">
                  <div className="text-center text-[8px] font-bold text-[#C9A227]/80">
                    <p>VERIFIED</p>
                    <p className="font-serif">HORIZON</p>
                    <p>۲۰۲۶</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-12 text-[#6B7280] dark:text-gray-400 space-y-3">
              <div className="inline-flex p-3 bg-gray-50 dark:bg-[#1E2E42] rounded-full text-gray-400">
                <FileText size={36} />
              </div>
              <h5 className="text-xs sm:text-sm font-bold text-[#0A1628] dark:text-white">اطلاعات پرونده در حال نمایش نیست</h5>
              <p className="text-[11px] max-w-md mx-auto leading-relaxed">
                برای نمایش تاریخچه، وضعیت پاسپورت، درصد پیشرفت کار حقوقی و زمان مصاحبه سفارت، لطفا یکی از کدهای تستی بالا (مثلا <button onClick={() => handleSampleClick("VISA-2026")} className="text-[#C9A227] font-mono font-bold hover:underline">VISA-2026</button>) را کلیک کنید یا وارد نمایید.
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
