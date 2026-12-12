import React, { useState } from 'react';
import { 
  Globe, 
  Zap, 
  FileText, 
  FileSpreadsheet, 
  Presentation, 
  FileArchive, 
  Image as ImageIcon, 
  Music, 
  Video, 
  Contact, 
  Wifi, 
  MessageCircle, 
  Send, 
  Mail, 
  Phone, 
  MessageSquare, 
  MapPin, 
  PlaySquare, 
  Camera, 
  Share2, 
  Users, 
  Coins, 
  CreditCard, 
  Calendar, 
  Smartphone, 
  AlignLeft, 
  Utensils, 
  Star,
  Layers,
  Sparkles
} from 'lucide-react';
import { QRType, QRCategory, Language } from '../types/qr';
import { translations } from '../services/translations';

interface QRTypeSelectorProps {
  selectedType: QRType;
  onSelectType: (type: QRType) => void;
  lang: Language;
}

interface TypeItem {
  id: QRType;
  category: QRCategory;
  icon: React.ComponentType<{ className?: string }>;
  isPopular?: boolean;
  isDynamicCapable?: boolean;
  accentColor: string;
}

export const QR_TYPE_ITEMS: TypeItem[] = [
  // Links & Dynamic
  { id: 'website', category: 'links', icon: Globe, isPopular: true, accentColor: 'from-blue-500 to-cyan-500' },
  { id: 'dynamic_url', category: 'links', icon: Zap, isPopular: true, isDynamicCapable: true, accentColor: 'from-emerald-500 to-teal-500' },
  
  // Documents
  { id: 'pdf', category: 'documents', icon: FileText, isPopular: true, isDynamicCapable: true, accentColor: 'from-rose-500 to-red-500' },
  { id: 'word', category: 'documents', icon: FileText, accentColor: 'from-blue-600 to-indigo-600' },
  { id: 'excel', category: 'documents', icon: FileSpreadsheet, accentColor: 'from-emerald-600 to-green-600' },
  { id: 'powerpoint', category: 'documents', icon: Presentation, accentColor: 'from-amber-600 to-orange-600' },
  { id: 'zip', category: 'documents', icon: FileArchive, accentColor: 'from-purple-600 to-violet-600' },
  
  // Contact & Social
  { id: 'vcard', category: 'contact', icon: Contact, isPopular: true, isDynamicCapable: true, accentColor: 'from-indigo-500 to-blue-500' },
  { id: 'whatsapp', category: 'social', icon: MessageCircle, isPopular: true, accentColor: 'from-emerald-500 to-green-500' },
  { id: 'telegram', category: 'social', icon: Send, accentColor: 'from-cyan-500 to-blue-500' },
  { id: 'instagram', category: 'social', icon: Camera, isPopular: true, accentColor: 'from-pink-500 to-rose-500' },
  { id: 'youtube', category: 'social', icon: PlaySquare, accentColor: 'from-red-500 to-rose-600' },
  { id: 'tiktok', category: 'social', icon: Video, accentColor: 'from-slate-700 to-slate-900' },
  { id: 'linkedin', category: 'social', icon: Share2, accentColor: 'from-blue-600 to-cyan-600' },
  { id: 'facebook', category: 'social', icon: Users, accentColor: 'from-blue-700 to-indigo-700' },
  { id: 'discord', category: 'social', icon: MessageSquare, accentColor: 'from-indigo-500 to-purple-600' },
  
  // Utilities & Location
  { id: 'wifi', category: 'utilities', icon: Wifi, isPopular: true, accentColor: 'from-teal-500 to-emerald-500' },
  { id: 'location', category: 'utilities', icon: MapPin, isPopular: true, accentColor: 'from-red-500 to-amber-500' },
  { id: 'email', category: 'utilities', icon: Mail, accentColor: 'from-indigo-500 to-blue-500' },
  { id: 'phone', category: 'utilities', icon: Phone, accentColor: 'from-emerald-500 to-teal-500' },
  { id: 'sms', category: 'utilities', icon: MessageSquare, accentColor: 'from-sky-500 to-blue-500' },
  { id: 'event', category: 'utilities', icon: Calendar, accentColor: 'from-amber-500 to-yellow-500' },
  { id: 'app_store', category: 'utilities', icon: Smartphone, accentColor: 'from-purple-500 to-pink-500' },
  { id: 'text', category: 'utilities', icon: AlignLeft, accentColor: 'from-slate-500 to-slate-700' },

  // Specialized & Business Hubs
  { id: 'menu', category: 'contact', icon: Utensils, isPopular: true, isDynamicCapable: true, accentColor: 'from-amber-500 to-orange-500' },
  { id: 'bio_link', category: 'contact', icon: Share2, isPopular: true, isDynamicCapable: true, accentColor: 'from-violet-500 to-fuchsia-500' },
  { id: 'feedback', category: 'contact', icon: Star, accentColor: 'from-yellow-500 to-amber-500' },

  // Payments & Crypto
  { id: 'crypto', category: 'payment', icon: Coins, accentColor: 'from-amber-500 to-orange-600' },
  { id: 'paypal', category: 'payment', icon: CreditCard, accentColor: 'from-blue-600 to-indigo-600' },

  // Media
  { id: 'image', category: 'media', icon: ImageIcon, accentColor: 'from-emerald-500 to-teal-500' },
  { id: 'audio', category: 'media', icon: Music, accentColor: 'from-purple-500 to-indigo-500' },
  { id: 'video', category: 'media', icon: Video, accentColor: 'from-rose-500 to-pink-500' },
];

