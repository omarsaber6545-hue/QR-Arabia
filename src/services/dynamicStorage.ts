/**
 * QR Arabia - Dynamic Storage, Analytics & Preset Templates Service
 */
import { QRCodeRecord, QRDesignConfig, ScanRecord, TemplatePreset, UserProfile } from '../types/qr';

const STORAGE_KEY = 'qrarabia_saved_codes_v2';
const USER_KEY = 'qrarabia_user_profile_v2';

export const DEFAULT_DESIGN_CONFIG: QRDesignConfig = {
  fgColor: '#0f172a',
  gradientType: 'none',
  gradientColor2: '#2563eb',
  gradientAngle: 45,
  bgColor: '#ffffff',
  bgTransparent: false,
  bgGradient: false,
  bgGradientColor2: '#f8fafc',
  dotPattern: 'rounded',
  cornerSquareType: 'extra-rounded',
  cornerSquareColor: '#0f172a',
  useCustomCornerSquareColor: false,
  cornerDotType: 'dot',
  cornerDotColor: '#0f172a',
  useCustomCornerDotColor: false,
  logoSize: 0.22,
  logoMargin: 6,
  logoBgShape: 'circle',
  logoBgColor: '#ffffff',
  logoBorderColor: '#e2e8f0',
  frameType: 'none',
  frameText: 'SCAN ME',
  frameColor: '#059669',
  frameTextColor: '#ffffff',
  frameTextSize: 14,
  size: 512,
  margin: 2,
  errorCorrection: 'M',
  roundedRadius: 0,
};

