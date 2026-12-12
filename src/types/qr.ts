/**
 * QR Arabia - Core Types and Interfaces
 * Comprehensive data structures for 35+ QR types, customization styles, analytics, and dynamic tracking.
 */

export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';

export type QRCategory = 
  | 'all'
  | 'links'
  | 'documents'
  | 'social'
  | 'contact'
  | 'payment'
  | 'media'
  | 'utilities';

export type QRType =
  | 'website'
  | 'dynamic_url'
  | 'pdf'
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'image'
  | 'audio'
  | 'video'
  | 'zip'
  | 'vcard'
  | 'wifi'
  | 'whatsapp'
  | 'telegram'
  | 'email'
  | 'phone'
  | 'sms'
  | 'location'
  | 'youtube'
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'linkedin'
  | 'discord'
  | 'crypto'
  | 'paypal'
  | 'event'
  | 'app_store'
  | 'text'
  | 'menu'
  | 'bio_link'
  | 'feedback';

export type DotPattern =
  | 'square'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'diamond'
  | 'star'
  | 'vertical-lines'
  | 'horizontal-lines'
  | 'fluid';

export type CornerSquareType =
  | 'square'
  | 'extra-rounded'
  | 'dot'
  | 'leaf'
  | 'diamond'
  | 'double-box';

export type CornerDotType =
  | 'square'
  | 'dot'
  | 'diamond'
  | 'leaf'
  | 'star';

export type GradientType = 'none' | 'linear' | 'radial';

export type FrameType =
  | 'none'
  | 'bottom-banner'
  | 'top-banner'
  | 'bubble'
  | 'badge'
  | 'phone'
  | 'ticket'
  | 'minimal-border';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QRDesignConfig {
  // Colors & Gradients
  fgColor: string;
  gradientType: GradientType;
  gradientColor2: string;
  gradientAngle: number; // 0, 45, 90, 135, 180
  
  // Background
  bgColor: string;
  bgTransparent: boolean;
  bgGradient: boolean;
  bgGradientColor2: string;
  
  // Pattern & Corners
  dotPattern: DotPattern;
  cornerSquareType: CornerSquareType;
  cornerSquareColor: string;
  useCustomCornerSquareColor: boolean;
  cornerDotType: CornerDotType;
  cornerDotColor: string;
  useCustomCornerDotColor: boolean;
  
  // Logo
  logoKey?: string;
  logoDataUrl?: string;
  logoSize: number; // 0.15 to 0.35
  logoMargin: number; // 0 to 15
  logoBgShape: 'none' | 'circle' | 'square' | 'rounded';
  logoBgColor: string;
  logoBorderColor: string;
  
  // Frame
  frameType: FrameType;
  frameText: string;
  frameColor: string;
  frameTextColor: string;
  frameTextSize: number;
  frameIcon?: string;
  
  // Dimension & Settings
  size: number;
  margin: number;
  errorCorrection: ErrorCorrectionLevel;
  roundedRadius: number;
}

export interface VCardData {
  firstName: string;
  lastName: string;
  organization: string;
  jobTitle: string;
  mobilePhone: string;
  workPhone: string;
  email: string;
  website: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  note: string;
}

export interface WiFiData {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WPA2' | 'WPA3' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface WhatsAppData {
  countryCode: string;
  phone: string;
  message: string;
}

export interface TelegramData {
  usernameOrLink: string;
}

export interface EmailData {
  email: string;
  subject: string;
  body: string;
}

export interface PhoneData {
  phone: string;
}

export interface SMSData {
  phone: string;
  message: string;
}

export interface LocationData {
  latitude: string;
  longitude: string;
  placeName: string;
  query: string;
}

export interface CryptoData {
  currency: 'BTC' | 'ETH' | 'USDT_TRC20' | 'USDT_ERC20' | 'SOL' | 'BNB';
  address: string;
  amount: string;
  memo: string;
}

export interface PayPalData {
  usernameOrEmail: string;
  amount: string;
  currency: string;
  itemDescription: string;
  paymentType: 'pay' | 'donate' | 'cart';
}

export interface EventData {
  title: string;
  location: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  description: string;
  url: string;
}

export interface AppStoreData {
  iosUrl: string;
  androidUrl: string;
  fallbackUrl: string;
  appName: string;
}

export interface FileData {
  fileName: string;
  fileSize: string;
  fileType: string;
  fileDataUrl?: string;
  downloadUrl?: string;
  description?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: string;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isPopular?: boolean;
}

export interface MenuData {
  restaurantName: string;
  currency: string;
  categories: string[];
  items: MenuItem[];
  phone?: string;
  tableNumber?: string;
}

export interface BioLinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
}

export interface BioLinkData {
  name: string;
  bio: string;
  avatarUrl?: string;
  theme: 'dark' | 'emerald' | 'sunset' | 'purple' | 'gold';
  links: BioLinkItem[];
}

export interface FeedbackData {
  title: string;
  question: string;
  organization: string;
  redirectAfterSubmit?: string;
}

export interface QRFormPayload {
  websiteUrl?: string;
  dynamicUrl?: string;
  customSlug?: string;
  password?: string;
  expiryDate?: string;
  maxScans?: number;
  vcard?: VCardData;
  wifi?: WiFiData;
  whatsapp?: WhatsAppData;
  telegram?: TelegramData;
  email?: EmailData;
  phone?: PhoneData;
  sms?: SMSData;
  location?: LocationData;
  youtubeUrl?: string;
  instagramUsername?: string;
  tiktokUsername?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  discordInvite?: string;
  crypto?: CryptoData;
  paypal?: PayPalData;
  event?: EventData;
  appStore?: AppStoreData;
  plainText?: string;
  file?: FileData;
  menu?: MenuData;
  bioLink?: BioLinkData;
  feedback?: FeedbackData;
}

export interface ScanRecord {
  id: string;
  timestamp: string;
  country: string;
  countryCode: string;
  city: string;
  device: 'iOS' | 'Android' | 'Windows' | 'macOS' | 'Linux' | 'Other';
  browser: 'Safari' | 'Chrome' | 'Firefox' | 'Edge' | 'Other';
  ip?: string;
}

export interface QRCodeRecord {
  id: string;
  title: string;
  type: QRType;
  isDynamic: boolean;
  shortCode?: string;
  destinationUrl?: string;
  contentPayload: QRFormPayload;
  design: QRDesignConfig;
  createdAt: string;
  updatedAt: string;
  scanCount: number;
  scans: ScanRecord[];
  isActive: boolean;
  isPasswordProtected: boolean;
  password?: string;
  expiryDate?: string;
  maxScans?: number;
  folder?: string;
  tags: string[];
  isFavorite: boolean;
}

export interface TemplatePreset {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string;
  descriptionAr: string;
  descriptionEn: string;
  design: QRDesignConfig;
  previewType: QRType;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'Free' | 'Pro' | 'Business' | 'Enterprise';
  avatarUrl?: string;
  totalQRs: number;
  maxQRs: number;
  totalScans: number;
  joinedDate: string;
}