export const QRTypeSelector: React.FC<QRTypeSelectorProps> = ({
  selectedType,
  onSelectType,
  lang
}) => {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<QRCategory>('all');

  const categories: Array<{ id: QRCategory; label: string }> = [
    { id: 'all', label: t.categories.all },
    { id: 'links', label: t.categories.links },
    { id: 'documents', label: t.categories.documents },
    { id: 'social', label: t.categories.social },
    { id: 'contact', label: t.categories.contact },
    { id: 'payment', label: t.categories.payment },
    { id: 'media', label: t.categories.media },
    { id: 'utilities', label: t.categories.utilities },
  ];

  const filteredItems = activeCategory === 'all'
    ? QR_TYPE_ITEMS
    : QR_TYPE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full mb-8">
      
      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 shrink-0 ${
                isActive
                  ? 'bg-slate-100 dark:bg-slate-100 text-slate-950 shadow-sm'
                  : 'bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid of 35+ QR Types */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedType === item.id;
          const label = t.types[item.id] || item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectType(item.id)}
              className={`relative flex flex-col items-center text-center p-3 rounded-2xl border transition-all duration-200 group text-start ${
                isSelected
                  ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-emerald-500/80 shadow-lg shadow-emerald-950/40 ring-2 ring-emerald-500/30 -translate-y-0.5'
                  : 'bg-slate-900/50 hover:bg-slate-900/90 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Popular Badge */}
              {item.isPopular && (
                <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              )}

              {/* Icon Container with subtle gradient */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2.5 transition-transform group-hover:scale-110 ${
                isSelected
                  ? 'bg-gradient-to-tr ' + item.accentColor + ' text-white shadow-md'
                  : 'bg-slate-800/90 text-slate-300 group-hover:text-white'
              }`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Label */}
              <span className={`text-xs font-bold leading-tight line-clamp-2 ${
                isSelected ? 'text-white font-extrabold' : 'text-slate-300'
              }`}>
                {label}
              </span>

              {/* Dynamic tag */}
              {item.isDynamicCapable && (
                <span className="mt-1.5 text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {lang === 'ar' ? 'ديناميكي' : 'Dynamic'}
                </span>
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
};