export const INITIAL_PRESETS: TemplatePreset[] = [
  {
    id: 'saudi-emerald',
    nameAr: 'الزمرد السعودي الفاخر',
    nameEn: 'Saudi Emerald Luxury',
    category: 'luxury',
    descriptionAr: 'تصميم أخضر زمردي مع أركان ناعمة وشعار أنيق، مثالي للهيئات والشركات السعودية.',
    descriptionEn: 'Emerald green gradient with smooth eye corners and refined badge framing.',
    previewType: 'website',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#047857',
      gradientType: 'linear',
      gradientColor2: '#10b981',
      gradientAngle: 45,
      bgColor: '#ffffff',
      dotPattern: 'rounded',
      cornerSquareType: 'extra-rounded',
      cornerDotType: 'dot',
      useCustomCornerSquareColor: true,
      cornerSquareColor: '#064e3b',
      useCustomCornerDotColor: true,
      cornerDotColor: '#047857',
      frameType: 'bottom-banner',
      frameText: 'امسح للطلب والاطلاع',
      frameColor: '#047857',
      frameTextColor: '#ffffff',
    }
  },
  {
    id: 'dubai-gold',
    nameAr: 'ذهب دبي الملكي',
    nameEn: 'Dubai Royal Gold',
    category: 'luxury',
    descriptionAr: 'تدرج ذهبي بريميوم مع إطار فاخر وعيون ماسية، مخصص لقطاع الضيافة والعقارات.',
    descriptionEn: 'Warm amber gold gradient with diamond eyes and VIP frame.',
    previewType: 'menu',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#b45309',
      gradientType: 'linear',
      gradientColor2: '#f59e0b',
      gradientAngle: 45,
      bgColor: '#ffffff',
      dotPattern: 'classy',
      cornerSquareType: 'diamond',
      cornerDotType: 'diamond',
      useCustomCornerSquareColor: true,
      cornerSquareColor: '#78350f',
      useCustomCornerDotColor: true,
      cornerDotColor: '#d97706',
      frameType: 'bottom-banner',
      frameText: 'VIP MENU • القائمة الخاصة',
      frameColor: '#b45309',
      frameTextColor: '#ffffff',
    }
  },
  {
    id: 'wifi-speed',
    nameAr: 'واي فاي فائق السرعة',
    nameEn: 'High-Speed Wi-Fi',
    category: 'tech',
    descriptionAr: 'أزرق تقني حديث مع أيقونة واي فاي بارزة لسهولة الاتصال الفوري.',
    descriptionEn: 'Modern cobalt blue with prominent Wi-Fi center badge.',
    previewType: 'wifi',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#1d4ed8',
      gradientType: 'linear',
      gradientColor2: '#06b6d4',
      gradientAngle: 45,
      bgColor: '#ffffff',
      dotPattern: 'dots',
      cornerSquareType: 'dot',
      cornerDotType: 'dot',
      logoKey: 'wifi',
      logoBgShape: 'circle',
      logoBgColor: '#ffffff',
      frameType: 'bottom-banner',
      frameText: 'اتصل بشبكة الواي فاي مجاناً',
      frameColor: '#1d4ed8',
      frameTextColor: '#ffffff',
    }
  },
  {
    id: 'whatsapp-chat',
    nameAr: 'واتساب خدمة العملاء',
    nameEn: 'WhatsApp Fast Support',
    category: 'social',
    descriptionAr: 'لون واتساب الرسمي مع أيقونة واضحة وإطار يحث العميل على بدء المحادثة.',
    descriptionEn: 'Official WhatsApp green theme with chat CTA frame.',
    previewType: 'whatsapp',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#059669',
      gradientType: 'linear',
      gradientColor2: '#22c55e',
      gradientAngle: 45,
      bgColor: '#ffffff',
      dotPattern: 'classy-rounded',
      cornerSquareType: 'leaf',
      cornerDotType: 'leaf',
      logoKey: 'whatsapp',
      logoBgShape: 'circle',
      logoBgColor: '#ffffff',
      frameType: 'bottom-banner',
      frameText: 'تواصل معنا عبر واتساب',
      frameColor: '#059669',
      frameTextColor: '#ffffff',
    }
  },
  {
    id: 'pdf-catalog',
    nameAr: 'كتالوج وبروشور PDF',
    nameEn: 'PDF Catalog & Brochure',
    category: 'documents',
    descriptionAr: 'أحمر قرمزي احترافي مع أيقونة المستندات لتنزيل التقارير والكتيبات.',
    descriptionEn: 'Vibrant crimson with PDF badge for instant document downloads.',
    previewType: 'pdf',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#dc2626',
      gradientType: 'linear',
      gradientColor2: '#f43f5e',
      gradientAngle: 45,
      bgColor: '#ffffff',
      dotPattern: 'rounded',
      cornerSquareType: 'extra-rounded',
      cornerDotType: 'dot',
      logoKey: 'pdf',
      logoBgShape: 'rounded',
      logoBgColor: '#ffffff',
      frameType: 'top-banner',
      frameText: 'تحميل ملف الـ PDF مباشرة',
      frameColor: '#dc2626',
      frameTextColor: '#ffffff',
    }
  },
  {
    id: 'cyber-neon',
    nameAr: 'سايبر نيون مظلم',
    nameEn: 'Cyber Dark Neon',
    category: 'modern',
    descriptionAr: 'تدرج بنفسجي ونيون ساطع، جذاب للمؤتمرات التقنية والألعاب والفعاليات.',
    descriptionEn: 'Deep indigo and vivid violet gradients with star center eyes.',
    previewType: 'dynamic_url',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#4f46e5',
      gradientType: 'linear',
      gradientColor2: '#ec4899',
      gradientAngle: 135,
      bgColor: '#ffffff',
      dotPattern: 'diamond',
      cornerSquareType: 'double-box',
      cornerDotType: 'star',
      frameType: 'none',
    }
  },
  {
    id: 'vcard-executive',
    nameAr: 'بطاقة الأعمال التنفيذية',
    nameEn: 'Executive vCard',
    category: 'contact',
    descriptionAr: 'رمادي فحمي ملكي أنيق، يبرز احترافية رجال الأعمال والمدراء التنفيذيين.',
    descriptionEn: 'Charcoal minimalist executive style with leaf corners.',
    previewType: 'vcard',
    design: {
      ...DEFAULT_DESIGN_CONFIG,
      fgColor: '#0f172a',
      gradientType: 'none',
      bgColor: '#ffffff',
      dotPattern: 'classy',
      cornerSquareType: 'leaf',
      cornerDotType: 'leaf',
      useCustomCornerSquareColor: true,
      cornerSquareColor: '#1e293b',
      useCustomCornerDotColor: true,
      cornerDotColor: '#0f172a',
      frameType: 'bottom-banner',
      frameText: 'حفظ جهة الاتصال vCard',
      frameColor: '#0f172a',
      frameTextColor: '#ffffff',
    }
  }
];

