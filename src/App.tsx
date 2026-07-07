import { useState } from "react";
import { servicesData, countriesData, timelineSteps, successStoriesData, faqData } from "./data";
import { 
  Briefcase, GraduationCap, Coins, Users, ShieldAlert, Plane, FileCheck, Award, 
  ChevronDown, Star, Phone, MessageSquare, MapPin, CheckCircle, Clock, Shield, 
  HelpCircle, Sparkles, BookOpen, UserCheck, EyeOff, Eye, Globe2, Compass, Check, Calendar
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import DemoBanner from "./components/DemoBanner";
import DemoPopup from "./components/DemoPopup";
import AIAssistant from "./components/AIAssistant";
import Calculator from "./components/Calculator";
import CaseTracker from "./components/CaseTracker";
import ConsultationForm from "./components/ConsultationForm";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/AnimatedBackground";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  
  // Dark mode state
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };
  
  // Success story states
  const [storyFilter, setStoryFilter] = useState("all");
  const [blurPhotos, setBlurPhotos] = useState(true);

  // FAQ states
  const [activeFaqCat, setActiveFaqCat] = useState("ویزای کار و بلوکارت");
  const [openedFaq, setOpenedFaq] = useState<number | null>(0);

  // Country details modal or accordion state
  const [selectedCountry, setSelectedCountry] = useState("germany");

  const iconsMap: Record<string, any> = {
    Briefcase,
    GraduationCap,
    Coins,
    Users,
    ShieldAlert,
    Plane,
    FileCheck,
    Award
  };

  const handleConsultationScroll = () => {
    const element = document.getElementById("consultation-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredStories = successStoriesData.filter((story) => {
    if (storyFilter === "all") return true;
    return story.country === storyFilter;
  });

  return (
    <div className={`min-h-screen flex flex-col antialiased transition-colors duration-300 relative ${
      isDark ? "dark bg-[#070E1A] text-gray-100" : "bg-white text-[#1A1A2E]"
    }`}>
      {/* Dynamic Animated Blurred Background Blobs */}
      <AnimatedBackground isDark={isDark} />

      {/* Sticky Demo Notification Announcement Bar */}
      <DemoBanner />

      {/* Luxury Brand Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} isDark={isDark} onToggleTheme={toggleTheme} />

      {/* MAIN LAYOUT */}
      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#122540] to-[#0A1628] text-white pt-16 pb-20 border-b border-[#C9A227]/20">
          
          {/* Abstract flight paths overlay */}
          <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="grad1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C9A227" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#0A1628" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="20%" cy="40%" r="150" fill="url(#grad1)" />
              <circle cx="80%" cy="70%" r="200" fill="url(#grad1)" />
              
              {/* Flight path lines */}
              <path d="M100,500 Q500,100 900,500" stroke="#C9A227" strokeWidth="1" strokeDasharray="5,5" fill="none" className="animate-pulse" />
              <path d="M200,600 Q600,200 1100,400" stroke="#C9A227" strokeWidth="0.8" strokeDasharray="3,6" fill="none" />
              <path d="M50,200 Q400,300 800,100" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="2,4" fill="none" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-right">
            
            {/* Animated globe & Visa Stamps float (Visual Illustration) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border-2 border-dashed border-[#C9A227]/30 flex items-center justify-center p-8 bg-gradient-to-br from-[#1E3A5F]/20 to-transparent">
                
                {/* Globe sphere icon representation */}
                <div className="absolute inset-4 rounded-full border border-white/5 bg-[#122540]/60 flex items-center justify-center shadow-inner overflow-hidden">
                  <Globe2 size={160} className="text-[#C9A227]/10 animate-spin-slow absolute" />
                  
                  {/* Decorative flight map circles */}
                  <div className="w-40 h-40 rounded-full border border-[#C9A227]/20 absolute animate-pulse"></div>
                  <div className="w-24 h-24 rounded-full border border-white/10 absolute"></div>
                </div>

                {/* Floating Visa Stamps Icons */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute top-4 right-10 bg-white/95 text-[#0A1628] border border-[#C9A227] text-[10px] font-bold px-3 py-1.5 rounded-md shadow-lg transform -rotate-12 flex items-center gap-1.5"
                >
                  <span>DE 🇩🇪 APPROVED</span>
                  <Check size={11} className="text-[#059669]" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-10 left-6 bg-white/95 text-[#0A1628] border border-[#C9A227] text-[10px] font-bold px-3 py-1.5 rounded-md shadow-lg transform rotate-6 flex items-center gap-1.5"
                >
                  <span>AT 🇦🇹 SCHENGEN</span>
                  <Star size={10} className="text-[#C9A227] fill-[#C9A227]" />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute top-1/2 -left-6 bg-gradient-to-r from-[#C9A227] to-[#b08e22] text-[#0A1628] text-[11px] font-bold py-1 px-2.5 rounded shadow-lg transform -rotate-90 flex items-center gap-1"
                >
                  <span>EU PASS</span>
                </motion.div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-3 w-full max-w-sm">
                <div className="bg-[#1E3A5F]/40 border border-[#C9A227]/30 p-2 rounded-lg text-center shadow-md">
                  <span className="block text-sm sm:text-base font-black text-[#C9A227]">۱۵+ سال</span>
                  <span className="text-[10px] text-gray-300 block">سابقه مستند وکلای ما</span>
                </div>
                <div className="bg-[#1E3A5F]/40 border border-[#C9A227]/30 p-2 rounded-lg text-center shadow-md">
                  <span className="block text-sm sm:text-base font-black text-[#C9A227]">۹۸٪</span>
                  <span className="text-[10px] text-gray-300 block">موفقیت در اخذ ویزا</span>
                </div>
                <div className="bg-[#1E3A5F]/40 border border-[#C9A227]/30 p-2 rounded-lg text-center shadow-md">
                  <span className="block text-sm sm:text-base font-black text-[#C9A227]">۵۰۰۰+</span>
                  <span className="text-[10px] text-gray-300 block">پرونده موفق اقامت</span>
                </div>
              </div>
            </div>

            {/* Headline Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-[#C9A227]/20 text-[#C9A227] px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#C9A227]/40 mb-2">
                <Sparkles size={14} className="fill-[#C9A227]" />
                <span>پورتال مجاز وکالت و حقوق بین‌الملل مهاجرتی</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight sm:leading-snug font-sans">
                مسیر شما به اروپا، <br />
                <span className="text-[#C9A227]">از اینجا آغاز می‌شود</span>
              </h2>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl text-justify font-light">
                دپارتمان فوق‌تخصصی حقوق بین‌الملل «افق ویزا» با بهره‌گیری از برترین کارشناسان، حقوق‌دانان و وکلای پایه یک مستقر در اروپا، همراه امن شما در فرآیند ترجمه مدارک، معادل‌سازی تحصیلی، اخذ بلوکارت کاری و سرمایه‌گذاری‌های قانونی اتحادیه اروپا می‌باشد.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 justify-start sm:justify-start pt-2">
                <a
                  href="#consultation-form"
                  onClick={handleConsultationScroll}
                  className="bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold text-xs sm:text-sm px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  درخواست مشاوره رایگان
                </a>
                <a
                  href="#visa-calculator"
                  className="bg-[#1E3A5F] hover:bg-[#2c5385] text-white border border-[#C9A227]/50 text-xs sm:text-sm px-6 py-3 rounded-lg transition-all duration-300"
                >
                  بررسی صلاحیت و محاسبه شانس
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* WHY US SECTION - ۴ کارت چرا ما */}
        <section className="py-16 bg-white dark:bg-[#070E1A] text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs text-[#C9A227] font-bold tracking-wider uppercase">چرا افق ویزا؟</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] mt-1 font-sans">معیارهای اعتبار و اقتدار حقوقی ما</h3>
              <div className="w-16 h-1 bg-[#C9A227] mx-auto mt-2.5"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "تخصص بی‌المللی",
                  desc: "همکاری مستقیم با وکلای بومی پایه یک دادگستری در آلمان، اتریش، هلند و اسپانیا جهت تطابق نهایی مدارک.",
                  icon: "UserCheck",
                  color: "bg-[#0A1628]"
                },
                {
                  title: "شفافیت مطلق مالی",
                  desc: "تمام هزینه‌های فرآیند سفارت و حق‌الوکاله در ابتدای قرارداد ثبت گردیده و در صورت ریجکتی عودت داده می‌شود.",
                  icon: "Shield",
                  color: "bg-[#C9A227]"
                },
                {
                  title: "پشتیبانی ۲۴ ساعته",
                  desc: "دسترسی متقاضی به پورتال هوشمند رهگیری پرونده و پاسخگویی مداوم کارشناسان در تمامی مراحل کنسولی.",
                  icon: "Clock",
                  color: "bg-[#1E3A5F]"
                },
                {
                  title: "آمار بالای موفقیت",
                  desc: "کسب بیش از ۹۸٪ پرونده‌های ویزای موافق در سال گذشته با ارزیابی واقع‌بینانه و رفع کامل نواقص مدارک.",
                  icon: "Award",
                  color: "bg-[#059669]"
                }
              ].map((card, idx) => {
                return (
                  <div key={idx} className="legal-card bg-white dark:bg-[#0E1B2D] p-6 rounded-xl hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
                    <div>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 ${card.color} shadow-sm`}>
                        {idx === 0 && <UserCheck size={22} />}
                        {idx === 1 && <Shield size={22} />}
                        {idx === 2 && <Clock size={22} />}
                        {idx === 3 && <Award size={22} />}
                      </div>
                      <h4 className="text-sm font-bold text-[#0A1628] dark:text-white mb-2">{card.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-300 leading-relaxed text-justify">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* VISA SERVICES SECTION */}
        <section id="services" className="py-16 bg-[#F5F5F0]/60 dark:bg-[#0D1B2D]/40 border-y border-gray-100 dark:border-gray-800 text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-3">
              <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md">شما می‌توانید با وکلای ما بر اساس نوع مهاجرت کاری، سرمایه‌گذاری یا تحصیلی برترین گزینه‌ها را سنجش و بررسی نمایید.</p>
              <div>
                <span className="text-xs text-[#C9A227] font-bold tracking-wider uppercase block">بسته‌های مهاجرتی</span>
                <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] mt-1 font-sans">خدمات تخصصی وکالت و اخذ ویزا</h3>
              </div>
            </div>

            <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {servicesData.map((service) => {
                const SelectedIcon = iconsMap[service.icon] || Briefcase;
                return (
                  <div key={service.id} className="legal-card-premium bg-white dark:bg-[#0E1B2D] p-5 rounded-xl flex flex-col justify-between h-full border border-gray-200 dark:border-gray-800">
                    <div>
                      {/* Service icon & flag */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs bg-[#F5F5F0] dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full font-bold">اتحادیه اروپا</span>
                        <div className="text-[#C9A227] p-2 bg-[#0A1628] rounded-lg">
                          <SelectedIcon size={18} />
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-[#0A1628] dark:text-[#C9A227] mb-1">کشورها: {service.countries.join('، ')}</h4>
                      <h3 className="text-sm font-black text-[#0A1628] dark:text-white mb-2 leading-tight">{service.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-300 mb-4 leading-relaxed text-justify h-16 overflow-hidden">{service.description}</p>
                    </div>

                    <div className="border-t border-gray-100 dark:border-gray-800 pt-3 mt-auto space-y-2">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-[#059669]">{service.successRate}</span>
                        <span className="text-gray-500 dark:text-gray-400">شانس قبولی پرونده:</span>
                      </div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-[#1E3A5F] dark:text-[#C9A227]">{service.processingTime}</span>
                        <span className="text-gray-500 dark:text-gray-400">میانگین زمان پردازش:</span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] pb-2">
                        <span className="font-bold text-[#0A1628] dark:text-white">{service.startingPrice}</span>
                        <span className="text-gray-500 dark:text-gray-400">حداقل هزینه قرارداد:</span>
                      </div>

                      <a
                        href="#consultation-form"
                        onClick={handleConsultationScroll}
                        className="w-full block text-center bg-[#0A1628] dark:bg-[#C9A227] hover:bg-[#C9A227] dark:hover:bg-[#b08e22] hover:text-[#0A1628] dark:hover:text-[#0A1628] text-white dark:text-[#0A1628] font-bold text-[11px] py-2 rounded-lg transition-all duration-300"
                      >
                        درخواست مشاوره رایگان
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* TARGET COUNTRIES SECTION - بخش تعاملی کشورهای هدف */}
        <section id="countries" className="py-16 bg-white dark:bg-[#070E1A] text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs text-[#C9A227] font-bold uppercase">قوانین و مستندات دولتی</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">کشورهای هدف مهاجرت و شرایط کنسولی</h3>
              <div className="w-16 h-1 bg-[#C9A227] mx-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Details Panel (Interactive) */}
              <div className="lg:col-span-8 bg-[#F5F5F0] dark:bg-[#0E1B2D] p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                {(() => {
                  const country = countriesData.find((c) => c.id === selectedCountry) || countriesData[0];
                  return (
                    <motion.div
                      key={country.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-gray-300 dark:border-gray-700 pb-3">
                        <div className="text-left">
                          <span className="font-mono text-xs text-gray-500 dark:text-gray-400 tracking-widest uppercase">{country.englishName}</span>
                          <span className="text-xs bg-[#C9A227] text-[#0A1628] px-2.5 py-0.5 rounded-full font-bold ml-2">ارزیابی برتر: {country.rating}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <h4 className="text-xl font-bold text-[#0A1628] dark:text-white font-sans">قوانین اقامت کشور {country.name}</h4>
                          <span className="text-3xl">{country.flag}</span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed text-justify">{country.description}</p>

                      <div className="space-y-3 pt-2">
                        <h5 className="text-xs font-bold text-[#0A1628] dark:text-[#C9A227] flex items-center gap-1.5 justify-end">
                          <span>مدارک و پیش‌نیازهای کلیدی قانون مهاجرت:</span>
                          <CheckCircle size={14} className="text-[#059669]" />
                        </h5>
                        
                        <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 pr-1">
                          {country.requirements.map((req, idx) => (
                            <li key={idx} className="flex justify-end items-start gap-2 text-justify">
                              <span className="text-xs leading-relaxed">{req}</span>
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0 mt-1.5"></span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Map info with cost & timing details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-300 dark:border-gray-700 text-xs">
                        <div className="bg-white dark:bg-[#122540] p-3 rounded border border-gray-200 dark:border-gray-700 text-center">
                          <span className="text-[10px] text-gray-400 block font-bold">مدت زمان حدودی پردازش:</span>
                          <span className="font-bold text-[#0A1628] dark:text-[#C9A227] mt-1 block">{country.timeline}</span>
                        </div>
                        <div className="bg-white dark:bg-[#122540] p-3 rounded border border-gray-200 dark:border-gray-700 text-center">
                          <span className="text-[10px] text-gray-400 block font-bold">برآورد حداقل هزینه‌ها:</span>
                          <span className="font-bold text-[#0A1628] dark:text-[#C9A227] mt-1 block">{country.cost}</span>
                        </div>
                        <div className="bg-white dark:bg-[#122540] p-3 rounded border border-gray-200 dark:border-gray-700 text-center">
                          <span className="text-[10px] text-gray-400 block font-bold">برنامه‌های اقامتی فعال:</span>
                          <span className="font-bold text-[#1E3A5F] dark:text-white mt-1 block text-[10px]">{country.visaTypes.join(" | ")}</span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <a
                          href="#consultation-form"
                          onClick={handleConsultationScroll}
                          className="bg-[#0A1628] dark:bg-[#C9A227] hover:bg-[#1E3A5F] dark:hover:bg-[#b08e22] text-white dark:text-[#0A1628] text-xs font-bold px-4 py-2 rounded-lg transition-all"
                        >
                          درخواست بررسی شرایط {country.name}
                        </a>
                        
                        <a
                          href="#visa-calculator"
                          className="text-xs text-[#C9A227] hover:text-[#0A1628] dark:hover:text-[#C9A227] font-bold flex items-center gap-1 transition-all"
                        >
                          <span>ورود به آزمون سنجش امتیازات</span>
                          <Compass size={14} className="animate-spin-slow" />
                        </a>
                      </div>

                    </motion.div>
                  );
                })()}
              </div>

              {/* Right Country Select Grid (Interactive) */}
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">کشور مورد نظر را انتخاب کنید تا شرایط قانونی و زمان سفارت آن بروزرسانی شود:</p>
                
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                  {countriesData.map((country) => (
                    <button
                      key={country.id}
                      onClick={() => setSelectedCountry(country.id)}
                      className={`p-3.5 rounded-xl border text-right transition-all flex items-center justify-between ${
                        selectedCountry === country.id
                          ? "bg-[#0A1628] text-white border-[#C9A227] shadow-md"
                          : "bg-white dark:bg-[#0E1B2D] text-gray-800 dark:text-gray-100 border-gray-200 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-[#122540]"
                      }`}
                    >
                      <span className="text-xs font-bold font-mono tracking-wider opacity-60 uppercase">{country.englishName}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-sans text-gray-800 dark:text-white">{country.name}</span>
                        <span className="text-xl">{country.flag}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* PROCESS TIMELINE SECTION */}
        <section className="py-16 bg-[#F5F5F0]/60 dark:bg-[#0D1B2D]/40 border-y border-gray-100 dark:border-gray-800 text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs text-[#C9A227] font-bold tracking-wider uppercase">گام به گام تا مقصد</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">روند کار و زمان‌بندی اجرای پرونده‌ها</h3>
              <div className="w-16 h-1 bg-[#C9A227] mx-auto mt-2"></div>
            </div>

            {/* Vertical timeline visualization with connecting lines */}
            <div className="relative pr-4 mr-2 sm:mr-8 border-r-2 border-gray-200 dark:border-gray-800 space-y-8 max-w-3xl mx-auto">
              {timelineSteps.map((step) => (
                <div key={step.step} className="relative">
                  {/* Step ball indicator */}
                  <span className="absolute -right-[25px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#0A1628] border border-[#C9A227] text-[#C9A227] text-xs font-black font-sans">
                    {step.step}
                  </span>

                  {/* Step card */}
                  <div className="mr-6 bg-white dark:bg-[#0E1B2D] p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-gray-100 dark:border-gray-800 pb-2 mb-2">
                      <span className="text-[10px] bg-[#C9A227]/10 text-[#0A1628] font-bold px-2.5 py-0.5 rounded-full font-sans">
                        زمان: {step.timeframe}
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-[#0A1628] dark:text-white">{step.title}</h4>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed text-justify">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* INTEGRATED POINTS CALCULATOR & CASE TRACKER GRID */}
        <section className="py-16 bg-white dark:bg-[#070E1A] text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Interactive Points Calculator */}
            <div>
              <Calculator />
            </div>

            {/* Interactive Real Case Tracker Portal */}
            <div>
              <CaseTracker />
            </div>

          </div>
        </section>

        {/* CLIENT SUCCESS STORIES & VERIFIED TESTIMONIALS */}
        <section className="py-16 bg-[#F5F5F0]/60 dark:bg-[#0D1B2D]/40 border-t border-b border-gray-100 dark:border-gray-800 text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              
              {/* Photo blur privacy toggle & country filters */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Privacy blur toggle button */}
                <button
                  onClick={() => setBlurPhotos(!blurPhotos)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                    blurPhotos 
                      ? "bg-white dark:bg-[#0E1B2D] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800" 
                      : "bg-[#059669]/10 text-[#059669] border-[#059669]/30"
                  }`}
                  title="تغییر وضعیت حریم خصوصی تصاویر"
                >
                  {blurPhotos ? <EyeOff size={13} /> : <Eye size={13} />}
                  <span>{blurPhotos ? "روشن کردن تصاویر" : "تار کردن تصاویر (حفظ حریم خصوصی)"}</span>
                </button>

                {/* Country filter buttons */}
                <div className="flex items-center gap-1 bg-white dark:bg-[#1E2E42] p-1 rounded-lg border border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setStoryFilter("all")}
                    className={`px-3 py-1 rounded text-xs transition-all ${storyFilter === "all" ? "bg-[#0A1628] dark:bg-[#C9A227] text-white dark:text-[#0A1628]" : "text-gray-600 dark:text-gray-300 hover:text-[#0A1628] dark:hover:text-[#C9A227]"}`}
                  >
                    همه
                  </button>
                  <button
                    onClick={() => setStoryFilter("آلمان")}
                    className={`px-3 py-1 rounded text-xs transition-all ${storyFilter === "آلمان" ? "bg-[#0A1628] dark:bg-[#C9A227] text-white dark:text-[#0A1628]" : "text-gray-600 dark:text-gray-300 hover:text-[#0A1628] dark:hover:text-[#C9A227]"}`}
                  >
                    آلمان 🇩🇪
                  </button>
                  <button
                    onClick={() => setStoryFilter("اتریش")}
                    className={`px-3 py-1 rounded text-xs transition-all ${storyFilter === "اتریش" ? "bg-[#0A1628] dark:bg-[#C9A227] text-white dark:text-[#0A1628]" : "text-gray-600 dark:text-gray-300 hover:text-[#0A1628] dark:hover:text-[#C9A227]"}`}
                  >
                    اتریش 🇦🇹
                  </button>
                  <button
                    onClick={() => setStoryFilter("هلند")}
                    className={`px-3 py-1 rounded text-xs transition-all ${storyFilter === "هلند" ? "bg-[#0A1628] dark:bg-[#C9A227] text-white dark:text-[#0A1628]" : "text-gray-600 dark:text-gray-300 hover:text-[#0A1628] dark:hover:text-[#C9A227]"}`}
                  >
                    هلند 🇳🇱
                  </button>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#C9A227] font-bold uppercase">کارنامه افتخارات افق ویزا</span>
                <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] mt-1 font-sans">نمونه پرونده‌های موفق اخیر</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">گزیده‌ای از ویزاهای تایید شده همراه با تصاویر با رضایت متقاضیان</p>
              </div>

            </div>

            {/* Success story cards list */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStories.map((story) => (
                <div key={story.id} className="legal-card bg-white dark:bg-[#0E1B2D] p-5 rounded-xl flex flex-col justify-between border border-gray-100 dark:border-gray-800">
                  <div className="space-y-3">
                    
                    {/* Header: Photo and flag */}
                    <div className="flex items-center gap-3.5 justify-end">
                      <div className="text-right">
                        <h4 className="text-xs font-bold text-[#0A1628] dark:text-[#C9A227]">{story.name}</h4>
                        <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-[#1E3A5F] dark:text-gray-300 px-2 py-0.5 rounded-full font-semibold">
                          {story.country} - {story.visaType}
                        </span>
                      </div>
                      
                      <div className="relative">
                        <img
                          src={story.photoUrl}
                          alt={story.name}
                          referrerPolicy="no-referrer"
                          className={`w-12 h-12 rounded-full object-cover border-2 border-white shadow-md transition-all ${
                            blurPhotos ? "blur-md" : "blur-0"
                          }`}
                        />
                        <span className="absolute -bottom-1 -right-1 text-base">{story.countryFlag}</span>
                      </div>
                    </div>

                    <div className="bg-[#F5F5F0] dark:bg-[#1E2E42] p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed text-justify italic">
                        « {story.quote} »
                      </p>
                    </div>

                  </div>

                  <div className="border-t border-gray-100 dark:border-gray-800 pt-3 mt-4 flex items-center justify-between text-[10px] text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1 text-[#059669]">
                      <CheckCircle size={10} className="fill-[#059669] text-white" />
                      سند تایید شده سفارت
                    </span>
                    <span>تاریخ اخذ: {story.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials video mock player cards */}
            <div className="mt-8 bg-[#0A1628] text-white p-6 rounded-xl border border-[#C9A227]/30 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-right space-y-2">
                <span className="text-xs text-[#C9A227] font-bold block">مستندات صوتی و تصویری رضایت مشتریان</span>
                <h4 className="text-sm sm:text-base font-bold font-sans">آرشیو پادکست‌ها و مصاحبه با پذیرفته‌شدگان</h4>
                <p className="text-xs text-gray-300">شنیدن تجارب واقعی پزشکان، مهندسان و سرمایه‌گذاران پس از ورود به اروپا</p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://t.me/assreai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1E3A5F] hover:bg-[#C9A227] hover:text-[#0A1628] text-white font-bold text-xs px-4 py-2.5 rounded-lg border border-[#C9A227]/30 transition-all flex items-center gap-1.5"
                >
                  <span>کانال تلگرام پادکست‌ها</span>
                  <MessageSquare size={14} />
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* PROFESSIONAL LAWYERS TEAM */}
        <section className="py-16 bg-white dark:bg-[#070E1A] text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs text-[#C9A227] font-bold tracking-wider uppercase">حقوق‌دانان تراز اول</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">تیم وکلای رسمی افق ویزا</h3>
              <div className="w-16 h-1 bg-[#C9A227] mx-auto mt-2.5"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "دکتر حمیدرضا علوی",
                  title: "وکیل پایه یک و مدیر ارشد دپارتمان آلمان",
                  photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300",
                  credential: "دکتری حقوق بین‌الملل عمومی - عضو کانون وکلای کلن آلمان با ۲۰ سال سابقه تخصصی.",
                  countries: "🇩🇪 آلمان"
                },
                {
                  name: "سرکار خانم فرزانه مرادی",
                  title: "کارشناس ارشد و مشاور رسمی پرونده‌های اتریش",
                  photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
                  credential: "عضو مجمع مشاوران مهاجرتی وین - کارشناس ارشد معادل‌سازی و مدارک تحصیلی (AMS).",
                  countries: "🇦🇹 اتریش | 🇳🇱 هلند"
                },
                {
                  name: "جناب آقای دکتر کامران پارسا",
                  title: "مشاور ارشد ثبت شرکت و طرح‌های فریلنسری",
                  photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300",
                  credential: "کارشناس ارشد توسعه کسب‌وکار و مشاور املاک بین‌المللی پرتغال و دیجیتال نوماد اسپانیا.",
                  countries: "🇵🇹 پرتغال | 🇪🇸 اسپانیا"
                }
              ].map((lawyer, index) => (
                <div key={index} className="legal-card bg-white dark:bg-[#0E1B2D] rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all duration-300">
                  <img
                    src={lawyer.photo}
                    alt={lawyer.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-[#C9A227]/10 text-[#0A1628] dark:text-[#C9A227] font-bold px-2 py-0.5 rounded">
                        دپارتمان: {lawyer.countries}
                      </span>
                      <h4 className="text-sm font-bold text-[#0A1628] dark:text-white">{lawyer.name}</h4>
                    </div>
                    <p className="text-[11px] font-bold text-[#1E3A5F] dark:text-[#C9A227]">{lawyer.title}</p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-300 leading-relaxed text-justify">{lawyer.credential}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ACCORDION FAQS SECTION */}
        <section className="py-16 bg-[#F5F5F0]/60 dark:bg-[#0D1B2D]/40 border-t border-b border-gray-100 dark:border-gray-800 text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs text-[#C9A227] font-bold uppercase">پاسخ به ابهامات شما</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">سوالات متداول متقاضیان مهاجرت</h3>
              <div className="w-16 h-1 bg-[#C9A227] mx-auto mt-2.5"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Category tabs (left) */}
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">دسته‌بندی پرسش‌ها را انتخاب کنید تا سوالات مرتبط بارگذاری شوند:</p>
                {faqData.map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveFaqCat(cat.category);
                      setOpenedFaq(0);
                    }}
                    className={`w-full p-3 rounded-lg text-right text-xs font-bold transition-all ${
                      activeFaqCat === cat.category
                        ? "bg-[#0A1628] text-[#C9A227] border-r-4 border-[#C9A227]"
                        : "bg-white dark:bg-[#0E1B2D] text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#1E2E42]"
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Accordion Questions (right) */}
              <div className="lg:col-span-8 space-y-3">
                {(() => {
                  const currentCategory = faqData.find((cat) => cat.category === activeFaqCat) || faqData[0];
                  return currentCategory.items.map((faq, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#0E1B2D] rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
                      <button
                        onClick={() => setOpenedFaq(openedFaq === idx ? null : idx)}
                        className="w-full p-4 text-right flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#0A1628] dark:text-white hover:bg-gray-50 dark:hover:bg-[#1E2E42] transition-colors"
                      >
                        <ChevronDown
                          size={16}
                          className={`text-gray-400 transition-all ${openedFaq === idx ? "transform rotate-180 text-[#C9A227]" : ""}`}
                        />
                        <span>{faq.q}</span>
                      </button>

                      <AnimatePresence>
                        {openedFaq === idx && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="p-4 pt-1 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300 leading-relaxed text-justify bg-gray-50 dark:bg-[#0E1B2D]/40">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ));
                })()}
              </div>

            </div>

          </div>
        </section>

        {/* LATEST IMMIGRATION ARTICLES / BLOG */}
        <section className="py-16 bg-white dark:bg-[#070E1A] text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="flex items-center justify-between mb-10">
              <span className="text-xs text-[#C9A227] font-bold hover:underline cursor-pointer">مشاهده آرشیو اخبار و وبلاگ ←</span>
              <h3 className="text-2xl font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">آخرین تحلیل‌ها و اخبار مهاجرتی</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "آخرین تغییرات قانون اقامت کاری آلمان در سال ۲۰۲۶",
                  desc: "تسهیل دریافت مجوز اقامت موسوم به کارت شانس برای دارندگان مدارک فنی حرفه‌ای و کاهش سقف حقوق پایه مورد نیاز.",
                  date: "۱۴ تیر ۱۴۰۴",
                  category: "قوانین آلمان",
                  img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=300"
                },
                {
                  title: "راهنمای گام به گام ویزای تمکن مالی D7 پرتغال",
                  desc: "چگونه با تکیه بر درآمدهای غیرفعال نظیر اجاره املاک و مستغلات در ایران، کارت اقامت دائم لیسبون را دریافت کنیم.",
                  date: "۲۸ خرداد ۱۴۰۴",
                  category: "پرتغال و اسپانیا",
                  img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=300"
                },
                {
                  title: "تطابق مدارک تحصیلی در سیستم آنابین (Anabin)",
                  desc: "راهنمای تصویری و گام به گام برای ارزیابی مدارک دانشگاهی آزاد، سراسری و پیام‌نور جهت سابمیت به کارگزاری سفارت.",
                  date: "۰۵ خرداد ۱۴۰۴",
                  category: "آموزش‌های کاربردی",
                  img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=300"
                }
              ].map((blog, idx) => (
                <div key={idx} className="legal-card bg-white dark:bg-[#0E1B2D] rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <img
                      src={blog.img}
                      alt={blog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-gray-500">
                        <span>تاریخ انتشار: {blog.date}</span>
                        <span className="bg-[#C9A227]/10 text-[#0A1628] dark:text-[#C9A227] font-bold px-2 py-0.5 rounded">{blog.category}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-black text-[#0A1628] dark:text-white leading-tight hover:text-[#C9A227] cursor-pointer transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-300 leading-relaxed text-justify">{blog.desc}</p>
                    </div>
                  </div>
                  
                  <div className="p-5 pt-0 border-t border-gray-100 dark:border-gray-800 mt-4">
                    <span className="text-xs text-[#1E3A5F] dark:text-[#C9A227] hover:text-[#C9A227] font-bold flex items-center justify-end gap-1 cursor-pointer">
                      <span>مطالعه کامل مقاله</span>
                      <BookOpen size={12} />
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* COMBINED CONSULTATION FORM & OFFICE INFO */}
        <section id="consultation" className="py-16 bg-[#F5F5F0]/60 dark:bg-[#0D1B2D]/40 border-t border-[#C9A227]/20 dark:border-gray-800 text-right relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Right side Consultation Form */}
            <div className="lg:col-span-8">
              <ConsultationForm />
            </div>

            {/* Left side Office Info & Mock Map layout */}
            <div className="lg:col-span-4 bg-white dark:bg-[#0E1B2D] p-6 rounded-xl border border-gray-200 dark:border-gray-800 space-y-5">
              <h4 className="text-sm font-bold text-[#0A1628] dark:text-[#C9A227] border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center justify-end gap-1.5">
                <span>اطلاعات تماس و مراجع رسمی کشور</span>
                <Phone size={16} className="text-[#C9A227]" />
              </h4>

              <div className="space-y-3.5 text-xs text-gray-600 dark:text-gray-300">
                <p className="flex justify-end gap-2 text-justify">
                  <span>تهران، خیابان ولیعصر، تقاطع بزرگراه نیایش، برج تجاری-اداری افق، طبقه ۱۴، واحد ۱۴۰۲</span>
                  <MapPin size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                </p>
                <p className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
                  <span className="font-mono text-[#0A1628] dark:text-[#C9A227] font-bold">۰۹۱۳۸۶۶۵۳۴۵</span>
                  <span>تلفن تماس مستقیم:</span>
                </p>
                <p className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
                  <span className="font-mono text-[#0A1628] dark:text-gray-200">@assreai</span>
                  <span>کارشناسی تلگرام:</span>
                </p>
                <p className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
                  <span className="text-[#059669] font-bold">بله - فعال</span>
                  <span>درگاه واتس‌اپ بیزینس:</span>
                </p>
              </div>

              {/* Blueprint mock vector map */}
              <div className="relative bg-[#0A1628] h-40 rounded-lg overflow-hidden flex items-center justify-center p-4 border border-[#C9A227]/30">
                {/* Visual grid blueprint representation */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#C9A227_1px,transparent_1px),linear-gradient(to_bottom,#C9A227_1px,transparent_1px)] bg-[size:15px_15px]"></div>
                
                <div className="relative z-10 text-center space-y-1">
                  <MapPin size={28} className="text-[#C9A227] mx-auto animate-bounce" />
                  <p className="text-[10px] text-white font-bold">برج بین‌المللی افق ولیعصر</p>
                  <p className="text-[8px] text-[#C9A227] font-bold">GPS: 35.7725, 51.4114</p>
                </div>
              </div>

              <div className="bg-[#059669]/10 text-[#059669] p-3 rounded-lg text-[10px] leading-relaxed flex items-start gap-1.5">
                <Shield size={16} className="shrink-0 mt-0.5" />
                <p className="text-justify font-bold">
                  دفتر حقوقی افق ویزا دارای تاییدیه رسمی از مراجع قانونی است و تمامی تراکنش‌ها با فاکتور رسمی ثبت می‌شود.
                </p>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer />

      {/* FLOATING CHAT BUTTON AI assistant */}
      <AIAssistant />

      {/* MOCK POPUP triggers after 10 seconds of user activity */}
      <DemoPopup />

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-[#0E1B2D] border-t border-gray-200 dark:border-gray-800 px-4 py-2 flex justify-between items-center z-30 shadow-lg text-[10px] font-semibold text-[#0A1628] dark:text-white">
        <button
          onClick={() => {
            setActiveTab("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className={`flex-1 flex flex-col items-center gap-1 ${activeTab === "home" ? "text-[#C9A227]" : "text-gray-500 dark:text-gray-400"}`}
        >
          <Compass size={18} />
          <span>خانه</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("services");
            const element = document.getElementById("services");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex-1 flex flex-col items-center gap-1 ${activeTab === "services" ? "text-[#C9A227]" : "text-gray-500 dark:text-gray-400"}`}
        >
          <Briefcase size={18} />
          <span>خدمات</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("countries");
            const element = document.getElementById("countries");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex-1 flex flex-col items-center gap-1 ${activeTab === "countries" ? "text-[#C9A227]" : "text-gray-500 dark:text-gray-400"}`}
        >
          <Globe2 size={18} />
          <span>کشورها</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("calculator");
            const element = document.getElementById("visa-calculator");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex-1 flex flex-col items-center gap-1 ${activeTab === "calculator" ? "text-[#C9A227]" : "text-gray-500 dark:text-gray-400"}`}
        >
          <Award size={18} />
          <span>سنجش</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("tracker");
            const element = document.getElementById("case-tracker");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex-1 flex flex-col items-center gap-1 ${activeTab === "tracker" ? "text-[#C9A227]" : "text-gray-500 dark:text-gray-400"}`}
        >
          <Clock size={18} />
          <span>پیگیری</span>
        </button>
      </div>
    </div>
  );
}
