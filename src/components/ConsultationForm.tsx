import React, { useState } from "react";
import { CheckCircle2, User, Phone, Mail, HelpCircle, FileText, Send, Calendar, Shield, Languages } from "lucide-react";
import { motion } from "motion/react";

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    age: "",
    education: "کارشناسی",
    language: "متوسط (B1 آلمانی یا آیلتس ۵.۵)",
    country: "آلمان",
    visaType: "ویزای کار و بلوکارت",
    description: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "نام و نام خانوادگی الزامی است";
    if (!formData.phone.trim()) {
      tempErrors.phone = "شماره تماس الزامی است";
    } else if (!/^09\d{9}$/.test(formData.phone.trim())) {
      tempErrors.phone = "شماره تماس باید با ۰۹ شروع شده و ۱۱ رقم باشد";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      age: "",
      education: "کارشناسی",
      language: "متوسط (B1 آلمانی یا آیلتس ۵.۵)",
      country: "آلمان",
      visaType: "ویزای کار و بلوکارت",
      description: ""
    });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <div id="consultation-form" className="legal-card bg-white dark:bg-[#0E1B2D] rounded-xl overflow-hidden border border-[#C9A227]/20 dark:border-gray-800">
      
      {/* Decorative vertical colored side indicator */}
      <div className="h-1.5 bg-[#C9A227]"></div>

      <div className="p-6 text-right">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="text-center md:text-right pb-2 border-b border-gray-100 dark:border-gray-800">
              <h4 className="text-base sm:text-lg font-bold text-[#0A1628] dark:text-[#C9A227] font-sans">درخواست رایگان ارزیابی جامع و مشاوره تلفنی</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">مشخصات دقیق خود را وارد نمایید تا پرونده شما با وکیل رسمی تطبیق داده شود.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">نام و نام خانوادگی *</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="مثال: رضا محمدی"
                    className={`w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border ${
                      errors.fullName ? "border-[#DC2626]" : "border-gray-200 dark:border-gray-700"
                    } rounded-lg py-2 px-3 pr-10 text-xs text-right text-[#0A1628] dark:text-gray-200 focus:border-[#C9A227] focus:outline-none`}
                  />
                  <User size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1E3A5F] dark:text-[#C9A227]" />
                </div>
                {errors.fullName && <p className="text-[10px] text-[#DC2626] font-bold mt-1">{errors.fullName}</p>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">شماره تماس (تلفن همراه) *</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="مثال: ۰۹۱۳۸۶۶۵۳۴۵"
                    className={`w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border ${
                      errors.phone ? "border-[#DC2626]" : "border-gray-200 dark:border-gray-700"
                    } rounded-lg py-2 px-3 pr-10 text-xs text-left text-[#0A1628] dark:text-gray-200 focus:border-[#C9A227] focus:outline-none font-mono`}
                  />
                  <Phone size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1E3A5F] dark:text-[#C9A227]" />
                </div>
                {errors.phone && <p className="text-[10px] text-[#DC2626] font-bold mt-1">{errors.phone}</p>}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">آدرس ایمیل (اختیاری)</label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 pr-10 text-xs text-left text-[#0A1628] dark:text-gray-200 focus:border-[#C9A227] focus:outline-none font-mono"
                  />
                  <Mail size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1E3A5F] dark:text-[#C9A227]" />
                </div>
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">سن (سال)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="مثال: ۲۹"
                    className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 pr-10 text-xs text-right text-[#0A1628] dark:text-gray-200 focus:border-[#C9A227] focus:outline-none font-sans"
                  />
                  <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1E3A5F] dark:text-[#C9A227]" />
                </div>
              </div>

              {/* Education Degree */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">مدرک تحصیلی</label>
                <select
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="دکتری">دکتری تخصصی / PhD</option>
                  <option value="کارشناسی ارشد">کارشناسی ارشد / فوق لیسانس</option>
                  <option value="کارشناسی">کارشناسی / لیسانس</option>
                  <option value="کاردانی">کاردانی / فوق دیپلم</option>
                  <option value="دیپلم">دیپلم متوسطه یا فنی‌حرفه‌ای</option>
                </select>
              </div>

              {/* Language Level */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">سطح زبان (انگلیسی/آلمانی)</label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="عالی (C1/C2 آلمانی یا آیلتس ۷.۵+)">عالی (C1/C2 آلمانی یا آیلتس ۷.۵+)</option>
                  <option value="خوب (B2 آلمانی یا آیلتس ۶.۵)">خوب (B2 آلمانی یا آیلتس ۶.۵)</option>
                  <option value="متوسط (B1 آلمانی یا آیلتس ۵.۵)">متوسط (B1 آلمانی یا آیلتس ۵.۵)</option>
                  <option value="مقدماتی یا بدون مدرک رسمی">مقدماتی یا بدون مدرک رسمی</option>
                </select>
              </div>

              {/* Target Country */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">کشور مورد نظر جهت اقامت</label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="آلمان">آلمان 🇩🇪</option>
                  <option value="اتریش">اتریش 🇦🇹</option>
                  <option value="هلند">هلند 🇳🇱</option>
                  <option value="سوئد">سوئد 🇸🇪</option>
                  <option value="فرانسه">فرانسه 🇫🇷</option>
                  <option value="پرتغال">پرتغال 🇵🇹</option>
                  <option value="اسپانیا">اسپانیا 🇪🇸</option>
                  <option value="ایتالیا">ایتالیا 🇮🇹</option>
                </select>
              </div>

              {/* Visa Type requested */}
              <div>
                <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">نوع ویزای درخواستی</label>
                <select
                  value={formData.visaType}
                  onChange={(e) => setFormData({ ...formData, visaType: e.target.value })}
                  className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 text-xs text-[#0A1628] dark:text-gray-200 rounded-lg p-2 text-right focus:border-[#C9A227] focus:outline-none font-sans"
                >
                  <option value="ویزای کار و بلوکارت">ویزای کار و بلوکارت</option>
                  <option value="ویزای تحصیلی">ویزای تحصیلی</option>
                  <option value="ویزای سرمایه‌گذاری و ثبت شرکت">ویزای سرمایه‌گذاری و ثبت شرکت</option>
                  <option value="ویزای تمکن مالی و اقامت طلایی">ویزای تمکن مالی و اقامت طلایی</option>
                  <option value="ویزای همراه خانواده">ویزای همراه خانواده</option>
                  <option value="ویزای توریستی شینگن">ویزای توریستی شینگن</option>
                  <option value="ویزای پناهندگی قانونی">ویزای پناهندگی قانونی</option>
                </select>
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-[#0A1628] dark:text-gray-300 mb-1">توضیحات بیشتر (رزومه، سوابق و اهداف شما)</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="توضیحاتی درباره تخصص، رشته تحصیلی، سوابق کاری و وضعیت مالی خود بنویسید..."
                rows={3}
                className="w-full bg-[#F5F5F0] dark:bg-[#1E2E42] border border-gray-200 dark:border-gray-700 rounded-lg p-2 text-xs text-right text-[#0A1628] dark:text-gray-200 focus:border-[#C9A227] focus:outline-none"
              ></textarea>
            </div>

            {/* Submit button */}
            <div className="pt-2 text-center sm:text-left">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                <span>ارسال درخواست و نوبت‌دهی مشاوره</span>
                <Send size={15} />
              </button>
            </div>

            {/* GDPR Trust note */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-end gap-1.5 text-[10px] text-gray-500 dark:text-gray-400">
              <span>اطلاعات شما به صورت کاملاً محرمانه و رمزنگاری‌شده در سرورهای ایمن ما بایگانی خواهد شد.</span>
              <Shield size={12} className="text-[#059669]" />
            </div>

          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center space-y-4"
          >
            <div className="inline-flex p-4 bg-[#059669]/10 text-[#059669] rounded-full">
              <CheckCircle2 size={48} />
            </div>

            <h4 className="text-lg font-black text-[#0A1628] dark:text-[#C9A227]">درخواست شما با موفقیت ثبت شد</h4>
            
            <div className="max-w-md mx-auto bg-[#F5F5F0] dark:bg-[#1E2E42] p-4 rounded-lg border border-gray-200 dark:border-gray-700 space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
              <p className="font-bold text-[#0A1628] dark:text-white">کارشناسان ما تا ۲۴ ساعت آینده با شما تماس خواهند گرفت.</p>
              <p>متقاضی محترم: <span className="font-bold text-[#0A1628] dark:text-white">{formData.fullName}</span></p>
              <p>شماره تماس: <span className="font-mono font-bold">{formData.phone}</span></p>
              <p>کشور انتخابی: <span className="font-bold text-[#1E3A5F] dark:text-[#C9A227]">{formData.country}</span> ({formData.visaType})</p>
            </div>

            <p className="text-[11px] text-gray-400">کد رهگیری موقت ارزیابی شما: <span className="font-mono font-bold text-[#C9A227]">HRZ-{(Math.random() * 10000).toFixed(0)}</span></p>

            <button
              onClick={handleReset}
              className="text-xs text-[#0A1628] dark:text-gray-300 hover:text-[#C9A227] font-semibold underline transition-all"
            >
              ثبت فرم جدید برای فرد دیگر
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
