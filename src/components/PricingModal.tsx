import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Sparkles, 
  Zap, 
  Crown, 
  ShieldCheck, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { Language } from '../types/qr';
import { translations } from '../services/translations';

interface PricingModalProps {
  onClose: () => void;
  onSelectPlan: (planName: string) => void;
  lang: Language;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  onClose,
  onSelectPlan,
  lang
}) => {
  const t = translations[lang];
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const [currency, setCurrency] = useState<'SAR' | 'USD'>('SAR');

  const plans = [
    {
      id: 'free',
      name: t.freePlan,
      desc: lang === 'ar' ? 'للأفراد والمشاريع الصغيرة لتجربة الميزات الأساسية' : 'For individuals and small personal projects',
      priceSARMonthly: 0,
      priceSARYearly: 0,
      priceUSDMonthly: 0,
      priceUSDYearly: 0,
      badge: undefined,
      features: [
        lang === 'ar' ? 'توليد غير محدود لجميع الأكواد الثابتة (35+ نوع)' : 'Unlimited Static QR Generation (35+ types)',
        lang === 'ar' ? 'تصدير بصيغة PNG و JPG عالية الدقة' : 'High Resolution PNG & JPG Export',
        lang === 'ar' ? 'تخصيص الألوان وإطارات الهوية الأساسية' : 'Custom Colors and basic frames',
        lang === 'ar' ? '3 أكواد ديناميكية مجانية' : '3 Free Dynamic QR Codes',
        lang === 'ar' ? '500 مسحة شهرية متبوعة' : '500 Tracked Scans / month',
      ],
      isPopular: false,
      cta: lang === 'ar' ? 'الخطة الحالية' : 'Current Plan',
    },
    {
      id: 'pro',
      name: t.proPlan,
      desc: lang === 'ar' ? 'للشركات والمحترفين الذين يحتاجون لتحكم ديناميكي كامل وتتبع جغرافي' : 'For growing businesses, creators and marketing teams',
      priceSARMonthly: 59,
      priceSARYearly: 45,
      priceUSDMonthly: 15,
      priceUSDYearly: 12,
      badge: lang === 'ar' ? 'الأكثر طلباً ⭐' : 'Most Popular ⭐',
      features: [
        lang === 'ar' ? 'كل ميزات الخطة المجانية' : 'Everything in Free Plan',
        lang === 'ar' ? 'أكواد ديناميكية غير محدودة قابلة للتعديل مدى الحياة' : 'Unlimited Dynamic Trackable QRs with Lifetime Edits',
        lang === 'ar' ? 'تصدير بأعلى دقة متجهة: SVG, PDF, EPS للطباعة' : 'Vector Exports: SVG, PDF, Print-Ready EPS',
        lang === 'ar' ? 'تتبع جغرافي متقدم ولحظي (الدول، المدن، الأجهزة)' : 'Real-Time Geo Analytics (Country, City, Device, OS)',
        lang === 'ar' ? 'حماية الروابط بكلمات مرور وتواريخ انتهاء الصلاحية' : 'Password Protection & Expiry Date scheduling',
        lang === 'ar' ? 'إزالة العلامة المائية وتخصيص الشعار بدقة متناهية' : 'Custom Logos with advanced shape masking',
        lang === 'ar' ? 'دعم فني مخصص على مدار الساعة' : '24/7 Priority Support',
      ],
      isPopular: true,
      cta: lang === 'ar' ? 'الترقية إلى باقة PRO الآن' : 'Upgrade to Pro',
    },
    {
      id: 'enterprise',
      name: t.enterprisePlan,
      desc: lang === 'ar' ? 'للمؤسسات والوكالات الكبرى مع دعم الـ API وتكامل مخصص' : 'For large enterprises, agencies with API integrations',
      priceSARMonthly: 199,
      priceSARYearly: 159,
      priceUSDMonthly: 49,
      priceUSDYearly: 39,
      badge: lang === 'ar' ? 'حلول مؤسسية' : 'Enterprise Scale',
      features: [
        lang === 'ar' ? 'كل ميزات باقة المحترفين PRO' : 'Everything in Pro Plan',
        lang === 'ar' ? 'دعم واجهة برمجة التطبيقات (REST API) للتوليد الآلي' : 'Full REST API access for automated generation',
        lang === 'ar' ? 'نطاق مخصص للروابط (Custom Domain CNAME)' : 'Custom Short Domain (CNAME / White-label)',
        lang === 'ar' ? 'فريق عمل متعدد المستخدمين وصلاحيات متقدمة' : 'Multi-seat Team Management & Roles',
        lang === 'ar' ? 'توليد جماعي بملفات Excel و CSV (Bulk QR)' : 'Bulk Generation from Excel/CSV (10,000+ codes)',
        lang === 'ar' ? 'اتفاقية مستوى الخدمة 99.99% SLA' : 'Enterprise 99.99% SLA & Dedicated Manager',
      ],
      isPopular: false,
      cta: lang === 'ar' ? 'التواصل مع قسم المؤسسات' : 'Contact Enterprise',
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl my-8 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 end-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'باقات مرنة تناسب جميع الأنشطة' : 'Transparent, Scalable Pricing'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2.5">
            {t.pricingPlans}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {lang === 'ar' ? 'اختر الخطة المناسبة لنمو أعمالك مع إمكانية الترقية أو الإلغاء في أي وقت بدون عقود ملزمة.' : 'Choose the best plan to power your brand. Upgrade or cancel anytime.'}
          </p>

          {/* Billing Switch & Currency Switch */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            
            {/* Monthly / Yearly Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  billingPeriod === 'monthly' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.monthly}
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  billingPeriod === 'yearly' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{t.yearly}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-slate-950 text-emerald-400 font-extrabold">
                  {t.save20}
                </span>
              </button>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center p-1 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs font-bold">
              <button
                onClick={() => setCurrency('SAR')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  currency === 'SAR' ? 'bg-slate-700 text-white' : 'text-slate-400'
                }`}
              >
                🇸🇦 SAR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  currency === 'USD' ? 'bg-slate-700 text-white' : 'text-slate-400'
                }`}
              >
                🇺🇸 USD
              </button>
            </div>

          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const price = currency === 'SAR' 
              ? (billingPeriod === 'yearly' ? plan.priceSARYearly : plan.priceSARMonthly)
              : (billingPeriod === 'yearly' ? plan.priceUSDYearly : plan.priceUSDMonthly);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all ${
                  plan.isPopular
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-emerald-500/80 shadow-2xl shadow-emerald-950/50 scale-[1.02]'
                    : 'bg-slate-900/60 border border-slate-800'
                }`}
              >
                {/* Popular Pill */}
                {plan.badge && (
                  <div className="absolute -top-3.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 px-3.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-[11px] shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-white mb-1.5">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mb-6 leading-relaxed min-h-[36px]">{plan.desc}</p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">
                      {price === 0 ? (lang === 'ar' ? 'مجاناً' : 'Free') : price}
                    </span>
                    {price > 0 && (
                      <span className="text-xs font-semibold text-slate-400">
                        {currency} / {t.perMonth}
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8 pt-4 border-t border-slate-800">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-xs transition-all shadow-lg ${
                    plan.isPopular
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/25'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Security & Guarantee Footer */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'ar' ? 'دفع آمن ومشفر بنسبة 100% عبر Stripe' : '100% Secure SSL Payment via Stripe'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-teal-400" />
            <span>{lang === 'ar' ? 'تفعيل فوري لجميع ميزات الحساب' : 'Instant Account Upgrade'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-cyan-400" />
            <span>{lang === 'ar' ? 'ضمان استرداد الأموال خلال 14 يوماً' : '14-Day Money Back Guarantee'}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
