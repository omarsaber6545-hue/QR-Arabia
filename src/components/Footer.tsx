import React from 'react';
import { 
  QrCode, 
  Heart, 
  ShieldCheck, 
  Globe2, 
  Zap, 
  Lock, 
  FileText, 
  Sparkles, 
  Layers
} from 'lucide-react';
import { Language } from '../types/qr';
import { translations } from '../services/translations';

interface FooterProps {
  lang: Language;
  onSelectType: (type: any) => void;
  onOpenPricing: () => void;
  onToggleLang: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onSelectType,
  onOpenPricing,
  onToggleLang
}) => {
  const t = translations[lang];

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-850 pt-16 pb-12 mt-20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
                <QrCode className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-white">
                  QR Arabia
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold -mt-1 tracking-wider uppercase">
                  {lang === 'ar' ? 'منصة الأكواد الذكية' : 'Enterprise QR Suite'}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {lang === 'ar' 
                ? 'المنصة العربية المتكاملة لصناعة وتصميم وتتبع رموز الاستجابة السريعة (QR Codes) الاحترافية بدقة متجهة فائقة وتوجيه ديناميكي مباشر بدون إعادة طباعة.'
                : 'The next-generation QR platform for businesses and creators. Generate, design, track, and dynamically update QR codes in real-time with vector fidelity.'}
            </p>

            {/* System Status Pill */}
            <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{lang === 'ar' ? 'جميع الخدمات تعمل بكفاءة 99.99%' : 'All Systems Operational (99.99%)'}</span>
            </div>
          </div>

          {/* Solutions Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'ar' ? 'أنواع الأكواد' : 'QR Solutions'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectType('website')} className="hover:text-emerald-400 transition-colors">
                  {lang === 'ar' ? 'روابط ومواقع إلكترونية' : 'Dynamic Websites'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectType('vcard')} className="hover:text-emerald-400 transition-colors">
                  {lang === 'ar' ? 'بطاقة عمل رقمية vCard' : 'Digital Business Cards'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectType('menu')} className="hover:text-emerald-400 transition-colors">
                  {lang === 'ar' ? 'قوائم المطاعم والمقاهي' : 'Restaurant Menus'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectType('pdf')} className="hover:text-emerald-400 transition-colors">
                  {lang === 'ar' ? 'ملفات ومستندات PDF' : 'PDF Documents'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectType('wifi')} className="hover:text-emerald-400 transition-colors">
                  {lang === 'ar' ? 'شبكات الواي فاي Wi-Fi' : 'Wi-Fi Networks'}
                </button>
              </li>
            </ul>
          </div>

          {/* Features Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'ar' ? 'الميزات والتقنيات' : 'Features'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-400 hover:text-slate-300">
                  {lang === 'ar' ? 'تصدير متجه SVG & PDF & EPS' : 'Vector Exports (SVG, EPS)'}
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-slate-300">
                  {lang === 'ar' ? 'تحليلات جغرافية وتتبع فوري' : 'Real-time Analytics'}
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-slate-300">
                  {lang === 'ar' ? 'حماية الروابط بكلمة سر' : 'Password Protection'}
                </span>
              </li>
              <li>
                <button onClick={onOpenPricing} className="text-emerald-400 hover:text-emerald-300 font-semibold">
                  {lang === 'ar' ? 'خطط وباقات الأسعار' : 'Pricing & Plans'}
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Region Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'ar' ? 'الأمان والخصوصية' : 'Security & Trust'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'ar' ? 'مشفر بتشفير 256-bit SSL' : '256-bit SSL Encrypted'}</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <Lock className="w-3.5 h-3.5 text-teal-400" />
                <span>{lang === 'ar' ? 'متوافق مع معايير الخصوصية' : 'GDPR & Privacy Compliant'}</span>
              </li>
              <li className="pt-2">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                  <span className="block font-bold text-white mb-0.5">🇸🇦 صنع بكل فخر</span>
                  <span>{lang === 'ar' ? 'بأعلى المعايير العالمية لخدمة رواد الأعمال' : 'Built for modern global creators'}</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 text-center sm:text-start">
            © {new Date().getFullYear()} QR Arabia. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <span className="text-slate-700">•</span>
            <span className="text-slate-500">v2.5.0 Production Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
