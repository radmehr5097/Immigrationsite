import { useState } from "react";
import { Calculator as CalcIcon, Award, ShieldCheck, ArrowLeft, RefreshCw, HelpCircle, CheckCircle, Info } from "lucide-react";
import { motion } from "motion/react";

export default function Calculator() {
  const [age, setAge] = useState("25-35");
  const [degree, setDegree] = useState("bachelor");
  const [language, setLanguage] = useState("good");
  const [experience, setExperience] = useState("3-5");
  const [country, setCountry] = useState("germany");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [recommendation, setRecommendation] = useState({ title: "", desc: "", badge: "" });

  const calculatePoints = () => {
    let points = 0;

    // Age points
    if (age === "18-24") points += 20;
    else if (age === "25-35") points += 30; // Peak points
    else if (age === "36-45") points += 15;
    else points += 5;

    // Degree points
    if (degree === "phd") points += 30;
    else if (degree === "master") points += 25;
    else if (degree === "bachelor") points += 20;
    else points += 10;

    // Language points
    if (language === "excellent") points += 25;
    else if (language === "good") points += 20;
    else if (language === "medium") points += 12;
    else points += 0;

    // Experience points
    if (experience === "5+") points += 15;
    else if (experience === "3-5") points += 10;
    else if (experience === "1-3") points += 5;
    else points += 0;

    setScore(points);

    // Determine recommendation
    let recTitle = "";
    let recDesc = "";
    let recBadge = "";

    if (points >= 75) {
      recTitle = "بلوکارت و ویزای کار مستقیم اروپا";
      recDesc = "شما شرایط استثنایی دارید! با امتیاز بالا، واجد شرایط مستقیم دریافت بلوکارت آلمان، هلند یا کارت قرمز-سفید-قرمز اتریش هستید. کارفرمایان اروپایی به تخصص شما نیاز دارند.";
      recBadge = "بسیار بالا (عالی)";
    } else if (points >= 55) {
      if (age === "18-24" || age === "25-35") {
        recTitle = "ویزای تحصیلی یا جستجوی کار اروپا";
        recDesc = "شما شرایط بسیار خوبی دارید. پیشنهاد اصلی ما، اخذ پذیرش تحصیلی رایگان در آلمان/اتریش یا ویزای جستجوی کار (Job Seeker) است که بستر بسیار مناسبی برای ورود سریع شماست.";
        recBadge = "متوسط رو به بالا (خوب)";
      } else {
        recTitle = "ویزای کارآفرینی، فریلنسری یا تمکن مالی";
        recDesc = "با توجه به سن و تجارب با ارزش شما، برنامه‌های تمکن مالی (D7 پرتغال یا اسپانیا) یا ویزای کار فریلنسری (دیجیتال نوماد اسپانیا) پایدارترین و کم‌ریسک‌ترین روش برای شماست.";
        recBadge = "مناسب برای اقامت‌های خاص";
      }
    } else {
      recTitle = "ویزای تحصیلی (دوره‌های زبان) یا ویزای تمکن مالی";
      recDesc = "امتیاز فعلی شما متوسط است. پیشنهاد می‌شود ابتدا از طریق دوره‌های زبان دانشگاهی در اروپا یا برنامه‌های ثبت شرکت و تمکن مالی اقدام کنید تا شرایط امتیازی خود را بهبود بخشید.";
      recBadge = "نیاز به ارتقای زبان یا تمکن";
    }

    setRecommendation({ title: recTitle, desc: recDesc, badge: recBadge });
    setShowResult(true);
  };

  const handleReset = () => {
    setAge("25-35");
    setDegree("bachelor");
    setLanguage("good");
    setExperience("3-5");
    setCountry("germany");
    setShowResult(false);
  };

  return (
    <div id="visa-calculator" className="legal-card bg-white dark:bg-[#0E1B2D] rounded-xl overflow-hidden border border-[#C9A227]/20">
      
      {/* Header Accent */}
      <div className="bg-[#0A1628] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9A227]/30">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-[#C9A227]/20 text-[#C9A227] rounded-lg">
            <CalcIcon size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-sans">محاسبه‌گر امتیاز و سنجش صلاحیت اقامت اروپا</h4>
            <p className="text-[10px] text-gray-300">مطابق آخرین استانداردهای مهاجرتی سال ۲۰۲۶ اتحادیه اروپا</p>
          </div>
        </div>
        <span className="text-[11px] bg-[#C9A227] text-[#0A1628] px-2 py-0.5 rounded font-bold">نسخه آنلاین رایگان</span>
      </div>

      <div className="p-6">
        {!showResult ? (
          <div className="space-y-4 text-right">
            <p className="text-xs text-[#6B7280] dark:text-gray-400 leading-relaxed mb-2">
              با تکمیل پارامترهای زیر، شانس خود را برای دریافت اقامت اروپا به صورت تقریبی بر اساس سیستم امتیازبندی بلوکارت و کار ارزیابی کنید:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Age Field */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1.5">۱. سن متقاضی اصلی</label>
                <select
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-300 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2.5 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="18-24">۱۸ تا ۲۴ سال (۲۰ امتیاز)</option>
                  <option value="25-35">۲۵ تا ۳۵ سال (۳۰ امتیاز - امتیاز طلایی)</option>
                  <option value="36-45">۳۶ تا ۴۵ سال (۱۵ امتیاز)</option>
                  <option value="46+">۴۶ سال به بالا (۵ امتیاز)</option>
                </select>
              </div>

              {/* Education Degree */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1.5">۲. آخرین مدرک تحصیلی</label>
                <select
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-300 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2.5 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="phd">دکتری تخصصی / PhD (۳۰ امتیاز)</option>
                  <option value="master">کارشناسی ارشد / فوق لیسانس (۲۵ امتیاز)</option>
                  <option value="bachelor">کارشناسی / لیسانس (۲۰ امتیاز)</option>
                  <option value="diploma">دیپلم متوسطه یا مدرک فنی‌حرفه‌ای (۱۰ امتیاز)</option>
                </select>
              </div>

              {/* Language Level */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1.5">۳. سطح مدرک زبان (آلمانی یا انگلیسی)</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-300 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2.5 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="excellent">سطح عالی: آلمانی C1/C2 یا انگلیسی آیلتس ۷.۵+ (۲۵ امتیاز)</option>
                  <option value="good">سطح خوب: آلمانی B2 یا انگلیسی آیلتس ۶.۵ (۲۰ امتیاز)</option>
                  <option value="medium">سطح متوسط: آلمانی B1 یا انگلیسی آیلتس ۵.۵ (۱۲ امتیاز)</option>
                  <option value="none">بدون مدرک رسمی یا سطح مقدماتی (۰ امتیاز)</option>
                </select>
              </div>

              {/* Work Experience */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1.5">۴. سابقه کار مرتبط (همراه با بیمه یا مدارک قانونی)</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-300 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2.5 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="5+">بیش از ۵ سال سابقه کار تخصصی (۱۵ امتیاز)</option>
                  <option value="3-5">۳ تا ۵ سال سابقه کار مرتبط (۱۰ امتیاز)</option>
                  <option value="1-3">۱ تا ۳ سال سابقه کار با تاییدیه (۵ امتیاز)</option>
                  <option value="none">بدون سابقه کار رسمی (۰ امتیاز)</option>
                </select>
              </div>

              {/* Target Country */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1.5">۵. کشور اروپایی مورد علاقه جهت اقامت</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {[
                    { id: "germany", label: "آلمان 🇩🇪" },
                    { id: "austria", label: "اتریش 🇦🇹" },
                    { id: "netherlands", label: "هلند 🇳🇱" },
                    { id: "portugal", label: "پرتغال 🇵🇹" },
                    { id: "spain", label: "اسپانیا 🇪🇸" },
                    { id: "italy", label: "ایتالیا 🇮🇹" }
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCountry(c.id)}
                      className={`py-2 px-1 text-center rounded text-xs transition-all border font-sans ${
                        country === c.id
                          ? "bg-[#C9A227] text-[#0A1628] border-[#C9A227] font-bold"
                          : "bg-white dark:bg-[#1E2E42] border-gray-200 dark:border-gray-700 text-[#0A1628] dark:text-gray-200 hover:bg-[#F5F5F0] dark:hover:bg-[#253952]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Calculate Trigger */}
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={calculatePoints}
                className="inline-flex items-center gap-2 bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold text-xs sm:text-sm px-6 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                <span>شروع ارزیابی و محاسبه شانس قبولی</span>
                <CalcIcon size={16} />
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-right space-y-5"
          >
            {/* Visual Gauge */}
            <div className="flex flex-col items-center justify-center py-4 bg-[#F5F5F0] dark:bg-[#1E2E42] rounded-xl border border-gray-200 dark:border-gray-700">
              <span className="text-xs text-[#6B7280] dark:text-gray-400 mb-1">امتیاز تخمینی صلاحیت شما:</span>
              <div className="relative flex items-center justify-center">
                
                {/* Score Big Circle */}
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    stroke="#E5E7EB"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    stroke="#C9A227"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 52}
                    strokeDashoffset={2 * Math.PI * 52 * (1 - score / 100)}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-[#0A1628] dark:text-white">{score}</span>
                  <span className="text-[10px] text-gray-500 font-bold">از ۱۰۰ امتیاز</span>
                </div>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 bg-[#0A1628] dark:bg-[#C9A227] text-white dark:text-[#0A1628] px-3 py-1 rounded-full text-[11px] font-bold">
                <Award size={12} className="text-[#C9A227] fill-[#C9A227] dark:text-[#0A1628] dark:fill-[#0A1628]" />
                <span>سطح شانس شما: {recommendation.badge}</span>
              </div>
            </div>

            {/* Assessment results */}
            <div className="border-r-4 border-[#C9A227] bg-[#0A1628]/5 dark:bg-[#C9A227]/5 p-4 rounded-l-lg space-y-2">
              <h5 className="text-sm font-bold text-[#0A1628] dark:text-[#C9A227] flex items-center gap-1.5 justify-end">
                <span>پیشنهاد وکیل ارشد افق ویزا برای شما:</span>
                <ShieldCheck size={16} className="text-[#C9A227]" />
              </h5>
              <p className="text-xs font-bold text-[#1E3A5F] dark:text-white">{recommendation.title}</p>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed text-justify">{recommendation.desc}</p>
            </div>

            {/* Note info */}
            <div className="flex items-start gap-1.5 bg-[#F5F5F0] dark:bg-[#1E2E42] p-3 rounded text-[11px] text-gray-500 dark:text-gray-400">
              <Info size={14} className="text-[#C9A227] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                این ارزیابی سیستمی صرفاً یک دمو بر اساس پارامترهای عمومی است. پرونده‌های واقعی مهاجرتی نیازمند بررسی تخصصی قرارداد کار، مدارک معادل‌سازی، همسانی رشته و تمکن‌های بانکی هستند.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-xs text-[#0A1628] dark:text-gray-300 hover:text-[#C9A227] font-semibold transition-all"
              >
                <RefreshCw size={12} />
                <span>شروع مجدد ارزیابی</span>
              </button>

              <a
                href="#consultation-form"
                onClick={() => {
                  const element = document.getElementById("consultation-form");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-1 bg-[#0A1628] dark:bg-[#C9A227] hover:bg-[#1E3A5F] dark:hover:bg-[#b08e22] text-white dark:text-[#0A1628] text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm"
              >
                <span>ثبت درخواست مشاوره ارشد برای این امتیاز</span>
                <ArrowLeft size={13} />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
