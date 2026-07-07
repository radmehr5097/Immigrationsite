import React, { useState } from "react";
import { Compass, Menu, X, Phone, Globe, Shield, Award, Sun, Moon } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Header({ activeTab, setActiveTab, isDark, onToggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "خانه" },
    { id: "services", label: "خدمات مهاجرتی" },
    { id: "countries", label: "کشورهای هدف" },
    { id: "calculator", label: "محاسبه‌گر امتیاز" },
    { id: "tracker", label: "رهگیری آنلاین پرونده" },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    
    // Scroll to section in home, or simply switch view
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-300 text-right ${
      isDark 
        ? "bg-[#0A1628]/95 border-gray-800/60 shadow-lg shadow-[#000]/25" 
        : "bg-white/95 border-gray-100 shadow-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        
        {/* Left side: Telephone Consultation & Theme Toggle & Language selector */}
        <div className="flex items-center gap-3">
          {/* Theme Switch Button */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-lg transition-all border shrink-0 flex items-center justify-center ${
              isDark 
                ? "bg-[#1E3A5F]/60 text-[#C9A227] border-[#C9A227]/30 hover:bg-[#122540]" 
                : "bg-gray-100 text-[#0A1628] border-gray-200 hover:bg-gray-200"
            }`}
            title={isDark ? "تغییر به تم روشن" : "تغییر به تم تاریک"}
            aria-label="تغییر تم"
          >
            {isDark ? <Sun size={15} className="text-[#C9A227]" /> : <Moon size={15} />}
          </button>

          {/* Telephone Consultation CTA button (Desktop only) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:09138665345"
              className="flex items-center gap-1.5 bg-[#0A1628] hover:bg-[#1E3A5F] text-[#C9A227] border border-[#C9A227]/30 font-bold text-xs px-4 py-2 rounded-lg transition-all duration-300 shadow-md"
            >
              <Phone size={14} />
              <span>مشاوره تلفنی: ۰۹۱۳۸۶۶۵۳۴۵</span>
            </a>
            
            <div className={`flex items-center gap-1.5 text-xs font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              <Globe size={14} className="text-gray-400" />
              <span className="cursor-pointer hover:text-[#C9A227] font-bold text-[#C9A227]">FA</span>
              <span className="text-gray-300">|</span>
              <span className={`cursor-pointer hover:text-[#C9A227] ${isDark ? "text-gray-400" : "hover:text-[#0A1628]"}`}>EN</span>
              <span className="text-gray-300">|</span>
              <span className={`cursor-pointer hover:text-[#C9A227] ${isDark ? "text-gray-400" : "hover:text-[#0A1628]"}`}>DE</span>
            </div>
          </div>
        </div>

        {/* Navigation Items (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-bold">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`pb-1 border-b-2 transition-all ${
                activeTab === item.id
                  ? "border-[#C9A227] text-[#C9A227]"
                  : isDark
                    ? "border-transparent text-gray-200 hover:text-[#C9A227]"
                    : "border-transparent text-[#0A1628] hover:text-[#C9A227]"
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="#consultation-form"
            onClick={() => {
              const element = document.getElementById("consultation-form");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className={`pb-1 border-b-2 border-transparent transition-all ${
              isDark ? "text-gray-200 hover:text-[#C9A227]" : "text-[#0A1628] hover:text-[#C9A227]"
            }`}
          >
            مشاوره رایگان
          </a>
        </nav>

        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center justify-end gap-1 font-sans">
              <span className="text-[#C9A227]">افق وکالت</span>
              <span className={isDark ? "text-white" : "text-[#0A1628]"}>افق ویزا</span>
            </h1>
            <span className={`text-[10px] font-semibold block leading-none ${isDark ? "text-gray-400" : "text-gray-500"}`}>پورتال تخصصی مهاجرت قانونی اروپا</span>
          </div>
          <div className="bg-[#0A1628] text-[#C9A227] p-2 rounded-xl shadow-lg border border-[#C9A227]/30 flex items-center justify-center">
            <Compass size={20} className="animate-spin-slow text-[#C9A227]" />
          </div>
          
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-1 rounded-lg transition-all mr-2 ${
              isDark ? "text-white hover:bg-white/10" : "text-[#0A1628] hover:bg-gray-100"
            }`}
            title="منو"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className={`md:hidden border-t py-3 px-4 shadow-inner space-y-2.5 transition-colors duration-300 ${
          isDark ? "bg-[#0A1628] border-gray-800" : "bg-white border-gray-100"
        }`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-right py-2 text-xs font-semibold px-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? "bg-[#0A1628] text-[#C9A227] border border-[#C9A227]/30"
                  : isDark
                    ? "text-gray-200 hover:bg-white/10"
                    : "text-[#0A1628] hover:bg-gray-50"
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <a
            href="#consultation-form"
            onClick={() => {
              setIsOpen(false);
              const element = document.getElementById("consultation-form");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className={`block w-full text-right py-2 text-xs font-semibold px-3 rounded-lg transition-all ${
              isDark ? "text-gray-200 hover:bg-white/10" : "text-[#0A1628] hover:bg-gray-50"
            }`}
          >
            درخواست مشاوره رایگان
          </a>

          {/* Call to action inside mobile menu */}
          <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2 items-stretch">
            <a
              href="tel:09138665345"
              className="flex items-center justify-center gap-1 bg-[#C9A227] hover:bg-[#b08e22] text-[#0A1628] font-bold text-xs py-2.5 rounded-lg transition-colors"
            >
              <Phone size={12} />
              <span>تماس: ۰۹۱۳۸۶۶۵۳۴۵</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
