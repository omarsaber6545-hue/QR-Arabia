import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  QRType, 
  QRDesignConfig, 
  QRFormPayload, 
  QRCodeRecord, 
  Language, 
  UserPlan 
} from './src/types/qr';
import { translations } from './src/services/translations';
import { generateQRPayload as generatePayloadText } from './src/services/qrRenderer';
import { 
  getStoredQRCodes, 
  saveQRCodeRecord, 
  deleteQRCodeRecord, 
  updateQRCodeRecord, 
  recordScanEvent,
  findCodeByShortCode,
  generateShortCode
} from './src/services/dynamicStorage';

import { Header } from './src/components/Header';
import { Hero } from './src/components/Hero';
import { QRTypeSelector } from './src/components/QRTypeSelector';
import { QRFormFields } from './src/components/forms/QRFormFields';
import { Customizer } from './src/components/Customizer';
import { LiveQRPreview } from './src/components/LiveQRPreview';
import { Dashboard } from './src/components/Dashboard';
import { AnalyticsModal } from './src/components/AnalyticsModal';
import { DynamicRedirectModal } from './src/components/DynamicRedirectModal';
import { PricingModal } from './src/components/PricingModal';
import { TestScanSimulationModal } from './src/components/TestScanSimulationModal';
import { Toast, ToastMessage } from './src/components/Toast';
import { Footer } from './src/components/Footer';
import { NativeAdSlot, AtOptionsAdSlot } from './src/components/AdsSection';

// Default Luxury Design Configuration
const DEFAULT_DESIGN: QRDesignConfig = {
  fgColor: '#0f172a',
  bgColor: '#ffffff',
  bgTransparent: false,
  gradientType: 'linear',
  gradientColor2: '#10b981',
  gradientAngle: 45,
  dotPattern: 'rounded',
  cornerSquareType: 'extra-rounded',
  cornerDotType: 'dot',
  useCustomCornerSquareColor: false,
  cornerSquareColor: '#047857',
  useCustomCornerDotColor: false,
  cornerDotColor: '#10b981',
  logoKey: undefined,
  logoDataUrl: undefined,
  logoSize: 0.22,
  logoBgShape: 'circle',
  logoBgColor: '#ffffff',
  frameType: 'bottom-banner',
  frameText: 'SCAN ME • امسح الكود',
  frameColor: '#0f172a',
  frameTextColor: '#ffffff',
  errorCorrection: 'M',
  margin: 2,
  size: 1024
};

