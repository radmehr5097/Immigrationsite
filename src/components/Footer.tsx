import { Compass, Mail, Phone, MessageSquare, ShieldCheck, MapPin, ExternalLink, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-gray-300 pt-12 pb-6 border-t border-[#C9A227]/30 text-right font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand & Designer Credentials (freelancer credit) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 justify-end">
            <div>
              <h4 className="text-base font-black text-white font-sans">افق ویزا</h4>
              <span className="text-[10px] text-gray-400 block font-bold">Horizon Visa Immigration Portal</span>
            </div>
            <div className="bg-[#1E3A5F] text-[#C9A227] p-1.5 rounded-lg border border-[#C9A227]/30">
              <Compass size={18} />
            </div>
          </div>
          
          <p className="text-[11px] text-gray-400 leading-relaxed text-justify">
            این سایت پورتال و دمو تفصیلی، نمونه کارگاهی برای معرفی خدمات خلاقانه طراحی، کدنویسی، هوش مصنوعی مولد و توسعه پلتفرم‌های تخصصی است. برای ارتقای وب‌سایت یا اپلیکیشن مهاجرتی خود، با ما در تماس باشید.
          </p>

          <div className="bg-[#1E3A5F]/35 p-3.5 rounded-lg border border-[#C9A227]/20 text-[11px] space-y-1.5">
            <p className="text-white font-bold mb-1 border-b border-gray-700 pb-1 text-center sm:text-right">💻 سفارش طراحی سایت و اپلیکیشن اختصاصی:</p>
            <p className="flex justify-between items-center">
              <span className="font-mono text-[#C9A227]">۰۹۱۳۸۶۶۵۳۴۵</span>
              <span>تلفن تماس:</span>
            </p>
            <p className="flex justify-between items-center">
              <span className="font-mono text-[#C9A227]">@assreai</span>
              <span>تلگرام مدیریت:</span>
            </p>
            <p className="flex justify-between items-center">
              <span className="font-mono text-gray-300">@tasviretoo</span>
              <span>کانال ارتباطی:</span>
            </p>
          </div>
        </div>

        {/* Services & Offerings list */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider border-r-2 border-[#C9A227] pr-2">دپارتمان‌های وکالت مهاجرت</h5>
          <ul className="space-y-2 text-xs text-gray-400">
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">ویزای جستجوی کار و بلوکارت آلمان</a></li>
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">کارت قرمز-سفید-قرمز اتریش</a></li>
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">ویزای سرمایه‌گذاری و خرید ملک پرتغال</a></li>
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">ویزای تحصیلی و بورسیه استانی ایتالیا</a></li>
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">ویزای فریلنسری و دیجیتال نوماد اسپانیا</a></li>
            <li><a href="#services-grid" className="hover:text-[#C9A227] transition-all">اقامت دائم و اخذ شهروندی اتحادیه اروپا</a></li>
          </ul>
        </div>

        {/* Professional Developer Tech Stack list */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider border-r-2 border-[#C9A227] pr-2">تخصص و خدمات فنی ما (طراحی پورتال)</h5>
          <ul className="space-y-2 text-xs text-gray-400">
            <li className="flex justify-end items-center gap-1.5">
              <span>طراحی رابط کاربری حرفه‌ای (UI/UX Design)</span>
              <span className="w-1 h-1 rounded-full bg-[#C9A227]"></span>
            </li>
            <li className="flex justify-end items-center gap-1.5">
              <span>توسعه بک‌اند و فرانت‌اند فول‌استک (Full-Stack)</span>
              <span className="w-1 h-1 rounded-full bg-[#C9A227]"></span>
            </li>
            <li className="flex justify-end items-center gap-1.5">
              <span>یکپارچه‌سازی هوش مصنوعی (Gemini AI API)</span>
              <span className="w-1 h-1 rounded-full bg-[#C9A227]"></span>
            </li>
            <li className="flex justify-end items-center gap-1.5">
              <span>سئو تخصصی عبارات کلیدی مهاجرت (Immigration SEO)</span>
              <span className="w-1 h-1 rounded-full bg-[#C9A227]"></span>
            </li>
            <li className="flex justify-end items-center gap-1.5">
              <span>طراحی پنل کارفرمایان و رهگیری آنلاین اسناد</span>
              <span className="w-1 h-1 rounded-full bg-[#C9A227]"></span>
            </li>
          </ul>
        </div>

        {/* Legal Disclaimer & Hours */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider border-r-2 border-[#C9A227] pr-2">اطلاعات حقوقی و آدرس دفتر</h5>
          <div className="text-xs text-gray-400 space-y-2 leading-relaxed">
            <p className="flex justify-end items-center gap-1.5">
              <span>تهران، خیابان ولیعصر، برج تجاری-اداری بین‌المللی افق، طبقه ۱۴</span>
              <MapPin size={14} className="text-[#C9A227] shrink-0" />
            </p>
            <p className="flex justify-end items-center gap-1.5">
              <span>ساعات پاسخگویی: شنبه تا چهارشنبه ۹:۰۰ الی ۱۸:۰۰</span>
              <ShieldCheck size={14} className="text-[#C9A227] shrink-0" />
            </p>
            <p className="text-[10px] text-gray-500 leading-relaxed pt-2">
              سلب مسئولیت دمو: تمامی خدمات معرفی شده و هویت‌های وکالتی در این صفحه فرضی بوده و با هدف نمایش تخصص‌های برنامه‌نویسی و طراحی توسعه یافته است.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Bottom credits bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-gray-800 text-center text-[10px] text-gray-500 space-y-2 flex flex-col sm:flex-row sm:justify-between items-center">
        <p className="font-mono">
          © {new Date().getFullYear()} Visa Horizon Law Firm. Designed & Developed by Professional Freelance Team. All Rights Reserved.
        </p>
        <p className="flex items-center gap-1 justify-center">
          <span>توسعه یافته با فریم‌ورک React، وب‌پک Vite و هوش مصنوعی مولد Gemini</span>
          <Globe size={11} />
        </p>
      </div>
    </footer>
  );
}