export const INITIAL_SAVED_CODES: QRCodeRecord[] = [
  {
    id: 'qr-demo-menu',
    title: 'قائمة طعام مطعم النخيل - الرياض',
    type: 'menu',
    isDynamic: true,
    shortCode: 'NAKHEEL-MENU',
    destinationUrl: 'https://qrarabia.app/menu/al-nakheel',
    contentPayload: {
      websiteUrl: 'https://qrarabia.app/menu/al-nakheel',
      menu: {
        restaurantName: 'مطعم النخيل التراثي',
        currency: 'SAR',
        categories: ['المقبلات والشوربات', 'الأطباق الرئيسية', 'المشاوي', 'الحلويات والمشروبات'],
        items: [
          { id: '1', name: 'كبسة لحم نعيمي فاخر', price: '75', category: 'الأطباق الرئيسية', description: 'أرز بسمتي معتق مع بهارات نجدية أصيلة ولحم طازج', isPopular: true },
          { id: '2', name: 'مشاوي مشكلة مشوية على الفحم', price: '85', category: 'المشاوي', description: 'شيش طاووق، كباب لحم، أوصال مع حمص وخبز طازج', isPopular: true },
          { id: '3', name: 'حنيني ملكي بالتمر والقشطة', price: '32', category: 'الحلويات والمشروبات', description: 'حلوى شتوية أصيلة مع سمن بلدي وقشطة طازجة', isVegetarian: true }
        ]
      }
    },
    design: INITIAL_PRESETS[0].design,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    scanCount: 1482,
    scans: generateMockScans(1482),
    isActive: true,
    isPasswordProtected: false,
    tags: ['مطاعم', 'منيو', 'الرياض'],
    isFavorite: true,
  },
  {
    id: 'qr-demo-wifi',
    title: 'شبكة الواي فاي للزوار VIP',
    type: 'wifi',
    isDynamic: false,
    contentPayload: {
      wifi: {
        ssid: 'Arabia_Guest_5G',
        password: 'Welcome@Arabia2026',
        encryption: 'WPA2',
        hidden: false
      }
    },
    design: INITIAL_PRESETS[2].design,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    scanCount: 630,
    scans: generateMockScans(630),
    isActive: true,
    isPasswordProtected: false,
    tags: ['مكتب', 'واي فاي', 'ضيوف'],
    isFavorite: false,
  },
  {
    id: 'qr-demo-profile',
    title: 'بطاقة المدير التنفيذي الرقمية vCard',
    type: 'vcard',
    isDynamic: true,
    shortCode: 'CEO-CARD',
    destinationUrl: 'https://qrarabia.app/vcard/ceo',
    contentPayload: {
      vcard: {
        firstName: 'عبدالله',
        lastName: 'الغامدي',
        organization: 'شركة التحول الرقمي القابضة',
        jobTitle: 'الرئيس التنفيذي للعمليات',
        mobilePhone: '+966 50 123 4567',
        workPhone: '+966 11 456 7890',
        email: 'a.alghamdi@arabia.sa',
        website: 'https://arabia.sa',
        street: 'طريق الملك فهد، حي العليا',
        city: 'الرياض',
        state: 'منطقة الرياض',
        zipCode: '12214',
        country: 'المملكة العربية السعودية',
        note: 'يسعدني التواصل والتعاون في مشاريع التحول والذكاء الاصطناعي.'
      }
    },
    design: INITIAL_PRESETS[6].design,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    scanCount: 395,
    scans: generateMockScans(395),
    isActive: true,
    isPasswordProtected: false,
    tags: ['بطاقة عمل', 'تنفيذي', 'vCard'],
    isFavorite: true,
  },
  {
    id: 'qr-demo-whatsapp',
    title: 'خدمة العملاء والمبيعات المباشرة',
    type: 'whatsapp',
    isDynamic: true,
    shortCode: 'SALES-CHAT',
    destinationUrl: 'https://wa.me/966500000000?text=مرحبا+أود+الاستفسار+عن+خدماتكم',
    contentPayload: {
      whatsapp: {
        countryCode: '+966',
        phone: '500000000',
        message: 'مرحباً، أود الاستفسار عن باقاتكم وخدماتكم.'
      }
    },
    design: INITIAL_PRESETS[3].design,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
    scanCount: 840,
    scans: generateMockScans(840),
    isActive: true,
    isPasswordProtected: false,
    tags: ['واتساب', 'مبيعات', 'دعم'],
    isFavorite: true,
  }
];