export const App: React.FC = () => {
  // Localization & Layout Direction
  const [lang, setLang] = useState<Language>('ar');
  const t = translations[lang];

  // Active View ('create' | 'dashboard')
  const [activeTab, setActiveTab] = useState<'create' | 'dashboard'>('create');

  // Generator State
  const [selectedType, setSelectedType] = useState<QRType>('website');
  const [isDynamic, setIsDynamic] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('رمز الاستجابة السريعة لموقعي');
  const [design, setDesign] = useState<QRDesignConfig>(DEFAULT_DESIGN);
  const [payload, setPayload] = useState<QRFormPayload>({
    websiteUrl: 'https://google.com'
  });

  // Database / Local Storage State
  const [codes, setCodes] = useState<QRCodeRecord[]>([]);
  const [currentEditingCodeId, setCurrentEditingCodeId] = useState<string | null>(null);

  // Modals State
  const [analyticsCode, setAnalyticsCode] = useState<QRCodeRecord | null>(null);
  const [dynamicRedirectCode, setDynamicRedirectCode] = useState<QRCodeRecord | null>(null);
  const [showPricingModal, setShowPricingModal] = useState<boolean>(false);
  const [showTestScanModal, setShowTestScanModal] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // User Subscription Plan Mock
  const [userPlan, setUserPlan] = useState<UserPlan>({
    tier: 'pro',
    dynamicCodesUsed: 4,
    dynamicCodesLimit: 9999,
    monthlyScansUsed: 1480,
    monthlyScansLimit: 50000
  });

  // Sync RTL / LTR document attributes when language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Load initial codes from local storage
  useEffect(() => {
    const loaded = getStoredQRCodes();
    setCodes(loaded);
  }, []);

  // Handle Dynamic QR Hash Link Resolution (e.g. #qr/ARABIA-1234)
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#qr/')) {
        const shortCode = hash.replace('#qr/', '');
        const target = findCodeByShortCode(shortCode);
        if (target) {
          // Log scan event
          recordScanEvent(target.id, {
            ipMasked: '176.44.***.***',
            country: 'Saudi Arabia',
            city: 'Riyadh',
            device: /iPhone|iPad/i.test(navigator.userAgent) ? 'iOS' : 'Android',
            browser: 'Mobile Safari',
            os: 'iOS 18.2'
          });

          // Check if password protected
          if (target.isPasswordProtected && target.password) {
            const entered = prompt(
              lang === 'ar' 
                ? 'هذا الرابط محمي بكلمة مرور. يرجى إدخال كلمة المرور للمتابعة:' 
                : 'This link is password protected. Please enter password:'
            );
            if (entered !== target.password) {
              alert(lang === 'ar' ? 'كلمة المرور غير صحيحة!' : 'Incorrect password!');
              return;
            }
          }

          // Check if active
          if (!target.isActive) {
            alert(lang === 'ar' ? 'عذراً، هذا الرابط معطل مؤقتاً بواسطة المالك.' : 'This link is currently paused by owner.');
            return;
          }

          // Open destination
          if (target.destinationUrl) {
            window.location.href = target.destinationUrl;
          }
        }
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [lang]);

  // Toast Helper
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = String(Date.now());
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Generate target payload string
  const rawPayloadText = generatePayloadText(selectedType, payload);
  const currentShortCode = currentEditingCodeId 
    ? codes.find(c => c.id === currentEditingCodeId)?.shortCode 
    : 'ARABIA-DEMO';

  const previewEffectivePayload = isDynamic
    ? `${typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app'}/#qr/${currentShortCode}`
    : rawPayloadText;

  // Handle Explicit QR Generation Trigger
  const handleExplicitGenerateQR = () => {
    setIsGenerating(true);

    // Provide tactile haptic feedback if supported
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([40, 60, 40]);
      } catch (e) {
        // ignore
      }
    }

    setTimeout(() => {
      setIsGenerating(false);

      // Trigger celebratory sparks
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });

      addToast(
        lang === 'ar' 
          ? 'تم توليد وتحديث رمز QR بنجاح! جاهز للمعاينة والتحميل' 
          : 'QR Code generated successfully! Ready for preview and download', 
        'success'
      );

      // On mobile / small screens, smoothly scroll to preview
      if (window.innerWidth < 1024) {
        const previewElement = document.getElementById('live-preview-container');
        previewElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 450);
  };

  // Handle Save / Update to Dashboard
  const handleSaveToDashboard = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app';
    const shortCode = currentShortCode || generateShortCode();

    const recordToSave: QRCodeRecord = {
      id: currentEditingCodeId || `qr_${Date.now()}`,
      title: title || (lang === 'ar' ? `رمز ${t.types[selectedType]}` : `${selectedType.toUpperCase()} Code`),
      type: selectedType,
      isDynamic: isDynamic,
      shortCode: isDynamic ? shortCode : undefined,
      destinationUrl: isDynamic ? rawPayloadText : undefined,
      payload: payload,
      design: design,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      scanCount: currentEditingCodeId ? (codes.find(c => c.id === currentEditingCodeId)?.scanCount || 0) : 0,
      isActive: true,
      isFavorite: false,
      isPasswordProtected: false,
      scans: currentEditingCodeId ? (codes.find(c => c.id === currentEditingCodeId)?.scans || []) : []
    };

    saveQRCodeRecord(recordToSave);
    const updated = getStoredQRCodes();
    setCodes(updated);

    // Confetti celebration
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    addToast(t.codeSavedSuccess, 'success');
  };

  // Handle Code Selection for Editing from Dashboard
  const handleSelectCodeForEdit = (code: QRCodeRecord) => {
    setCurrentEditingCodeId(code.id);
    setTitle(code.title);
    setSelectedType(code.type);
    setIsDynamic(code.isDynamic);
    setDesign(code.design);
    setPayload(code.payload);
    setActiveTab('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addToast(lang === 'ar' ? `تم فتح "${code.title}" للتعديل` : `Opened "${code.title}" for editing`, 'info');
  };

  // Duplicate Code
  const handleDuplicateCode = (code: QRCodeRecord) => {
    const duplicated: QRCodeRecord = {
      ...code,
      id: `qr_${Date.now()}`,
      title: `${code.title} (نسخة)`,
      shortCode: generateShortCode(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      scanCount: 0,
      scans: []
    };
    saveQRCodeRecord(duplicated);
    setCodes(getStoredQRCodes());
    addToast(lang === 'ar' ? 'تم تكرار الرمز بنجاح' : 'Code duplicated successfully', 'success');
  };

  // Delete Code
  const handleDeleteCode = (id: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا الرمز نهائياً؟' : 'Are you sure you want to delete this QR code?')) {
      deleteQRCodeRecord(id);
      setCodes(getStoredQRCodes());
      if (currentEditingCodeId === id) {
        setCurrentEditingCodeId(null);
      }
      addToast(lang === 'ar' ? 'تم حذف الرمز' : 'QR code deleted', 'info');
    }
  };

  // Toggle Code Status
  const handleToggleStatus = (id: string) => {
    const target = codes.find(c => c.id === id);
    if (target) {
      updateQRCodeRecord(id, { isActive: !target.isActive });
      setCodes(getStoredQRCodes());
      addToast(
        !target.isActive 
          ? (lang === 'ar' ? 'تم تفعيل الرابط' : 'Link activated')
          : (lang === 'ar' ? 'تم إيقاف الرابط مؤقتاً' : 'Link paused'),
        'info'
      );
    }
  };

  // Toggle Favorite
  const handleToggleFavorite = (id: string) => {
    const target = codes.find(c => c.id === id);
    if (target) {
      updateQRCodeRecord(id, { isFavorite: !target.isFavorite });
      setCodes(getStoredQRCodes());
    }
  };

  // Trigger Mock Simulated Scan
  const handleTriggerTestScan = (codeId: string) => {
    const countries = ['Saudi Arabia', 'United Arab Emirates', 'Egypt', 'Kuwait', 'Qatar'];
    const cities = ['Riyadh', 'Jeddah', 'Dubai', 'Cairo', 'Doha'];
    const devices = ['iOS', 'Android', 'Windows', 'macOS'] as const;
    const browsers = ['Mobile Safari', 'Chrome', 'Firefox', 'Edge'];

    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomDevice = devices[Math.floor(Math.random() * devices.length)];
    const randomBrowser = browsers[Math.floor(Math.random() * browsers.length)];

    recordScanEvent(codeId, {
      ipMasked: `185.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.***`,
      country: randomCountry,
      city: randomCity,
      device: randomDevice,
      browser: randomBrowser,
      os: `${randomDevice} OS`
    });

    const updated = getStoredQRCodes();
    setCodes(updated);
    
    // Also update current active analytics modal if open
    if (analyticsCode && analyticsCode.id === codeId) {
      const refreshed = updated.find(c => c.id === codeId);
      if (refreshed) setAnalyticsCode(refreshed);
    }

    addToast(
      lang === 'ar' 
        ? `⚡ مسحة جديدة مسجلة من ${randomCity} (${randomDevice})!` 
        : `⚡ New scan logged from ${randomCity} (${randomDevice})!`,
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Global Navigation Header */}
      <Header
        lang={lang}
        onToggleLang={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onOpenPricing={() => setShowPricingModal(true)}
        totalSavedCodes={codes.length}
        user={{ name: 'عمر صابر', plan: userPlan.tier.toUpperCase() }}
        onOpenNewQR={() => {
          setCurrentEditingCodeId(null);
          setActiveTab('create');
        }}
      />

      {/* Top Visible Leaderboard Banner Ad (728x90) */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <AtOptionsAdSlot
          lang={lang}
          slotId="ad-top-728x90"
          adKey="c820905da00734fc7dee4227c493fe8e"
          width={728}
          height={90}
          src="https://carwheelcn.com/22/c820905da00734fc7dee4227c493fe8e"
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Toast Notifications */}
        <Toast toasts={toasts} onClose={removeToast} />

        {/* View 1: Main Creator Studio */}
        {activeTab === 'create' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Hero Section */}
            <Hero
              lang={lang}
              onStartCreating={() => {
                const el = document.getElementById('qr-type-selector-stage');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenDashboard={() => setActiveTab('dashboard')}
              totalQRsGenerated={codes.length + 12580}
            />

            {/* Banner Ad 320x50 */}
            <AtOptionsAdSlot
              lang={lang}
              slotId="ad-slot-320x50"
              adKey="a5947687e7c40a0bf5bd1e19cf9b4442"
              width={320}
              height={50}
              src="https://carwheelcn.com/22/a5947687e7c40a0bf5bd1e19cf9b4442"
            />

            {/* 35+ Types Selection Component */}
            <div id="qr-type-selector-stage">
              <QRTypeSelector
                selectedType={selectedType}
                onSelectType={(type) => {
                  setSelectedType(type);
                  setCurrentEditingCodeId(null);
                }}
                lang={lang}
              />
            </div>

            {/* Two-Column Studio Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column (Inputs, Content & Customization Panels) - 7 Cols */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Title & Campaign Name Box */}
                <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl">
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    {lang === 'ar' ? 'اسم الرمز أو الحملة التسويقية' : 'QR Title or Campaign Label'}
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: قائمة طعام الصيف 2026' : 'e.g. Summer Menu 2026'}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-700/80 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                {/* Specialized Input Fields for Selected Type */}
                <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl">
                  <QRFormFields
                    type={selectedType}
                    payload={payload}
                    onChangePayload={setPayload}
                    lang={lang}
                    isDynamic={isDynamic}
                    onToggleDynamic={setIsDynamic}
                    onGenerateQR={handleExplicitGenerateQR}
                    isGenerating={isGenerating}
                  />
                </div>

                {/* Banner Ad 468x60 */}
                <AtOptionsAdSlot
                  lang={lang}
                  slotId="ad-slot-468x60"
                  adKey="d7d664cdd726d58372075628a2b4aa02"
                  width={468}
                  height={60}
                  src="https://carwheelcn.com/22/d7d664cdd726d58372075628a2b4aa02"
                />

                {/* Customizer Engine Panel (Colors, Dots, Eyes, Logo, Frame CTA, Error Correction) */}
                <Customizer
                  design={design}
                  onChangeDesign={setDesign}
                  lang={lang}
                  onApplyDesign={handleExplicitGenerateQR}
                  isGenerating={isGenerating}
                />

                {/* Bottom Studio Banner Ad 300x250 */}
                <AtOptionsAdSlot
                  lang={lang}
                  slotId="ad-left-300x250"
                  adKey="3c1e8bfff44814f6fa8154d566e527fe"
                  width={300}
                  height={250}
                  src="https://carwheelcn.com/22/3c1e8bfff44814f6fa8154d566e527fe"
                />

              </div>

              {/* Right Column (Live Canvas Preview & Multi-Format Exports) - 5 Cols */}
              <div className="lg:col-span-5 space-y-6" id="live-preview-container">
                <LiveQRPreview
                  textPayload={previewEffectivePayload}
                  design={design}
                  title={title}
                  qrType={selectedType}
                  isDynamic={isDynamic}
                  shortCode={currentShortCode}
                  lang={lang}
                  onSaveToDashboard={handleSaveToDashboard}
                  onTestScanSimulation={() => setShowTestScanModal(true)}
                  onTriggerGenerate={handleExplicitGenerateQR}
                  isGenerating={isGenerating}
                />

                {/* Banner Ad 300x250 */}
                <AtOptionsAdSlot
                  lang={lang}
                  slotId="ad-slot-300x250"
                  adKey="3c1e8bfff44814f6fa8154d566e527fe"
                  width={300}
                  height={250}
                  src="https://carwheelcn.com/22/3c1e8bfff44814f6fa8154d566e527fe"
                />

                {/* Skyscraper & Vertical Banner Ads (160x300 & 160x600) */}
                <div className="flex flex-wrap items-start justify-center gap-4">
                  <AtOptionsAdSlot
                    lang={lang}
                    slotId="ad-slot-160x300"
                    adKey="3e289066e2d9f83fdae2d8ddd2046bdc"
                    width={160}
                    height={300}
                    src="https://carwheelcn.com/22/3e289066e2d9f83fdae2d8ddd2046bdc"
                    className="flex justify-center"
                  />
                  <AtOptionsAdSlot
                    lang={lang}
                    slotId="ad-slot-160x600"
                    adKey="9fdf8e0dd19a739946ac7379a26fb506"
                    width={160}
                    height={600}
                    src="https://carwheelcn.com/22/9fdf8e0dd19a739946ac7379a26fb506"
                    className="flex justify-center"
                  />
                </div>
              </div>

            </div>

          </div>
        )}

        {/* View 2: Dashboard Management Console */}
        {activeTab === 'dashboard' && (
          <div className="animate-in fade-in duration-300">
            <Dashboard
              codes={codes}
              onSelectCodeForEdit={handleSelectCodeForEdit}
              onOpenAnalytics={(code) => setAnalyticsCode(code)}
              onOpenDynamicRedirect={(code) => setDynamicRedirectCode(code)}
              onDeleteCode={handleDeleteCode}
              onToggleStatus={handleToggleStatus}
              onToggleFavorite={handleToggleFavorite}
              onDuplicateCode={handleDuplicateCode}
              onOpenCreateNew={() => {
                setCurrentEditingCodeId(null);
                setActiveTab('create');
              }}
              lang={lang}
            />
          </div>
        )}

        {/* Native Banner Ad & Bottom Visible Banners */}
        <div className="mt-10 space-y-6">
          <NativeAdSlot
            lang={lang}
            slotId="ad-slot-native"
            containerId="container-f342a89e039e5e8e720e52dc1a7b26a8"
            src="https://carwheelcn.com/21/f342a89e039e5e8e720e52dc1a7b26a8"
          />

          <AtOptionsAdSlot
            lang={lang}
            slotId="ad-slot-728x90"
            adKey="c820905da00734fc7dee4227c493fe8e"
            width={728}
            height={90}
            src="https://carwheelcn.com/22/c820905da00734fc7dee4227c493fe8e"
          />

          <AtOptionsAdSlot
            lang={lang}
            slotId="ad-bottom-320x50"
            adKey="a5947687e7c40a0bf5bd1e19cf9b4442"
            width={320}
            height={50}
            src="https://carwheelcn.com/22/a5947687e7c40a0bf5bd1e19cf9b4442"
          />
        </div>

      </main>

      {/* Global Analytics Modal */}
      {analyticsCode && (
        <AnalyticsModal
          code={analyticsCode}
          onClose={() => setAnalyticsCode(null)}
          onTriggerTestScan={handleTriggerTestScan}
          lang={lang}
        />
      )}

      {/* Global Dynamic Redirect Modal */}
      {dynamicRedirectCode && (
        <DynamicRedirectModal
          code={dynamicRedirectCode}
          onClose={() => setDynamicRedirectCode(null)}
          onSaveRedirect={(updated) => {
            updateQRCodeRecord(dynamicRedirectCode.id, updated);
            setCodes(getStoredQRCodes());
            addToast(lang === 'ar' ? 'تم تحديث الوجهة والتحويل بنجاح' : 'Redirect updated successfully', 'success');
          }}
          lang={lang}
        />
      )}

      {/* Global Pricing & Subscription Modal */}
      {showPricingModal && (
        <PricingModal
          onClose={() => setShowPricingModal(false)}
          onSelectPlan={(plan) => {
            setUserPlan(prev => ({ ...prev, tier: plan as any }));
            setShowPricingModal(false);
            confetti({ particleCount: 100, spread: 80 });
            addToast(lang === 'ar' ? `تهانينا! تمت الترقية إلى باقة ${plan.toUpperCase()}` : `Upgraded to ${plan.toUpperCase()} plan!`, 'success');
          }}
          lang={lang}
        />
      )}

      {/* Global Smartphone Scan Simulator Modal */}
      {showTestScanModal && (
        <TestScanSimulationModal
          type={selectedType}
          payload={payload}
          rawPayload={previewEffectivePayload}
          onClose={() => setShowTestScanModal(false)}
          lang={lang}
        />
      )}

      {/* SaaS Global Footer */}
      <Footer
        lang={lang}
        onSelectType={(type) => {
          setSelectedType(type);
          setActiveTab('create');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPricing={() => setShowPricingModal(true)}
        onToggleLang={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
      />

    </div>
  );
};

export default App;
