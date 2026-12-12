import React, { useRef } from 'react';
import { 
  Globe, 
  Upload, 
  FileText, 
  Wifi, 
  Eye, 
  EyeOff, 
  Phone, 
  Mail, 
  MapPin, 
  User, 
  Briefcase, 
  Building2, 
  Plus, 
  Trash2, 
  Sparkles,
  Lock,
  Calendar,
  DollarSign,
  Utensils,
  Share2,
  ExternalLink,
  MessageSquare,
  QrCode,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { 
  QRType, 
  QRFormPayload, 
  Language, 
  VCardData, 
  WiFiData, 
  WhatsAppData, 
  EmailData, 
  LocationData, 
  CryptoData, 
  PayPalData, 
  EventData,
  MenuItem,
  BioLinkItem
} from '../../types/qr';
import { translations } from '../../services/translations';

interface QRFormFieldsProps {
  type: QRType;
  payload: QRFormPayload;
  onChangePayload: (updater: (prev: QRFormPayload) => QRFormPayload) => void;
  lang: Language;
  isDynamic: boolean;
  onToggleDynamic: (enabled: boolean) => void;
  onGenerateQR?: () => void;
  isGenerating?: boolean;
}

export const QRFormFields: React.FC<QRFormFieldsProps> = ({
  type,
  payload,
  onChangePayload,
  lang,
  isDynamic,
  onToggleDynamic,
  onGenerateQR,
  isGenerating = false
}) => {
  const t = translations[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const fileSizeFormatted = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      
      onChangePayload((prev) => ({
        ...prev,
        file: {
          fileName: file.name,
          fileSize: fileSizeFormatted,
          fileType: file.type,
          fileDataUrl: dataUrl,
          downloadUrl: `https://qrarabia.app/files/${file.name}`,
          description: `Uploaded file: ${file.name}`
        }
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic QR Toggle Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-teal-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">
                {lang === 'ar' ? 'تفعيل رمز الاستجابة الديناميكي (Dynamic QR)' : 'Dynamic Trackable QR'}
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
              {t.dynamicQrNote}
            </p>
          </div>
        </div>

        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={isDynamic}
            onChange={(e) => onToggleDynamic(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
        </label>
      </div>

      {/* 1. Website & Dynamic URL */}
      {(type === 'website' || type === 'dynamic_url') && (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-semibold text-slate-300">
                {lang === 'ar' ? 'رابط الموقع أو الصفحة (URL)' : 'Website or Page URL'}
              </label>
              {payload.websiteUrl && (
                <span className="text-[11px] text-emerald-400 font-medium">
                  {lang === 'ar' ? '✓ الرابط نشط وجاهز للترميز' : '✓ Ready for encoding'}
                </span>
              )}
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-400">
                <Globe className="w-4 h-4 text-emerald-400" />
              </div>
              <input
                type="url"
                placeholder="https://example.com"
                value={payload.websiteUrl || ''}
                onChange={(e) => onChangePayload(prev => ({ ...prev, websiteUrl: e.target.value }))}
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
              />
            </div>

            {/* Quick Test Presets */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 text-[11px]">
                {lang === 'ar' ? 'روابط سريعة للتجربة:' : 'Quick Presets:'}
              </span>
              {[
                { label: 'Google', url: 'https://google.com' },
                { label: 'YouTube', url: 'https://youtube.com' },
                { label: 'WhatsApp', url: 'https://wa.me/201000000000' },
                { label: 'Instagram', url: 'https://instagram.com' }
              ].map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangePayload(prev => ({ ...prev, websiteUrl: preset.url }))}
                  className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. File Uploads (PDF, Word, Excel, PowerPoint, ZIP, Image, Audio, Video) */}
      {['pdf', 'word', 'excel', 'powerpoint', 'zip', 'image', 'audio', 'video'].includes(type) && (
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {lang === 'ar' ? `رفع ملف ${type.toUpperCase()}` : `Upload ${type.toUpperCase()} Document`}
          </label>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept={
              type === 'pdf' ? '.pdf' :
              type === 'word' ? '.doc,.docx' :
              type === 'excel' ? '.xls,.xlsx,.csv' :
              type === 'powerpoint' ? '.ppt,.pptx' :
              type === 'zip' ? '.zip,.rar,.7z' :
              type === 'image' ? 'image/*' :
              type === 'audio' ? 'audio/*' :
              'video/*'
            }
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-2xl p-6 sm:p-8 text-center cursor-pointer bg-slate-900/40 hover:bg-slate-900/80 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-white mb-1">
              {payload.file?.fileName || (lang === 'ar' ? 'انقر لاختيار ملف أو اسحبه إلى هنا' : 'Click to browse or drop file here')}
            </p>
            <p className="text-xs text-slate-400">
              {payload.file?.fileSize ? `${payload.file.fileSize} • جاهز للتوليد` : (lang === 'ar' ? 'الحد الأقصى للملف: 50 ميجابايت' : 'Maximum file size: 50MB')}
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {lang === 'ar' ? 'أو أدخل رابط تنزيل مباشر خارجي' : 'Or enter direct public download link'}
            </label>
            <input
              type="url"
              placeholder="https://example.com/files/document.pdf"
              value={payload.file?.downloadUrl || ''}
              onChange={(e) => onChangePayload(prev => ({
                ...prev,
                file: {
                  ...(prev.file || { fileName: 'document', fileSize: '1MB', fileType: 'pdf' }),
                  downloadUrl: e.target.value
                }
              }))}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 3. vCard Digital Business Card */}
      {type === 'vcard' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'الاسم الأول' : 'First Name'}</label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'محمد' : 'Mohammed'}
                value={payload.vcard?.firstName || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), firstName: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم العائلة' : 'Last Name'}</label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'العتيبي' : 'Al-Otaibi'}
                value={payload.vcard?.lastName || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), lastName: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'الشركة / المؤسسة' : 'Company / Org'}</label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'شركة الابتكار الرقمي' : 'Digital Horizon Inc.'}
                value={payload.vcard?.organization || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), organization: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'المسمى الوظيفي' : 'Job Title'}</label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'المدير التنفيذي' : 'Chief Executive Officer'}
                value={payload.vcard?.jobTitle || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), jobTitle: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'الجوال (مباشر)' : 'Mobile Phone'}</label>
              <input
                type="tel"
                placeholder="+966 50 000 0000"
                value={payload.vcard?.mobilePhone || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), mobilePhone: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
              <input
                type="email"
                placeholder="contact@company.com"
                value={payload.vcard?.email || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), email: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'الموقع الإلكتروني' : 'Website'}</label>
              <input
                type="url"
                placeholder="https://company.com"
                value={payload.vcard?.website || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), website: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'المدينة والدولة' : 'City & Country'}</label>
              <input
                type="text"
                placeholder={lang === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia'}
                value={payload.vcard?.city || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, vcard: { ...(prev.vcard || defaultVCard), city: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. Wi-Fi Configuration */}
      {type === 'wifi' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم الشبكة (SSID)' : 'Network Name (SSID)'}</label>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-400">
                <Wifi className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Home_WiFi_5G"
                value={payload.wifi?.ssid || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, wifi: { ...(prev.wifi || defaultWiFi), ssid: val } }));
                }}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'كلمة المرور' : 'Password'}</label>
              <input
                type="text"
                placeholder="********"
                value={payload.wifi?.password || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, wifi: { ...(prev.wifi || defaultWiFi), password: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'نوع التشفير' : 'Encryption'}</label>
              <select
                value={payload.wifi?.encryption || 'WPA'}
                onChange={(e) => {
                  const val = e.target.value as any;
                  onChangePayload(prev => ({ ...prev, wifi: { ...(prev.wifi || defaultWiFi), encryption: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="WPA">WPA / WPA2 (Default)</option>
                <option value="WPA3">WPA3 (Modern Ultra-Secure)</option>
                <option value="WEP">WEP (Legacy)</option>
                <option value="nopass">None (Open Network)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="hidden-wifi"
              checked={payload.wifi?.hidden || false}
              onChange={(e) => {
                const val = e.target.checked;
                onChangePayload(prev => ({ ...prev, wifi: { ...(prev.wifi || defaultWiFi), hidden: val } }));
              }}
              className="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500"
            />
            <label htmlFor="hidden-wifi" className="text-xs text-slate-300 cursor-pointer">
              {lang === 'ar' ? 'هذه الشبكة مخفية (Hidden SSID)' : 'Hidden Network (SSID is hidden)'}
            </label>
          </div>
        </div>
      )}

      {/* 5. WhatsApp Direct Chat */}
      {type === 'whatsapp' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'مفتاح الدولة' : 'Country Code'}</label>
              <input
                type="text"
                placeholder="+966"
                value={payload.whatsapp?.countryCode || '+966'}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, whatsapp: { ...(prev.whatsapp || defaultWhatsApp), countryCode: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رقم الهاتف (بدون الصفر الأول)' : 'Phone Number'}</label>
              <input
                type="tel"
                placeholder="501234567"
                value={payload.whatsapp?.phone || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, whatsapp: { ...(prev.whatsapp || defaultWhatsApp), phone: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {lang === 'ar' ? 'الرسالة الجاهزة التلقائية (اختياري)' : 'Pre-filled Welcome Message (Optional)'}
            </label>
            <textarea
              rows={3}
              placeholder={lang === 'ar' ? 'مرحباً، أود الاستفسار عن تفاصيل الحجز أو الشراء...' : 'Hello! I am inquiring about your services...'}
              value={payload.whatsapp?.message || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, whatsapp: { ...(prev.whatsapp || defaultWhatsApp), message: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 6. Telegram Channel / Profile */}
      {type === 'telegram' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            {lang === 'ar' ? 'اسم المستخدم أو رابط القناة' : 'Telegram Username or Channel Link'}
          </label>
          <input
            type="text"
            placeholder="@channel_name or https://t.me/username"
            value={payload.telegram?.usernameOrLink || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, telegram: { usernameOrLink: e.target.value } }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {/* 7. Email Message */}
      {type === 'email' && (
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'البريد الإلكتروني المستلم' : 'Recipient Email'}</label>
            <input
              type="email"
              placeholder="contact@business.com"
              value={payload.email?.email || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, email: { ...(prev.email || defaultEmail), email: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'عنوان الرسالة' : 'Subject'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'طلب عرض أسعار' : 'Request for Quotation'}
              value={payload.email?.subject || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, email: { ...(prev.email || defaultEmail), subject: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'نص الرسالة' : 'Message Body'}</label>
            <textarea
              rows={3}
              placeholder={lang === 'ar' ? 'أود الاستفسار بخصوص...' : 'I would like to inquire about...'}
              value={payload.email?.body || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, email: { ...(prev.email || defaultEmail), body: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 8. Phone & SMS */}
      {type === 'phone' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رقم الهاتف للاتصال المباشر' : 'Phone Number for Instant Call'}</label>
          <input
            type="tel"
            placeholder="+966 50 123 4567"
            value={payload.phone?.phone || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, phone: { phone: e.target.value } }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'sms' && (
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
            <input
              type="tel"
              placeholder="+966 50 123 4567"
              value={payload.sms?.phone || ''}
              onChange={(e) => onChangePayload(prev => ({ ...prev, sms: { ...(prev.sms || { phone: '', message: '' }), phone: e.target.value } }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'نص الرسالة SMS' : 'SMS Message Content'}</label>
            <textarea
              rows={2}
              placeholder={lang === 'ar' ? 'رمز التفعيل أو نص الرسالة...' : 'Verification or SMS text...'}
              value={payload.sms?.message || ''}
              onChange={(e) => onChangePayload(prev => ({ ...prev, sms: { ...(prev.sms || { phone: '', message: '' }), message: e.target.value } }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 9. Location & Google Maps */}
      {type === 'location' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'خط العرض (Latitude)' : 'Latitude'}</label>
              <input
                type="text"
                placeholder="24.7136"
                value={payload.location?.latitude || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, location: { ...(prev.location || defaultLocation), latitude: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'خط الطول (Longitude)' : 'Longitude'}</label>
              <input
                type="text"
                placeholder="46.6753"
                value={payload.location?.longitude || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, location: { ...(prev.location || defaultLocation), longitude: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم المكان أو العنوان في خرائط جوجل' : 'Place Name or Maps Search Query'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'برج المملكة، الرياض' : 'Kingdom Centre, Riyadh'}
              value={payload.location?.placeName || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, location: { ...(prev.location || defaultLocation), placeName: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 10. Social Platforms (YouTube, Instagram, TikTok, LinkedIn, Facebook, Discord) */}
      {type === 'youtube' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">YouTube Video or Channel URL</label>
          <input
            type="url"
            placeholder="https://youtube.com/watch?v=..."
            value={payload.youtubeUrl || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, youtubeUrl: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'instagram' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم المستخدم في إنستغرام أو رابط المنشور' : 'Instagram Username or Post URL'}</label>
          <input
            type="text"
            placeholder="@your_brand"
            value={payload.instagramUsername || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, instagramUsername: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'tiktok' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم المستخدم في تيك توك' : 'TikTok Username'}</label>
          <input
            type="text"
            placeholder="@creator_handle"
            value={payload.tiktokUsername || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, tiktokUsername: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'linkedin' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رابط الحساب أو صفحة الشركة في لينكد إن' : 'LinkedIn Profile or Company Page URL'}</label>
          <input
            type="url"
            placeholder="https://linkedin.com/in/username"
            value={payload.linkedinUrl || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, linkedinUrl: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'facebook' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رابط الصفحة أو الملف الشخصي في فيسبوك' : 'Facebook Page or Profile URL'}</label>
          <input
            type="url"
            placeholder="https://facebook.com/page"
            value={payload.facebookUrl || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, facebookUrl: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {type === 'discord' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'رابط دعوة سيرفر الديسكورد' : 'Discord Server Invite Link'}</label>
          <input
            type="url"
            placeholder="https://discord.gg/inviteCode"
            value={payload.discordInvite || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, discordInvite: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {/* 11. Crypto Wallet */}
      {type === 'crypto' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'العملة الرقمية' : 'Cryptocurrency'}</label>
              <select
                value={payload.crypto?.currency || 'BTC'}
                onChange={(e) => {
                  const val = e.target.value as any;
                  onChangePayload(prev => ({ ...prev, crypto: { ...(prev.crypto || defaultCrypto), currency: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="BTC">Bitcoin (BTC)</option>
                <option value="ETH">Ethereum (ETH)</option>
                <option value="SOL">Solana (SOL)</option>
                <option value="USDT_TRC20">USDT (TRC20 - Tron)</option>
                <option value="USDT_ERC20">USDT (ERC20 - Ethereum)</option>
                <option value="BNB">Binance (BNB)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'عنوان المحفظة (Public Address)' : 'Wallet Address'}</label>
              <input
                type="text"
                placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                value={payload.crypto?.address || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, crypto: { ...(prev.crypto || defaultCrypto), address: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'المبلغ المطلوب (اختياري)' : 'Requested Amount (Optional)'}</label>
            <input
              type="text"
              placeholder="0.05"
              value={payload.crypto?.amount || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, crypto: { ...(prev.crypto || defaultCrypto), amount: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 12. PayPal Payment */}
      {type === 'paypal' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم المستخدم في PayPal أو البريد' : 'PayPal Username or Email'}</label>
              <input
                type="text"
                placeholder="username"
                value={payload.paypal?.usernameOrEmail || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, paypal: { ...(prev.paypal || defaultPayPal), usernameOrEmail: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'المبلغ والعملة' : 'Amount (USD)'}</label>
              <input
                type="number"
                placeholder="25.00"
                value={payload.paypal?.amount || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, paypal: { ...(prev.paypal || defaultPayPal), amount: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* 13. Event / Calendar */}
      {type === 'event' && (
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'عنوان الفعالية / الحدث' : 'Event Title'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'مؤتمر التقنية والذكاء الاصطناعي' : 'Tech & AI Summit 2026'}
              value={payload.event?.title || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, event: { ...(prev.event || defaultEvent), title: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'تاريخ البدء' : 'Start Date'}</label>
              <input
                type="date"
                value={payload.event?.startDate || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, event: { ...(prev.event || defaultEvent), startDate: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'وقت البدء' : 'Start Time'}</label>
              <input
                type="time"
                value={payload.event?.startTime || '09:00'}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangePayload(prev => ({ ...prev, event: { ...(prev.event || defaultEvent), startTime: val } }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'موقع الفعالية أو الرابط' : 'Event Location or Venue'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'مركز المؤتمرات والمعارض، الرياض' : 'Riyadh International Exhibition Center'}
              value={payload.event?.location || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, event: { ...(prev.event || defaultEvent), location: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* 14. Plain Text */}
      {type === 'text' && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'النص المطلوب تشفيره' : 'Plain Text or Note'}</label>
          <textarea
            rows={4}
            placeholder={lang === 'ar' ? 'أدخل أي نص أو ملاحظة أو كود سري هنا...' : 'Enter your text or secret note here...'}
            value={payload.plainText || ''}
            onChange={(e) => onChangePayload(prev => ({ ...prev, plainText: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      {/* 15. Restaurant Digital Menu Builder */}
      {type === 'menu' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم المطعم أو المقهى' : 'Restaurant / Cafe Name'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'مطعم شاورما النخيل' : 'Al-Nakheel Grill & Cafe'}
              value={payload.menu?.restaurantName || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, menu: { ...(prev.menu || defaultMenu), restaurantName: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{lang === 'ar' ? 'أصناف القائمة المميزة' : 'Featured Menu Items'}</span>
              <button
                type="button"
                onClick={() => {
                  const newItem: MenuItem = {
                    id: String(Date.now()),
                    name: lang === 'ar' ? 'طبق جديد' : 'New Item',
                    price: '45',
                    category: 'الأطباق الرئيسية',
                    description: lang === 'ar' ? 'وصف الصنف والمكونات الطازجة' : 'Fresh ingredients description'
                  };
                  onChangePayload(prev => ({
                    ...prev,
                    menu: {
                      ...(prev.menu || defaultMenu),
                      items: [...(prev.menu?.items || []), newItem]
                    }
                  }));
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إضافة صنف' : 'Add Item'}</span>
              </button>
            </div>

            {(payload.menu?.items || defaultMenu.items).map((item, idx) => (
              <div key={item.id || idx} className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{item.name} • {item.price} {payload.menu?.currency || 'SAR'}</p>
                  <p className="text-[11px] text-slate-400 truncate">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onChangePayload(prev => ({
                      ...prev,
                      menu: {
                        ...(prev.menu || defaultMenu),
                        items: (prev.menu?.items || defaultMenu.items).filter((_, i) => i !== idx)
                      }
                    }));
                  }}
                  className="p-1 text-rose-400 hover:text-rose-300 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 16. Bio Link / Link-in-Bio */}
      {type === 'bio_link' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اسم الملف أو العلامة' : 'Profile / Brand Name'}</label>
            <input
              type="text"
              placeholder={lang === 'ar' ? 'سلطان ديجيتال' : 'Sultan Digital'}
              value={payload.bioLink?.name || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, bioLink: { ...(prev.bioLink || defaultBioLink), name: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'نبذة تعريفية سريعة' : 'Short Bio'}</label>
            <textarea
              rows={2}
              placeholder={lang === 'ar' ? 'صانع محتوى تقني ومهندس حلول سحابية...' : 'Tech Creator & Cloud Architect...'}
              value={payload.bioLink?.bio || ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangePayload(prev => ({ ...prev, bioLink: { ...(prev.bioLink || defaultBioLink), bio: val } }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      )}

      {/* Primary Action: Generate / Update QR Button */}
      {onGenerateQR && (
        <div className="pt-4 border-t border-slate-800/80">
          <button
            type="button"
            onClick={onGenerateQR}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 group"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-950/15 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <QrCode className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <span>
              {isGenerating 
                ? (lang === 'ar' ? 'جاري إنشاء وتوليد الكود...' : 'Generating QR Code...') 
                : (lang === 'ar' ? 'إنشاء وتوليد رمز QR الآن ⚡' : 'Generate QR Code Now ⚡')}
            </span>
            {lang === 'ar' ? (
              <ArrowLeft className="w-5 h-5 text-slate-950 group-hover:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-5 h-5 text-slate-950 group-hover:translate-x-1 transition-transform" />
            )}
          </button>
        </div>
      )}

    </div>
  );
};

// Default objects for clean fallbacks
const defaultVCard: VCardData = {
  firstName: '', lastName: '', organization: '', jobTitle: '',
  mobilePhone: '', workPhone: '', email: '', website: '',
  street: '', city: '', state: '', zipCode: '', country: '', note: ''
};

const defaultWiFi: WiFiData = {
  ssid: '', password: '', encryption: 'WPA', hidden: false
};

const defaultWhatsApp: WhatsAppData = {
  countryCode: '+966', phone: '', message: ''
};

const defaultEmail: EmailData = {
  email: '', subject: '', body: ''
};

const defaultLocation: LocationData = {
  latitude: '', longitude: '', placeName: '', query: ''
};

const defaultCrypto: CryptoData = {
  currency: 'BTC', address: '', amount: '', memo: ''
};

const defaultPayPal: PayPalData = {
  usernameOrEmail: '', amount: '', currency: 'USD', itemDescription: '', paymentType: 'pay'
};

const defaultEvent: EventData = {
  title: '', location: '', startDate: '', startTime: '10:00', endDate: '', endTime: '12:00', description: '', url: ''
};

const defaultMenu = {
  restaurantName: 'مطعم النخيل التراثي',
  currency: 'SAR',
  categories: ['الأطباق الرئيسية', 'المشروبات'],
  items: [
    { id: '1', name: 'كبسة لحم نعيمي فاخر', price: '75', category: 'الأطباق الرئيسية', description: 'أرز بسمتي معتق مع بهارات نجدية أصيلة' },
    { id: '2', name: 'قهوة سعودية بالهيل والزعفران', price: '25', category: 'المشروبات', description: 'دلة قهوة أصيلة تقدم مع التمر والسكاكر' }
  ]
};

const defaultBioLink = {
  name: 'سلطان ديجيتال',
  bio: 'صانع محتوى تقني ومهندس حلول سحابية',
  theme: 'emerald' as const,
  links: [
    { id: '1', title: 'موقعي الرسمي', url: 'https://sultan.sa', icon: 'Globe' },
    { id: '2', title: 'قناتي في يوتيوب', url: 'https://youtube.com', icon: 'Youtube' }
  ]
};