function generateMockScans(count: number): ScanRecord[] {
  const records: ScanRecord[] = [];
  const countries = [
    { name: 'السعودية', code: 'SA', city: 'الرياض' },
    { name: 'السعودية', code: 'SA', city: 'جدة' },
    { name: 'السعودية', code: 'SA', city: 'الدمام' },
    { name: 'الإمارات', code: 'AE', city: 'دبي' },
    { name: 'الإمارات', code: 'AE', city: 'أبوظبي' },
    { name: 'مصر', code: 'EG', city: 'القاهرة' },
    { name: 'الكويت', code: 'KW', city: 'مدينة الكويت' },
    { name: 'قطر', code: 'QA', city: 'الدوحة' },
    { name: 'الأردن', code: 'JO', city: 'عمان' },
  ];

  const devices: Array<'iOS' | 'Android' | 'Windows' | 'macOS'> = ['iOS', 'iOS', 'Android', 'Android', 'iOS', 'Android', 'Windows', 'macOS'];
  const browsers: Array<'Safari' | 'Chrome' | 'Firefox' | 'Edge'> = ['Safari', 'Safari', 'Chrome', 'Chrome', 'Chrome', 'Edge'];

  const sampleCount = Math.min(count, 50);
  for (let i = 0; i < sampleCount; i++) {
    const loc = countries[Math.floor(Math.random() * countries.length)];
    const dev = devices[Math.floor(Math.random() * devices.length)];
    const br = dev === 'iOS' ? 'Safari' : dev === 'Android' ? 'Chrome' : browsers[Math.floor(Math.random() * browsers.length)];
    
    // Spread timestamps across the last 14 days
    const hoursAgo = Math.floor(Math.random() * 24 * 14);
    const ts = new Date(Date.now() - hoursAgo * 3600 * 1000).toISOString();

    records.push({
      id: `scan-${i}-${Date.now()}`,
      timestamp: ts,
      country: loc.name,
      countryCode: loc.code,
      city: loc.city,
      device: dev,
      browser: br,
      ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
    });
  }

  return records.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function loadSavedCodes(): QRCodeRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to parse saved QR codes', e);
  }
  return INITIAL_SAVED_CODES;
}

export function saveCodesList(codes: QRCodeRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(codes));
  } catch (e) {
    console.error('Failed to save QR codes list', e);
  }
}

export function loadUserProfile(): UserProfile {
  try {
    const saved = localStorage.getItem(USER_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to parse user profile', e);
  }

  return {
    id: 'user_arabia_1',
    name: 'سلطان المعمري',
    email: 'sultan@qrarabia.app',
    plan: 'Pro',
    totalQRs: 4,
    maxQRs: 50,
    totalScans: 3347,
    joinedDate: '2025-01-10'
  };
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save user profile', e);
  }
}

export function getStoredQRCodes(): QRCodeRecord[] {
  return loadSavedCodes();
}

export function saveQRCodeRecord(code: QRCodeRecord): void {
  const codes = loadSavedCodes();
  const existingIdx = codes.findIndex(c => c.id === code.id);
  if (existingIdx >= 0) {
    codes[existingIdx] = code;
  } else {
    codes.unshift(code);
  }
  saveCodesList(codes);
}

export function deleteQRCodeRecord(id: string): void {
  const codes = loadSavedCodes().filter(c => c.id !== id);
  saveCodesList(codes);
}

export function updateQRCodeRecord(id: string, updates: Partial<QRCodeRecord>): void {
  const codes = loadSavedCodes();
  const idx = codes.findIndex(c => c.id === id);
  if (idx >= 0) {
    codes[idx] = { ...codes[idx], ...updates, updatedAt: new Date().toISOString() };
    saveCodesList(codes);
  }
}

export function recordScanEvent(qrId: string, details?: Partial<ScanRecord>): ScanRecord | null {
  const result = recordLiveScan(qrId);
  return result;
}

export function findCodeByShortCode(shortCode: string): QRCodeRecord | undefined {
  const codes = loadSavedCodes();
  return codes.find(c => c.shortCode?.toLowerCase() === shortCode.toLowerCase());
}

export function generateShortCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'ARABIA-';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

