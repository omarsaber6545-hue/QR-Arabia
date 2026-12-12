import React, { useState } from 'react';
import { 
  X, 
  Zap, 
  Globe, 
  Lock, 
  Eye, 
  EyeOff, 
  Calendar, 
  Save, 
  Check, 
  AlertTriangle,
  Copy,
  ExternalLink,
  Shield
} from 'lucide-react';
import { QRCodeRecord, Language } from '../types/qr';
import { translations } from '../services/translations';

interface DynamicRedirectModalProps {
  code: QRCodeRecord;
  onClose: () => void;
  onSaveRedirect: (updatedData: {
    destinationUrl: string;
    isActive: boolean;
    isPasswordProtected: boolean;
    password?: string;
    expiryDate?: string;
  }) => void;
  lang: Language;
}

export const DynamicRedirectModal: React.FC<DynamicRedirectModalProps> = ({
  code,
  onClose,
  onSaveRedirect,
  lang
}) => {
  const t = translations[lang];
  const [destinationUrl, setDestinationUrl] = useState(code.destinationUrl || '');
  const [isActive, setIsActive] = useState(code.isActive);
  const [isPasswordProtected, setIsPasswordProtected] = useState(code.isPasswordProtected || false);
  const [password, setPassword] = useState(code.password || '');
  const [expiryDate, setExpiryDate] = useState(code.expiryDate || '');
  const [showPassword, setShowPassword] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app';
  const shortLink = `${origin}/#qr/${code.shortCode}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveRedirect({
      destinationUrl,
      isActive,
      isPasswordProtected,
      password: isPasswordProtected ? password : '',
      expiryDate: expiryDate || undefined
    });
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Zap className="w-3 h-3 fill-current" />
                <span>Dynamic Real-Time Routing</span>
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {lang === 'ar' ? 'إدارة وتغيير الرابط الديناميكي' : 'Manage Dynamic Redirect'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortlink Banner */}
        <div className="mt-5 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">{lang === 'ar' ? 'الرابط الدائم المطبوع' : 'Permanent Shortcode URL'}</span>
            <p className="text-xs font-mono font-bold text-emerald-400 truncate">{shortLink}</p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0 transition-colors"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mt-5">
          
          {/* Target Destination URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {lang === 'ar' ? 'الرابط الموجه إليه حالياً (الوجهة الجديدة)' : 'Target Destination URL'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-400">
                <Globe className="w-4 h-4" />
              </div>
              <input
                type="url"
                required
                value={destinationUrl}
                onChange={(e) => setDestinationUrl(e.target.value)}
                placeholder="https://yournewcampaign.com"
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {lang === 'ar' ? 'يمكنك تغيير هذا الرابط في أي وقت دون الحاجة لإعادة طباعة الكود إطلاقاً.' : 'You can update this destination anytime without reprinting the physical QR.'}
            </p>
          </div>

          {/* Active Status Switch */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-slate-800">
            <div>
              <span className="text-xs font-bold text-slate-200 block">{lang === 'ar' ? 'حالة الرابط' : 'Link Routing Status'}</span>
              <span className="text-[11px] text-slate-400">{isActive ? (lang === 'ar' ? 'نشط ويعمل بشكل طبيعي' : 'Active & Redirecting') : (lang === 'ar' ? 'معطل وموقوف مؤقتاً' : 'Paused / Inactive')}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                isActive ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {isActive ? t.active : t.paused}
            </button>
          </div>

          {/* Password Protection */}
          <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-slate-200">{t.passwordProtected}</span>
              </div>
              <input
                type="checkbox"
                checked={isPasswordProtected}
                onChange={(e) => setIsPasswordProtected(e.target.checked)}
                className="rounded text-emerald-500 bg-slate-800 border-slate-700"
              />
            </div>

            {isPasswordProtected && (
              <div className="relative pt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={lang === 'ar' ? 'أدخل كلمة مرور الحماية' : 'Enter access password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full ps-3.5 pe-10 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-emerald-500/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 end-0 pe-3 flex items-center text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>

          {/* Expiration Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">{lang === 'ar' ? 'تاريخ انتهاء الصلاحية (اختياري)' : 'Expiration Date (Optional)'}</label>
            <div className="relative">
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01]"
            >
              <Save className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حفظ التحديثات لحظياً' : 'Save Routing Changes Instantly'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
