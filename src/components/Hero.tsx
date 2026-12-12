import React from 'react';
import { 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  ArrowRight, 
  ArrowLeft,
  FileCheck,
  Globe2,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../types/qr';

interface HeroProps {
  lang: Language;
  onGetStarted?: () => void;
  onExploreTemplates?: () => void;
  onStartCreating?: () => void;
  onOpenDashboard?: () => void;
  totalQRsGenerated?: number;
}

export const Hero: React.FC<HeroProps> = ({ 
  lang, 
  onGetStarted, 
  onExploreTemplates,
  onStartCreating,
  onOpenDashboard,
  totalQRsGenerated = 12580
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const handleStart = () => {
    if (onStartCreating) onStartCreating();
    else if (onGetStarted) onGetStarted();
    else {
      const el = document.getElementById('qr-type-selector-stage');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTemplatesOrDashboard = () => {
    if (onOpenDashboard) onOpenDashboard();
    else if (onExploreTemplates) onExploreTemplates();
    else {
      const el = document.getElementById('qr-type-selector-stage');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative overflow-hidden pt-8 pb-10 sm:py-14 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950">
      
      {/* Background Subtle Gradient Glows */}
      <div className="absolute -top-24 start-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 end-10 w-[400px] h-[250px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-5 backdrop-blur-md animate-in fade-in duration-500">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>
              {isAr ? 'المنصة الرائدة لإنشاء وإدارة رموز QR في الشرق الأوسط' : 'The #1 Enterprise Dynamic QR Platform for MENA'}
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.2] mb-6">
            {isAr ? (
              <>
                أنشئ وخصّص وتتبّع{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  أكواد QR الذكية
                </span>{' '}
                بأعلى معايير الجودة العالمية
              </>
            ) : (
              <>
                Create, Customize & Track{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Dynamic QR Codes
                </span>{' '}
                with Enterprise Precision
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed mb-8 max-w-2xl">
            {isAr ? (
              'حوّل أي رابط، ملف PDF، بطاقة عمل vCard، قائمة طعام، أو شبكة Wi-Fi إلى رمز QR تفاعلي مخصص بألوانك وشعارك مع إمكانية التعديل والتتبع اللحظي والتصدير بصيغ Vector (SVG, PDF, EPS).'
            ) : (
              'Turn URLs, PDF files, vCards, restaurant menus, and Wi-Fi networks into branded dynamic QR codes with live analytics, editable destinations, and vector print-ready exports.'
            )}
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 w-full sm:w-auto mb-10">
            <button
              onClick={handleStart}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{isAr ? 'ابدأ الآن مجاناً' : 'Create Free QR Now'}</span>
              <ArrowIcon className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={handleTemplatesOrDashboard}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-100 font-semibold text-sm sm:text-base border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{isAr ? `إدارة الأكواد (${totalQRsGenerated.toLocaleString()})` : `Dashboard (${totalQRsGenerated.toLocaleString()})`}</span>
            </button>
          </div>

          {/* 4 Core Value Pillars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full text-start">
            
            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2.5">
                <Zap className="w-4 h-4" />
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                {isAr ? 'رموز ديناميكية ذكية' : '100% Dynamic Codes'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                {isAr ? 'عدّل الرابط أو المحتوى في أي وقت دون إعادة الطباعة.' : 'Edit URL destination anytime without re-printing.'}
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2.5">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                {isAr ? 'إحصائيات مسح لحظية' : 'Live Geo Analytics'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                {isAr ? 'تتبع عدد المسحات والدول والمدن ونوع الجهاز.' : 'Track scan counts, countries, cities, and OS.'}
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-2.5">
                <FileCheck className="w-4 h-4" />
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                {isAr ? 'تصدير Vector للطباعة' : 'Vector Print Ready'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                {isAr ? 'تصدير بدقة غير محدودة بصيغ SVG وPDF وEPS وPNG 4K.' : 'Export crisp infinite vector SVG, PDF, EPS & 4K PNG.'}
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                {isAr ? 'حماية وكلمات مرور' : 'Password & Expiry'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                {isAr ? 'احمِ الرمز برمز سري وحدد تاريخ ووقت لانتهاء الصلاحية.' : 'Protect with passcode and set automatic expiration dates.'}
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
