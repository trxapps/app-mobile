import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  ShoppingBag,
  User,
  Bell,
  ChevronLeft,
  Search,
  Heart,
  Star,
  Plus,
  Minus,
  Trash2,
  Check,
  Package,
  MapPin,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  SlidersHorizontal,
  X,
  ShieldCheck,
  Truck,
  Sparkles,
  Tag,
  Clock,
  CheckCircle2,
  ArrowRight,
  Flame,
} from 'lucide-react';

// ============================================================================
// TRX ONLINE STORE — Single-File React Application (Plus Jakarta Sans, RM)
// ============================================================================

const LOGO_URL =
  'https://axednjikcambzbkxyqpp.supabase.co/storage/v1/object/public/images/logo.png';

const STORAGE_KEYS = {
  CART: 'trx_store_cart_v1',
  WISHLIST: 'trx_store_wishlist_v1',
  ORDERS: 'trx_store_orders_v1',
  NOTIFICATIONS: 'trx_store_notifications_v1',
  PROFILE: 'trx_store_profile_v1',
  ADDRESSES: 'trx_store_addresses_v1',
};

const formatPrice = (amount) =>
  `RM ${Number(amount || 0).toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const safeReadStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const safeWriteStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or incognito errors
  }
};

// ============================================================================
// MOCK CATALOG & INITIAL DATA
// ============================================================================
const PRODUCTS = [
  {
    id: 'trx-snk-01',
    name: 'Minimal Everyday Sneakers',
    brand: 'TRX Footwear',
    category: 'Sneakers',
    price: 389,
    originalPrice: 480,
    rating: 4.9,
    reviewCount: 312,
    likes: 1240,
    isFlashSale: true,
    stockClaimed: 78,
    isBestSeller: true,
    isNew: true,
    description:
      'Hand-finished Italian calfskin uppers paired with a dual-density EVA sole engineered for all-day urban ergonomics.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Chalk White', hex: '#F4F4F2' },
      { name: 'Obsidian', hex: '#171717' },
    ],
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    specs: ['Upper: Full-grain leather', 'Midsole: Dual-density EVA', 'Weight: 295g'],
  },
  {
    id: 'trx-fsh-02',
    name: 'Premium Oversized T-Shirt',
    brand: 'TRX Atelier',
    category: 'Fashion',
    price: 129,
    originalPrice: 169,
    rating: 4.8,
    reviewCount: 198,
    likes: 860,
    isFlashSale: true,
    stockClaimed: 64,
    isBestSeller: true,
    isNew: true,
    description:
      '320 GSM combed organic cotton jersey with a structured dropped shoulder and enzyme-washed matte finish.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Stone', hex: '#D6D3CD' },
      { name: 'Carbon', hex: '#171717' },
      { name: 'Volt Trim', hex: '#D9FF43' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['Fabric: 320 GSM Organic Cotton', 'Fit: Boxy Oversized', 'Care: Cold wash'],
  },
  {
    id: 'trx-elc-03',
    name: 'Wireless Noise Cancelling Headphones',
    brand: 'TRX Audio',
    category: 'Electronics',
    price: 899,
    originalPrice: 1149,
    rating: 4.9,
    reviewCount: 540,
    likes: 2190,
    isFlashSale: true,
    stockClaimed: 85,
    isBestSeller: true,
    isNew: false,
    description:
      'Hybrid adaptive ANC, lossless USB-C audio, memory-foam ear cushions, and up to 42 hours of playback.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Matte Black', hex: '#171717' },
      { name: 'Silver', hex: '#D4D4D8' },
    ],
    sizes: ['One Size'],
    specs: ['Battery: 42 hrs ANC', 'Codec: LDAC & AAC', 'Weight: 254g'],
  },
  {
    id: 'trx-acc-04',
    name: 'Modern Leather Crossbody Bag',
    brand: 'TRX Carry',
    category: 'Accessories',
    price: 459,
    originalPrice: 540,
    rating: 4.7,
    reviewCount: 142,
    likes: 645,
    isFlashSale: false,
    stockClaimed: 40,
    isBestSeller: false,
    isNew: true,
    description:
      'Compact architectural sling crafted from water-repellent pebble leather with magnetic Fidlock hardware.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Espresso', hex: '#3B2F2F' },
      { name: 'Noir', hex: '#171717' },
    ],
    sizes: ['One Size'],
    specs: ['Capacity: 4.5L', 'Hardware: Magnetic alloy', 'Strap: Adjustable'],
  },
  {
    id: 'trx-elc-05',
    name: 'Smart Digital Watch',
    brand: 'TRX Lab',
    category: 'Electronics',
    price: 699,
    originalPrice: 829,
    rating: 4.8,
    reviewCount: 276,
    likes: 1080,
    isFlashSale: true,
    stockClaimed: 59,
    isBestSeller: true,
    isNew: true,
    description:
      'Sapphire crystal display, titanium bezel, multi-band GPS, and 14-day battery endurance.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Titanium', hex: '#9CA3AF' },
      { name: 'Graphite', hex: '#1F2937' },
    ],
    sizes: ['41mm', '45mm'],
    specs: ['Water Resistance: 5 ATM', 'Display: Always-on AMOLED', 'Battery: 14 days'],
  },
  {
    id: 'trx-fsh-06',
    name: 'Essential Running Jacket',
    brand: 'TRX Atelier',
    category: 'Fashion',
    price: 329,
    originalPrice: 399,
    rating: 4.6,
    reviewCount: 94,
    likes: 430,
    isFlashSale: false,
    stockClaimed: 35,
    isBestSeller: false,
    isNew: false,
    description:
      'Featherweight windproof shell with laser-perforated back ventilation and packable chest pocket.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Ash', hex: '#A3A3A3' },
      { name: 'Black', hex: '#171717' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['Finish: DWR Water-repellent', 'Weight: 145g', 'Packable: Yes'],
  },
  {
    id: 'trx-acc-07',
    name: 'Minimalist Sunglasses',
    brand: 'TRX Optics',
    category: 'Accessories',
    price: 249,
    originalPrice: 299,
    rating: 4.7,
    reviewCount: 118,
    likes: 512,
    isFlashSale: false,
    stockClaimed: 28,
    isBestSeller: false,
    isNew: true,
    description:
      'Bio-acetate frames with Carl Zeiss polarized lenses offering 100% UVA/UVB protection.',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Tortoise', hex: '#5C4033' },
      { name: 'Pitch', hex: '#171717' },
    ],
    sizes: ['One Size'],
    specs: ['Lens: Polarized UV400', 'Frame: Bio-acetate', 'Hinges: 5-barrel'],
  },
  {
    id: 'trx-lif-08',
    name: 'Premium Everyday Backpack',
    brand: 'TRX Carry',
    category: 'Lifestyle',
    price: 499,
    originalPrice: 599,
    rating: 4.9,
    reviewCount: 231,
    likes: 970,
    isFlashSale: false,
    stockClaimed: 50,
    isBestSeller: false,
    isNew: false,
    description:
      '22L weatherproof commuter pack with suspended 16-inch laptop vault and hidden passport pocket.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Slate', hex: '#4B5563' },
      { name: 'Black', hex: '#171717' },
    ],
    sizes: ['22L'],
    specs: ['Laptop: Up to 16"', 'Fabric: 840D Ballistic', 'Zippers: YKK AquaGuard'],
  },
];

const CATEGORIES = ['All', 'Sneakers', 'Fashion', 'Electronics', 'Accessories', 'Lifestyle'];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    type: 'order',
    title: 'Order #TRX-8042 Shipped',
    body: 'Your Minimal Everyday Sneakers departed the Kuala Lumpur hub.',
    time: '12m ago',
    read: false,
  },
  {
    id: 'n-2',
    type: 'promo',
    title: 'Flash Sale: Up to 25% Off',
    body: 'Use code TRX15 at checkout for an extra 15% off today.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n-3',
    type: 'payment',
    title: 'Payment Confirmed',
    body: 'Apple Pay authorization of RM 389.00 succeeded.',
    time: 'Yesterday',
    read: true,
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Alex Morgan',
    phone: '+60 12-345 6789',
    street: '18 Jalan Bukit Bintang, Suite 12A',
    city: 'Kuala Lumpur, 55100',
    isDefault: true,
  },
];

// Normalizes merchant-feed / API JSON rows (grouped by item_group_id) into TRX product records
const SAMPLE_API_RESPONSE = {
  success: true,
  data: [
    {
      title: 'Apple iPad mini (A20 Pro) – 2026',
      description:
        'Apple iPad mini (A20 Pro) generasi 2026 dengan chip A20 Pro. Tersedia dalam pilihan warna resmi Midnight dan Starlight.',
      brand: 'Apple',
      item_group_id: 'appleipadminia20pro',
      availability: 'in stock',
      condition: 'new',
      link: 'https://appletheexchangetrx.vercel.app/appleipadminia20pro',
      google_product_category: 'Electronics > Computers > Tablet Computers',
      product_type: 'Apple iPad',
      rich_text_description:
        '<p><strong>Apple iPad mini (A20 Pro) – 2026</strong>.</p><p><strong>Chip:</strong> A20 Pro</p><p><strong>Warna resmi:</strong> Midnight, Starlight</p><p><strong>Storage / Connectivity:</strong> 128GB Wi-Fi</p>',
      custom_label_0: 'flash_sale',
      id: 'appleipadminia20promidnight128gbwifi',
      size: '128GB Wi-Fi',
      color: 'Blue Haze',
      price: 2999,
      sale_price: null,
      image_link: 'https://www.hellostore.id/cdn/shop/files/iPhoneAir_1.png?v=1759902080',
      additional_image_link: null,
      quantity_to_sell_on_facebook: 0,
    },
    {
      title: 'Apple iPad mini (A20 Pro) – 2026',
      description:
        'Apple iPad mini (A20 Pro) generasi 2026 dengan chip A20 Pro. Tersedia dalam pilihan warna resmi Midnight dan Starlight.',
      brand: 'Apple',
      item_group_id: 'appleipadminia20pro',
      availability: 'in stock',
      condition: 'new',
      link: 'https://appletheexchangetrx.vercel.app/appleipadminia20pro',
      google_product_category: 'Electronics > Computers > Tablet Computers',
      product_type: 'Apple iPad',
      rich_text_description:
        '<p><strong>Apple iPad mini (A20 Pro) – 2026</strong>.</p><p><strong>Chip:</strong> A20 Pro</p><p><strong>Warna resmi:</strong> Midnight, Starlight</p><p><strong>Storage / Connectivity:</strong> 128GB Wi-Fi</p>',
      custom_label_0: 'flash_sale',
      id: 'appleipadminia20prostarlight128gbwifi',
      size: '128GB Wi-Fi',
      color: 'Metallic Pale',
      price: 2999,
      sale_price: null,
      image_link: 'https://www.hellostore.id/cdn/shop/files/iPhoneAir_1.png?v=1759902080',
      additional_image_link: null,
      quantity_to_sell_on_facebook: 0,
    },
    {
      title: 'Apple iPad mini (A20 Pro) – 2026',
      description:
        'Apple iPad mini (A20 Pro) generasi 2026 dengan chip A20 Pro. Tersedia dalam pilihan warna resmi Midnight dan Starlight.',
      brand: 'Apple',
      item_group_id: 'appleipadminia20pro',
      availability: 'in stock',
      condition: 'new',
      link: 'https://appletheexchangetrx.vercel.app/appleipadminia20pro',
      google_product_category: 'Electronics > Computers > Tablet Computers',
      product_type: 'Apple iPad',
      rich_text_description:
        '<p><strong>Apple iPad mini (A20 Pro) – 2026</strong>.</p><p><strong>Chip:</strong> A20 Pro</p><p><strong>Warna resmi:</strong> Midnight, Starlight</p><p><strong>Storage / Connectivity:</strong> 128GB Wi-Fi</p>',
      custom_label_0: 'flash_sale',
      id: 'appleipadminia20probluehaze256gbwifi',
      size: '256GB Wi-Fi',
      color: 'Blue Haze',
      price: 3499,
      sale_price: null,
      image_link: 'https://www.hellostore.id/cdn/shop/files/iPhoneAir_1.png?v=1759902080',
      additional_image_link: null,
      quantity_to_sell_on_facebook: 0,
    },
  ],
};

const COLOR_SWATCH_MAP = {
  'blue haze': '#6B8CAE',
  'metallic pale': '#D8D9DD',
  midnight: '#1D1D1F',
  starlight: '#F2EDE4',
};

const stripHtml = (html) => (html ? String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '');

const normalizeApiProducts = (rows = []) => {
  const groups = new Map();
  for (const row of rows) {
    const groupId = row.item_group_id || row.id;
    if (!groups.has(groupId)) {
      groups.set(groupId, []);
    }
    groups.get(groupId).push(row);
  }

  return Array.from(groups.entries()).map(([groupId, variants], idx) => {
    const first = variants[0];
    const prices = variants.map((v) => Number(v.sale_price ?? v.price ?? 0)).filter((n) => n > 0);
    const originals = variants.map((v) => Number(v.price ?? 0)).filter((n) => n > 0);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxOriginal = originals.length ? Math.max(...originals) : minPrice;

    const images = Array.from(
      new Set(
        variants
          .flatMap((v) => [v.image_link, v.additional_image_link])
          .filter(Boolean)
      )
    );

    const colors = Array.from(
      new Map(
        variants
          .filter((v) => v.color)
          .map((v) => {
            const key = String(v.color).toLowerCase();
            return [key, { name: v.color, hex: COLOR_SWATCH_MAP[key] || '#86868B' }];
          })
      ).values()
    );

    const sizes = Array.from(new Set(variants.map((v) => v.size).filter(Boolean)));
    const category =
      first.product_type?.toLowerCase().includes('ipad') ||
      first.google_product_category?.toLowerCase().includes('electronics')
        ? 'Electronics'
        : first.product_type || 'Lifestyle';

    const cleanSpecs = stripHtml(first.rich_text_description);

    return {
      id: groupId || first.id,
      name: first.title,
      brand: first.brand || 'TRX',
      category,
      price: minPrice,
      originalPrice: maxOriginal > minPrice ? maxOriginal : minPrice,
      rating: 4.9,
      reviewCount: 128 + idx * 17,
      likes: 640 + idx * 110,
      isFlashSale: variants.some((v) => v.custom_label_0 === 'flash_sale'),
      stockClaimed: 72,
      isBestSeller: true,
      isNew: first.condition === 'new',
      availability: first.availability || 'in stock',
      link: first.link || '',
      description: first.description || cleanSpecs,
      images: images.length ? images : [PRODUCTS[0].images[0]],
      colors: colors.length ? colors : [{ name: 'Standard', hex: '#1D1D1F' }],
      sizes: sizes.length ? sizes : ['One Size'],
      specs: [
        `Condition: ${first.condition || 'new'}`,
        `Availability: ${first.availability || 'in stock'}`,
        cleanSpecs || `Category: ${first.product_type || category}`,
      ],
      variants,
    };
  });
};

const CATALOG_PRODUCTS = [
  ...normalizeApiProducts(SAMPLE_API_RESPONSE.success ? SAMPLE_API_RESPONSE.data : []),
  ...PRODUCTS,
];

const INITIAL_ORDER = {
  id: 'TRX-8042',
  date: 'Dec 18, 2026',
  status: 'Shipped',
  paymentMethod: 'Apple Pay •••• 4242',
  deliveryMethod: 'Express Courier (1–2 days)',
  address: INITIAL_ADDRESSES[0],
  items: [
    {
      productId: 'trx-snk-01',
      name: 'Minimal Everyday Sneakers',
      image: PRODUCTS[0].images[0],
      color: 'Chalk White',
      size: 'UK 9',
      qty: 1,
      price: 389,
    },
  ],
  subtotal: 389,
  shipping: 0,
  discount: 0,
  total: 389,
};

const HERO_SLIDES = [
  {
    tag: 'NEW DROP · 2026',
    title: 'Sculpted for daily motion.',
    subtitle: 'Minimalist footwear & acoustic gear.',
    cta: 'Shop Collection',
    category: 'Sneakers',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'STUDIO AUDIO',
    title: 'Silence, perfected.',
    subtitle: '42h ANC headphones with spatial clarity.',
    cta: 'Explore Audio',
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'ESSENTIALS',
    title: 'Heavyweight comfort.',
    subtitle: 'Organic cotton & weatherproof carry.',
    cta: 'Browse Apparel',
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80',
  },
];

// ============================================================================
// GLOBAL STYLES & ZOOM GUARD
// ============================================================================
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

      :root {
        --primary: #1D1D1F;
        --secondary: #6E6E73;
        --background: #F5F5F7;
        --surface: #FFFFFF;
        --border: #D2D2D7;
        --accent: #0071E3;
        --success: #34C759;
        --danger: #FF3B30;
        --muted: #86868B;
      }

      html, body, #root {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        overflow: hidden;
        touch-action: pan-x pan-y;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
        background-color: #E8E8ED;
        color: #1D1D1F;
        -webkit-tap-highlight-color: transparent;
      }

      input, textarea, select {
        font-size: 16px;
        font-family: inherit;
      }

      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }

      @keyframes fadeSlideIn {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-page {
        animation: fadeSlideIn 0.22s ease-out;
      }

      @keyframes popIn {
        from { opacity: 0; transform: translate(-50%, 10px) scale(0.96); }
        to { opacity: 1; transform: translate(-50%, 0) scale(1); }
      }
      .animate-pop {
        animation: popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
    `}</style>
  );
}

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================
function TrxLogo({ onClick }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 min-h-[44px] px-1 active:opacity-75 transition-opacity"
      aria-label="TRX Home"
    >
      {!imgFailed ? (
        <img
          src={LOGO_URL}
          alt="TRX"
          onError={() => setImgFailed(true)}
          className="h-7 w-auto object-contain"
        />
      ) : (
        <span className="inline-flex items-center gap-1.5 font-extrabold tracking-[-0.04em] text-[19px] text-[#1D1D1F]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0071E3]" />
          TRX
        </span>
      )}
    </button>
  );
}

function Badge({ children, variant = 'default' }) {
  const styles =
    variant === 'accent'
      ? 'bg-[#0071E3] text-white'
      : variant === 'danger'
        ? 'bg-[#FF3B30]/12 text-[#FF3B30]'
        : 'bg-[#F5F5F7] text-[#1D1D1F]';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold tracking-tight ${styles}`}
    >
      {children}
    </span>
  );
}

function PrimaryButton({ children, onClick, disabled, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full min-h-[52px] rounded-[16px] bg-[#0071E3] text-white font-semibold text-[15px] flex items-center justify-center gap-2 active:bg-[#0077ED] active:scale-[0.985] transition-all disabled:opacity-45 disabled:active:scale-100 ${className}`}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full min-h-[48px] rounded-[16px] bg-white text-[#1D1D1F] border border-[#D2D2D7]/80 font-semibold text-[14px] flex items-center justify-center gap-2 active:scale-[0.985] transition-all ${className}`}
    >
      {children}
    </button>
  );
}

function SectionHeader({ title, actionLabel, onAction, rightSlot }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#1D1D1F]">{title}</h2>
      {rightSlot ||
        (actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="text-[13px] font-semibold text-[#0071E3] hover:opacity-80 transition-opacity"
          >
            {actionLabel}
          </button>
        ))}
    </div>
  );
}

function SearchBar({ value, onChange, placeholder = 'Search TRX catalog...' }) {
  return (
    <div className="relative flex items-center">
      <Search className="w-4 h-4 text-[#6E6E73] absolute left-3.5 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-11 pl-10 pr-9 rounded-[14px] bg-white border border-[#D2D2D7]/80 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 w-7 h-7 flex items-center justify-center text-[#6E6E73]"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="inline-flex items-center rounded-[12px] border border-[#D2D2D7]/80 bg-white h-9">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="w-8 h-full flex items-center justify-center text-[#1D1D1F] disabled:opacity-35 active:scale-90"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="min-w-[28px] text-center text-[13px] font-bold tabular-nums">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="w-8 h-full flex items-center justify-center text-[#1D1D1F] disabled:opacity-35 active:scale-90"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ProductCard: Footer has no padding & no background, no Add to Cart button,
// no category, single-line truncated title, likes & reviews icons at bottom.
function ProductCard({ product, isWishlisted, onToggleWishlist, onOpen, showStockBar = false }) {
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="flex flex-col min-w-0 group">
      <div
        onClick={() => onOpen(product.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onOpen(product.id);
        }}
        className="relative aspect-square w-full rounded-[18px] overflow-hidden bg-[#F5F5F7] border border-[#D2D2D7]/60 cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        {discountPct > 0 && (
          <div className="absolute top-2.5 left-2.5">
            <Badge variant="accent">-{discountPct}%</Badge>
          </div>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label="Toggle wishlist"
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-[#FF3B30] text-[#FF3B30]' : 'text-[#1D1D1F]'
            }`}
          />
        </button>
      </div>

      {/* Footer: zero padding, zero background */}
      <div
        onClick={() => onOpen(product.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onOpen(product.id);
        }}
        className="mt-2 cursor-pointer min-w-0"
      >
        <h3 className="text-[13.5px] font-medium text-[#1D1D1F] truncate">{product.name}</h3>
        <div className="flex items-baseline gap-1.5 mt-0.5">
          <span className="text-[13.5px] font-bold text-[#1D1D1F] tabular-nums">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[11px] text-[#86868B] line-through tabular-nums">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {showStockBar && (
          <div className="mt-1.5">
            <div className="h-1.5 w-full rounded-full bg-[#E8E8ED] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0071E3]"
                style={{ width: `${product.stockClaimed || 65}%` }}
              />
            </div>
            <p className="text-[10px] font-semibold text-[#6E6E73] mt-0.5">
              {product.stockClaimed || 65}% claimed
            </p>
          </div>
        )}

        <div className="flex items-center gap-3 mt-1 text-[11px] text-[#6E6E73] tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Heart className="w-3 h-3 text-[#6E6E73]" />
            {product.likes}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="w-3 h-3 fill-[#1D1D1F] text-[#1D1D1F]" />
            {product.rating} ({product.reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HEADERS, BOTTOM NAVIGATION & BOTTOM ACTION
// ============================================================================
function MainHeader({ unreadCount, cartCount, onLogoClick, onOpenNotifications, onOpenCart }) {
  return (
    <header className="shrink-0 h-[62px] px-4 bg-[#F5F5F7]/90 backdrop-blur-md border-b border-[#D2D2D7]/70 flex items-center justify-between z-20">
      <TrxLogo onClick={onLogoClick} />
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-[#1D1D1F] active:bg-black/5 transition-colors"
        >
          <Bell className="w-[21px] h-[21px]" />
          {unreadCount > 0 && (
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF3B30] ring-2 ring-[#F5F5F7]" />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Cart"
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-[#1D1D1F] active:bg-black/5 transition-colors"
        >
          <ShoppingBag className="w-[21px] h-[21px]" />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0071E3] text-white text-[10px] font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

function StandaloneHeader({ cartCount, onBack, onLogoClick, onOpenCart }) {
  return (
    <header className="shrink-0 h-[62px] px-3 bg-white/90 backdrop-blur-md border-b border-[#D2D2D7]/70 grid grid-cols-3 items-center z-20">
      <div className="flex justify-start">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-11 h-11 rounded-full flex items-center justify-center text-[#0071E3] active:bg-black/5 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>
      <div className="flex justify-center">
        <TrxLogo onClick={onLogoClick} />
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Cart"
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-[#1D1D1F] active:bg-black/5 transition-colors"
        >
          <ShoppingBag className="w-[21px] h-[21px]" />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0071E3] text-white text-[10px] font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

function BottomNavigation({ currentRoute, onNavigate }) {
  const items = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="shrink-0 bg-white/90 backdrop-blur-md border-t border-[#D2D2D7]/70 px-2 pt-1.5 pb-[max(env(safe-area-inset-bottom),10px)] grid grid-cols-3 z-20"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = currentRoute === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-[14px] transition-colors ${
              active ? 'text-[#0071E3]' : 'text-[#86868B]'
            }`}
          >
            <div
              className={`px-3 py-0.5 rounded-full transition-colors ${
                active ? 'bg-[#0071E3]/12' : ''
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
            </div>
            <span className={`text-[11px] ${active ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function BottomAction({ children }) {
  return (
    <div className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#D2D2D7]/70 px-4 pt-3 pb-[max(env(safe-area-inset-bottom),14px)] z-20">
      {children}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const mainRef = useRef(null);

  // Navigation stack
  const [navStack, setNavStack] = useState([{ route: 'home', params: {} }]);
  const currentNav = navStack[navStack.length - 1];
  const currentRoute = currentNav.route;

  // Persistent state
  const [cart, setCart] = useState(() => safeReadStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() =>
    safeReadStorage(STORAGE_KEYS.WISHLIST, ['trx-snk-01', 'trx-elc-03'])
  );
  const [notifications, setNotifications] = useState(() =>
    safeReadStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [orders, setOrders] = useState(() =>
    safeReadStorage(STORAGE_KEYS.ORDERS, [INITIAL_ORDER])
  );
  const [addresses, setAddresses] = useState(() =>
    safeReadStorage(STORAGE_KEYS.ADDRESSES, INITIAL_ADDRESSES)
  );
  const [profile, setProfile] = useState(() =>
    safeReadStorage(STORAGE_KEYS.PROFILE, {
      name: 'Alex Morgan',
      email: 'alex.morgan@trxstore.com',
    })
  );

  // Shop Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Product Detail State
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [detailQty, setDetailQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [reviewsByProduct, setReviewsByProduct] = useState({
    'appleipadminia20pro': [
      { id: 'r-1', author: 'Daniel Lim', rating: 5, comment: 'Crisp display and fast A20 Pro performance.', date: '2d ago' },
      { id: 'r-2', author: 'Aina Razak', rating: 5, comment: 'Compact size fits easily in my sling bag.', date: '1w ago' },
    ],
  });
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Cart & Checkout State
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(
    () => safeReadStorage(STORAGE_KEYS.ADDRESSES, INITIAL_ADDRESSES)[0]?.id || 'addr-1'
  );
  const [deliveryMethod, setDeliveryMethod] = useState('express');
  const [paymentMethod, setPaymentMethod] = useState('apple-pay');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // UI enhancement states
  const [heroIdx, setHeroIdx] = useState(0);
  const [profileModal, setProfileModal] = useState(null); // 'wishlist' | 'edit' | 'addresses' | null
  const [variantSheetProduct, setVariantSheetProduct] = useState(null);
  const [sheetColor, setSheetColor] = useState('');
  const [sheetSize, setSheetSize] = useState('');
  const [sheetQty, setSheetQty] = useState(1);
  const [editForm, setEditForm] = useState(profile);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'Office',
    name: profile.name,
    phone: '+60 12-345 6789',
    street: '',
    city: '',
  });
  const [checkoutError, setCheckoutError] = useState('');
  const [toast, setToast] = useState(null);

  // Flash Sale Countdown (seconds)
  const [flashSeconds, setFlashSeconds] = useState(2 * 3600 + 47 * 60 + 19);

  // Sync localStorage
  useEffect(() => safeWriteStorage(STORAGE_KEYS.CART, cart), [cart]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.WISHLIST, wishlist), [wishlist]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.ORDERS, orders), [orders]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.NOTIFICATIONS, notifications), [notifications]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.ADDRESSES, addresses), [addresses]);
  useEffect(() => safeWriteStorage(STORAGE_KEYS.PROFILE, profile), [profile]);

  // Zoom prevention guards
  useEffect(() => {
    const preventPinch = (e) => {
      if (e.touches && e.touches.length > 1) e.preventDefault();
    };
    const preventWheelZoom = (e) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    };
    const preventGesture = (e) => e.preventDefault();

    document.addEventListener('touchstart', preventPinch, { passive: false });
    window.addEventListener('wheel', preventWheelZoom, { passive: false });
    document.addEventListener('gesturestart', preventGesture, { passive: false });

    return () => {
      document.removeEventListener('touchstart', preventPinch);
      window.removeEventListener('wheel', preventWheelZoom);
      document.removeEventListener('gesturestart', preventGesture);
    };
  }, []);

  // Flash Sale Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSeconds((prev) => (prev > 0 ? prev - 1 : 3 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance Hero Banner
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(heroTimer);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(window.__trxToastTimer);
    window.__trxToastTimer = window.setTimeout(() => setToast(null), 2400);
  };

  const openVariantSheet = (product) => {
    setVariantSheetProduct(product);
    setSheetColor(selectedColor || product.colors[0]?.name || '');
    setSheetSize(selectedSize || product.sizes[0] || '');
    setSheetQty(detailQty || 1);
  };

  const navigate = (route, params = {}) => {
    const mainRoutes = ['home', 'shop', 'profile', 'notifications'];
    if (mainRoutes.includes(route) && mainRoutes.includes(currentRoute)) {
      setNavStack([{ route, params }]);
    } else {
      setNavStack((prev) => [...prev, { route, params }]);
    }
    if (route === 'product' && params.productId) {
      const prod = CATALOG_PRODUCTS.find((p) => p.id === params.productId);
      if (prod) {
        setSelectedColor(prod.colors[0]?.name || '');
        setSelectedSize(prod.sizes[0] || '');
        setDetailQty(1);
        setActiveImageIdx(0);
        setShowFullDescription(false);
      }
    }
    requestAnimationFrame(() => {
      if (mainRef.current) mainRef.current.scrollTop = 0;
    });
  };

  const goBack = () => {
    if (navStack.length > 1) {
      setNavStack((prev) => prev.slice(0, -1));
    } else {
      navigate('home');
    }
  };

  const isStandalone = ['product', 'cart', 'checkout', 'orderDetail', 'addressForm'].includes(
    currentRoute
  );
  const unreadCount = notifications.filter((n) => !n.read).length;
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (product, color, size, qty = 1) => {
    const chosenColor = color || product.colors[0]?.name || 'Default';
    const chosenSize = size || product.sizes[0] || 'One Size';
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.color === chosenColor && i.size === chosenSize
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty, selected: true };
        return next;
      }
      return [
        ...prev,
        {
          key: `${product.id}-${chosenColor}-${chosenSize}`,
          productId: product.id,
          name: product.name,
          image: product.images[0],
          price: product.price,
          color: chosenColor,
          size: chosenSize,
          qty,
          selected: true,
        },
      ];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (key, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  };

  const toggleCartSelect = (key) => {
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, selected: !i.selected } : i)));
  };

  // Filtered products
  const filteredProducts = useMemo(() => {
    let list = [...CATALOG_PRODUCTS];
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  // Totals
  const selectedCartItems = cart.filter((i) => i.selected);
  const subtotal = selectedCartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedCoupon ? Math.round(subtotal * 0.15) : 0;
  const shippingFee =
    selectedCartItems.length === 0
      ? 0
      : deliveryMethod === 'express'
        ? subtotal >= 350
          ? 0
          : 15
        : 0;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'TRX15') {
      setAppliedCoupon('TRX15');
      showToast('Coupon TRX15 applied (15% off)');
    } else {
      showToast('Try code TRX15 for 15% off', 'danger');
    }
  };

  const handlePlaceOrder = () => {
    if (selectedCartItems.length === 0 || isPlacingOrder) return;
    const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
    if (!addr || !addr.street.trim() || !addr.city.trim()) {
      setCheckoutError('Please select or add a complete shipping address.');
      showToast('Complete shipping address required', 'danger');
      return;
    }
    setCheckoutError('');
    setIsPlacingOrder(true);
    setTimeout(() => {
      const newOrder = {
        id: `TRX-${Math.floor(1000 + Math.random() * 9000)}`,
        date: 'Just now',
        status: 'Processing',
        paymentMethod:
          paymentMethod === 'apple-pay'
            ? 'Apple Pay •••• 4242'
            : paymentMethod === 'fpx'
              ? 'FPX Online Banking'
              : 'Card •••• 8819',
        deliveryMethod:
          deliveryMethod === 'express' ? 'Express Courier (1–2 days)' : 'Standard Delivery (3–5 days)',
        address: addr,
        items: selectedCartItems.map((i) => ({
          productId: i.productId,
          name: i.name,
          image: i.image,
          color: i.color,
          size: i.size,
          qty: i.qty,
          price: i.price,
        })),
        subtotal,
        shipping: shippingFee,
        discount,
        total: grandTotal,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart((prev) => prev.filter((i) => !i.selected));
      setAppliedCoupon(null);
      setCouponInput('');
      setIsPlacingOrder(false);
      showToast(`Order ${newOrder.id} confirmed!`);
      navigate('orderDetail', { orderId: newOrder.id });
    }, 650);
  };

  const formatCountdown = (totalSec) => {
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  // ==========================================================================
  // PAGE RENDERERS
  // ==========================================================================
  const renderHome = () => {
    const activeHero = HERO_SLIDES[heroIdx] || HERO_SLIDES[0];
    const flashProducts = CATALOG_PRODUCTS.filter((p) => p.isFlashSale);
    const newArrivals = CATALOG_PRODUCTS.filter((p) => p.isNew);
    const recommended = CATALOG_PRODUCTS.filter((p) => !p.isBestSeller).slice(0, 4);

    return (
      <div className="px-4 py-4 space-y-6 animate-page pb-8">
        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#737373]">
              Good morning, {profile.name.split(' ')[0]}
            </p>
            <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[#171717]">
              Curated essentials.
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border border-[#EEEEEE] bg-white shrink-0 active:scale-95 transition-transform"
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80"
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </button>
        </div>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search sneakers, audio, apparel..."
        />
        {searchQuery.trim() && (
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-3 space-y-2">
            <div className="flex items-center justify-between text-[12px] text-[#737373]">
              <span>Results for "{searchQuery}"</span>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="font-semibold text-[#171717]"
              >
                View all
              </button>
            </div>
            {filteredProducts.length === 0 ? (
              <p className="text-[13px] text-[#737373] py-2">No matching products found.</p>
            ) : (
              filteredProducts.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate('product', { productId: p.id })}
                  className="w-full flex items-center gap-3 p-1.5 rounded-[12px] hover:bg-[#F8F8F7] text-left"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-11 h-11 rounded-[10px] object-cover bg-[#F4F4F2]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold truncate">{p.name}</p>
                    <p className="text-[12px] text-[#737373]">{formatPrice(p.price)}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {/* Hero Banner Slider */}
        <div className="relative rounded-[22px] overflow-hidden bg-[#1D1D1F] text-white aspect-[16/10] border border-[#D2D2D7]/40">
          <img
            src={activeHero.image}
            alt={activeHero.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 flex flex-col justify-end">
            <span className="text-[10.5px] font-extrabold tracking-wider uppercase text-[#2997FF]">
              {activeHero.tag}
            </span>
            <h2 className="text-[20px] font-extrabold tracking-[-0.02em] leading-tight mt-0.5">
              {activeHero.title}
            </h2>
            <p className="text-[12.5px] text-white/80 mt-0.5">{activeHero.subtitle}</p>
            <div className="flex items-center justify-between mt-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(activeHero.category);
                  navigate('shop');
                }}
                className="px-3.5 py-2 rounded-full bg-white text-[#1D1D1F] text-[12px] font-bold active:scale-95 transition-transform"
              >
                {activeHero.cta}
              </button>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.tag}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setHeroIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === heroIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Shop by Category */}
        <div>
          <SectionHeader
            title="Shop by Category"
            actionLabel="All"
            onAction={() => {
              setSelectedCategory('All');
              navigate('shop');
            }}
          />
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  navigate('shop');
                }}
                className="shrink-0 px-4 py-2.5 rounded-[14px] bg-white border border-[#D2D2D7]/70 text-[12.5px] font-semibold text-[#1D1D1F] hover:border-[#0071E3] active:scale-95 transition-all"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Flash Sale Section */}
        <div className="bg-white rounded-[22px] border border-[#D2D2D7]/70 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-[10px] bg-[#0071E3] text-white flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-[15.5px] font-extrabold tracking-[-0.02em] leading-none">
                  Flash Sale
                </h2>
                <p className="text-[11px] text-[#6E6E73] mt-0.5">Limited stock · TRX deals</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-[#1D1D1F] text-white px-2.5 py-1 rounded-full text-[11px] font-extrabold tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#0071E3]" />
              {formatCountdown(flashSeconds)}
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {flashProducts.map((prod) => (
              <div key={prod.id} className="w-[152px] shrink-0">
                <ProductCard
                  product={prod}
                  isWishlisted={wishlist.includes(prod.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpen={(id) => navigate('product', { productId: id })}
                  showStockBar
                />
              </div>
            ))}
          </div>
        </div>

        {/* Best Sellers Grid */}
        <div>
          <SectionHeader
            title="Best Sellers"
            actionLabel="See all"
            onAction={() => navigate('shop')}
          />
          <div className="grid grid-cols-2 gap-3">
            {CATALOG_PRODUCTS.filter((p) => p.isBestSeller)
              .slice(0, 4)
              .map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isWishlisted={wishlist.includes(prod.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpen={(id) => navigate('product', { productId: id })}
                />
              ))}
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="rounded-[20px] bg-[#1D1D1F] text-white p-4 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#2997FF] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Member Voucher
            </span>
            <p className="text-[15px] font-bold">Extra 15% off with TRX15</p>
            <p className="text-[11.5px] text-white/70">Free Express shipping over RM 350.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="shrink-0 px-3.5 py-2.5 rounded-[14px] bg-[#0071E3] text-white text-[12px] font-extrabold active:scale-95 transition-transform"
          >
            Claim
          </button>
        </div>

        {/* New Arrivals Carousel */}
        <div>
          <SectionHeader
            title="New Arrivals"
            actionLabel="Shop all"
            onAction={() => {
              setSortBy('rating');
              navigate('shop');
            }}
          />
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            {newArrivals.map((prod) => (
              <div key={prod.id} className="w-[168px] shrink-0">
                <ProductCard
                  product={prod}
                  isWishlisted={wishlist.includes(prod.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpen={(id) => navigate('product', { productId: id })}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recommended For You */}
        <div>
          <SectionHeader title="Recommended for You" />
          <div className="grid grid-cols-2 gap-3">
            {recommended.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                isWishlisted={wishlist.includes(prod.id)}
                onToggleWishlist={toggleWishlist}
                onOpen={(id) => navigate('product', { productId: id })}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderShop = () => (
    <div className="px-4 py-4 space-y-4 animate-page pb-8">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.03em]">Shop</h1>
        <span className="text-[12px] font-medium text-[#737373] tabular-nums">
          {filteredProducts.length} items
        </span>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search catalog..." />

      {/* Category Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-colors ${
                active
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-white text-[#1D1D1F] border border-[#D2D2D7]/70'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sort Row */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#737373]">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Sort by
        </span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-white border border-[#EEEEEE] rounded-[12px] px-3 py-1.5 text-[12.5px] font-semibold text-[#171717] focus:outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-8 text-center space-y-2">
          <p className="text-[15px] font-bold">No products found</p>
          <p className="text-[13px] text-[#737373]">Try clearing your search or category filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-2 px-4 py-2 rounded-full bg-[#171717] text-white text-[12.5px] font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlist.includes(prod.id)}
              onToggleWishlist={toggleWishlist}
              onOpen={(id) => navigate('product', { productId: id })}
            />
          ))}
        </div>
      )}
    </div>
  );

  const renderProfile = () => {
    const menuItems = [
      {
        icon: Package,
        label: 'My Orders',
        sub: `${orders.length} order${orders.length > 1 ? 's' : ''}`,
        action: () => navigate('orderDetail', { orderId: orders[0]?.id }),
      },
      {
        icon: Heart,
        label: 'Wishlist',
        sub: `${wishlist.length} saved`,
        action: () => setProfileModal('wishlist'),
      },
      {
        icon: MapPin,
        label: 'Shipping Addresses',
        sub: `${addresses.length} saved`,
        action: () => setProfileModal('addresses'),
      },
      {
        icon: CreditCard,
        label: 'Payment Methods',
        sub: 'Apple Pay, FPX',
        action: () => showToast('Apple Pay set as primary'),
      },
      {
        icon: Settings,
        label: 'Settings',
        sub: 'Notifications & privacy',
        action: () => navigate('notifications'),
      },
      {
        icon: HelpCircle,
        label: 'Help Center',
        sub: '24/7 concierge support',
        action: () => showToast('TRX Concierge is online'),
      },
    ];

    return (
      <div className="px-4 py-4 space-y-5 animate-page pb-8">
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border border-[#EEEEEE] shrink-0">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[18px] font-bold truncate">{profile.name}</h2>
              <Badge variant="accent">PRO</Badge>
            </div>
            <p className="text-[13px] text-[#737373] truncate">{profile.email}</p>
            <button
              type="button"
              onClick={() => {
                setEditForm({ name: profile.name, email: profile.email });
                setProfileModal('edit');
              }}
              className="mt-1.5 text-[12px] font-semibold text-[#171717] underline underline-offset-2"
            >
              Edit Profile
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#EEEEEE] divide-y divide-[#EEEEEE] overflow-hidden">
          {menuItems.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.label}
                type="button"
                onClick={m.action}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left active:bg-[#F8F8F7] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[12px] bg-[#F8F8F7] flex items-center justify-center text-[#171717]">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#171717]">{m.label}</p>
                    <p className="text-[12px] text-[#737373]">{m.sub}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#A3A3A3]" />
              </button>
            );
          })}
        </div>

        <SecondaryButton onClick={() => showToast('Signed out of session')}>
          <LogOut className="w-4 h-4 text-[#EF4444]" />
          <span className="text-[#EF4444]">Sign Out</span>
        </SecondaryButton>
      </div>
    );
  };

  const renderNotifications = () => (
    <div className="px-4 py-4 space-y-4 animate-page pb-8">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.03em]">Notifications</h1>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
              showToast('All marked as read');
            }}
            className="text-[12.5px] font-semibold text-[#171717] underline"
          >
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-10 text-center space-y-2">
          <Bell className="w-8 h-8 mx-auto text-[#A3A3A3]" />
          <p className="text-[15px] font-bold">No notifications</p>
          <p className="text-[13px] text-[#737373]">Order updates and drops appear here.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() =>
                setNotifications((prev) =>
                  prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                )
              }
              className={`w-full text-left p-4 rounded-[18px] border transition-colors ${
                n.read ? 'bg-white border-[#EEEEEE]' : 'bg-white border-[#171717]/20'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#D9FF43] ring-1 ring-[#171717]" />}
                  <p className="text-[14px] font-bold text-[#171717]">{n.title}</p>
                </div>
                <span className="text-[11px] text-[#A3A3A3] shrink-0">{n.time}</span>
              </div>
              <p className="text-[13px] text-[#737373] mt-1">{n.body}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const activeProduct = useMemo(
    () => CATALOG_PRODUCTS.find((p) => p.id === currentNav.params?.productId) || CATALOG_PRODUCTS[0],
    [currentNav.params]
  );

  const resolvedVariantPrice = useMemo(() => {
    const product = activeProduct;
    const colorName = (selectedColor || product.colors[0]?.name || '').toLowerCase();
    const sizeName = selectedSize || product.sizes[0] || '';
    const variants = product.variants || [];
    const exact = variants.find(
      (v) =>
        (!v.color || String(v.color).toLowerCase() === colorName) &&
        (!v.size || v.size === sizeName)
    );
    const match = exact || variants.find((v) => v.size === sizeName);
    if (match) {
      return Number(match.sale_price ?? match.price ?? product.price);
    }
    return product.price;
  }, [activeProduct, selectedColor, selectedSize]);

  const renderProductDetail = () => {
    const product = activeProduct;
    const effectivePrice = resolvedVariantPrice;
    const discountPct =
      product.originalPrice > effectivePrice
        ? Math.round(((product.originalPrice - effectivePrice) / product.originalPrice) * 100)
        : 0;

    // Derive structured key features from rich_text_description / specs / catalog fields
    const rawRich = product.variants?.[0]?.rich_text_description || '';
    const parsedRichItems = rawRich
      ? rawRich
          .replace(/<\/p>/gi, '\n')
          .replace(/<[^>]+>/g, '')
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
      : [];

    const featureItems = Array.from(
      new Set([
        ...parsedRichItems,
        ...(product.specs || []),
        `Category: ${product.category}`,
        `Condition: ${product.variants?.[0]?.condition || 'New'}`,
      ])
    ).slice(0, 6);

    const productReviews = reviewsByProduct[product.id] || [
      {
        id: 'r-default',
        author: 'Sarah Tan',
        rating: 5,
        comment: 'Build quality feels solid and delivery was prompt.',
        date: '3d ago',
      },
    ];
    const relatedProducts = CATALOG_PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    ).slice(0, 4);
    const fallbackRelated =
      relatedProducts.length > 0
        ? relatedProducts
        : CATALOG_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

    const handleSubmitReview = (e) => {
      e.preventDefault();
      if (!reviewComment.trim()) {
        showToast('Please write a review comment', 'danger');
        return;
      }
      const nextReview = {
        id: `r-${Date.now()}`,
        author: reviewAuthor.trim() || profile.name,
        rating: reviewRating,
        comment: reviewComment.trim(),
        date: 'Just now',
      };
      setReviewsByProduct((prev) => ({
        ...prev,
        [product.id]: [nextReview, ...(prev[product.id] || productReviews)],
      }));
      setReviewAuthor('');
      setReviewComment('');
      setReviewRating(5);
      showToast('Review submitted');
    };

    return (
      <div className="animate-page pb-6">
        {/* Image Gallery */}
        <div className="relative aspect-square bg-[#EFEFED]">
          <img
            src={product.images[activeImageIdx] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Save product"
            className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center active:scale-90 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${
                wishlist.includes(product.id) ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#171717]'
              }`}
            />
          </button>
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeImageIdx ? 'w-5 bg-[#171717]' : 'w-1.5 bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-5 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#737373]">
                {product.brand} · {product.category}
              </span>
              <div className="flex items-center gap-1.5">
                <Badge>{product.availability || 'in stock'}</Badge>
                {discountPct > 0 && <Badge variant="accent">Save {discountPct}%</Badge>}
              </div>
            </div>
            <h1 className="text-[21px] font-bold tracking-[-0.02em] mt-1">{product.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-[20px] font-extrabold tabular-nums">
                {formatPrice(effectivePrice)}
              </span>
              {product.originalPrice > effectivePrice && (
                <span className="text-[14px] text-[#A3A3A3] line-through tabular-nums">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#737373]">
                <Star className="w-3.5 h-3.5 fill-[#171717] text-[#171717]" />
                {product.rating} ({product.reviewCount + productReviews.length})
              </span>
            </div>
          </div>

          <p className="text-[13.5px] leading-relaxed text-[#525252]">{product.description}</p>

          {/* Color Selector */}
          <div className="space-y-2">
            <p className="text-[12.5px] font-bold">
              Color: <span className="font-medium text-[#737373]">{selectedColor || product.colors[0]?.name}</span>
            </p>
            <div className="flex gap-2.5 flex-wrap">
              {product.colors.map((c) => {
                const active = (selectedColor || product.colors[0]?.name) === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`px-3 py-2 rounded-[12px] border flex items-center gap-2 text-[12.5px] font-semibold ${
                      active ? 'border-[#0071E3] bg-[#0071E3]/8 text-[#0071E3]' : 'border-[#EEEEEE] bg-white'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2">
            <p className="text-[12.5px] font-bold">Size / Edition</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const active = (selectedSize || product.sizes[0]) === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[54px] h-10 px-3 rounded-[12px] border text-[12.5px] font-bold ${
                      active
                        ? 'bg-[#0071E3] text-white border-[#0071E3]'
                        : 'bg-white text-[#1D1D1F] border-[#D2D2D7]/70'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Complete Description & Key Features (below color & size selectors) */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[13.5px] font-bold text-[#1D1D1F]">Product Overview & Features</p>
              {product.description && product.description.length > 130 && (
                <button
                  type="button"
                  onClick={() => setShowFullDescription((prev) => !prev)}
                  className="text-[12px] font-semibold text-[#0071E3]"
                >
                  {showFullDescription ? 'Show less' : 'Read more'}
                </button>
              )}
            </div>

            <p
              className={`text-[13px] leading-relaxed text-[#525252] ${
                showFullDescription ? '' : 'line-clamp-3'
              }`}
            >
              {product.description}
            </p>

            <div className="pt-2 border-t border-[#F5F5F7] space-y-2">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#6E6E73]">
                Key Features
              </p>
              <ul className="space-y-2">
                {featureItems.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2.5 text-[12.5px] text-[#1D1D1F]">
                    <span className="w-5 h-5 rounded-full bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.8]" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[13px] font-bold">Quantity</span>
            <QuantitySelector value={detailQty} onChange={setDetailQty} />
          </div>

          {/* Specs */}
          <div className="bg-[#F8F8F7] rounded-[18px] p-4 space-y-2">
            <p className="text-[12.5px] font-bold">Specifications</p>
            {product.specs.map((spec) => (
              <div key={spec} className="flex items-start gap-2 text-[12.5px] text-[#525252]">
                <Check className="w-3.5 h-3.5 text-[#171717] shrink-0 mt-0.5" />
                <span>{spec}</span>
              </div>
            ))}
          </div>

          {/* Delivery Info */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white rounded-[16px] border border-[#EEEEEE] p-3 flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#171717] shrink-0" />
              <span className="text-[11.5px] font-medium text-[#525252]">
                Free express over RM 350
              </span>
            </div>
            <div className="bg-white rounded-[16px] border border-[#EEEEEE] p-3 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#171717] shrink-0" />
              <span className="text-[11.5px] font-medium text-[#525252]">
                2-year TRX warranty
              </span>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-bold">Customer Reviews</p>
              <span className="text-[12px] font-semibold text-[#6E6E73]">
                {productReviews.length} reviews
              </span>
            </div>

            <div className="space-y-2.5">
              {productReviews.map((rev) => (
                <div key={rev.id} className="p-3 rounded-[14px] bg-[#F8F8F7] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-bold text-[#1D1D1F]">{rev.author}</span>
                    <span className="text-[11px] text-[#86868B]">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3 h-3 ${
                          idx < rev.rating
                            ? 'fill-[#1D1D1F] text-[#1D1D1F]'
                            : 'text-[#D2D2D7]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[12.5px] text-[#525252]">{rev.comment}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmitReview} className="pt-2 border-t border-[#EEEEEE] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold">Write a review</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= reviewRating
                            ? 'fill-[#0071E3] text-[#0071E3]'
                            : 'text-[#D2D2D7]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder={`Your name (${profile.name})`}
                className="w-full h-10 px-3 rounded-[12px] bg-[#F8F8F7] border border-[#EEEEEE] text-[13px] focus:outline-none focus:border-[#0071E3]"
              />
              <textarea
                rows={2}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience with this product..."
                className="w-full p-3 rounded-[12px] bg-[#F8F8F7] border border-[#EEEEEE] text-[13px] focus:outline-none focus:border-[#0071E3] resize-none"
              />
              <button
                type="submit"
                className="w-full h-10 rounded-[12px] bg-[#1D1D1F] text-white text-[13px] font-semibold active:scale-[0.99]"
              >
                Post Review
              </button>
            </form>
          </div>

          {/* Related Products */}
          <div className="space-y-3">
            <SectionHeader title="Related Products" />
            <div className="grid grid-cols-2 gap-3">
              {fallbackRelated.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  isWishlisted={wishlist.includes(rel.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpen={(id) => navigate('product', { productId: id })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCart = () => (
    <div className="px-4 py-4 space-y-4 animate-page pb-8">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.03em]">Cart</h1>
        <span className="text-[12.5px] text-[#737373]">{cart.length} items</span>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-[22px] border border-[#EEEEEE] p-10 text-center space-y-3">
          <ShoppingBag className="w-9 h-9 mx-auto text-[#A3A3A3]" />
          <p className="text-[16px] font-bold">Your cart is empty</p>
          <p className="text-[13px] text-[#737373]">
            Explore TRX footwear, audio, and daily essentials.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-5 py-2.5 rounded-full bg-[#171717] text-[#D9FF43] text-[13px] font-bold"
          >
            Browse Shop
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-2.5">
            {cart.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-[18px] border border-[#EEEEEE] p-3 flex gap-3"
              >
                <button
                  type="button"
                  onClick={() => toggleCartSelect(item.key)}
                  aria-label="Select item"
                  className={`self-center w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    item.selected
                      ? 'bg-[#171717] border-[#171717] text-[#D9FF43]'
                      : 'border-[#D4D4D4]'
                  }`}
                >
                  {item.selected && <Check className="w-3 h-3 stroke-[3]" />}
                </button>
                <img
                  src={item.image}
                  alt={item.name}
                  onClick={() => navigate('product', { productId: item.productId })}
                  className="w-20 h-20 rounded-[14px] object-cover bg-[#F4F4F2] shrink-0 cursor-pointer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold truncate">{item.name}</p>
                      <p className="text-[11.5px] text-[#737373]">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, 0)}
                      aria-label="Remove item"
                      className="text-[#A3A3A3] hover:text-[#EF4444] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <QuantitySelector
                      value={item.qty}
                      onChange={(q) => updateCartQty(item.key, q)}
                    />
                    <span className="text-[13.5px] font-bold tabular-nums">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-[12.5px] font-bold">
              <Tag className="w-4 h-4" /> Promo Code
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter TRX15"
                className="flex-1 h-10 px-3 rounded-[12px] bg-[#F8F8F7] border border-[#EEEEEE] text-[13.5px] uppercase focus:outline-none focus:border-[#171717]"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="px-4 h-10 rounded-[12px] bg-[#171717] text-white text-[13px] font-semibold"
              >
                Apply
              </button>
            </div>
            {appliedCoupon && (
              <p className="text-[12px] font-semibold text-[#16A34A]">
                {appliedCoupon} applied — saved {formatPrice(discount)}
              </p>
            )}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-2 text-[13px]">
            <div className="flex justify-between text-[#737373]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#16A34A] font-semibold">
                <span>Discount (TRX15)</span>
                <span className="tabular-nums">-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#737373]">
              <span>Estimated Shipping</span>
              <span className="tabular-nums">
                {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="pt-2 border-t border-[#EEEEEE] flex justify-between text-[15px] font-extrabold">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderCheckout = () => (
    <div className="px-4 py-4 space-y-5 animate-page pb-8">
      <h1 className="text-[22px] font-bold tracking-[-0.03em]">Checkout</h1>

      {/* Address */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-bold">Shipping Address</h2>
          <button
            type="button"
            onClick={() => {
              setNewAddress({
                label: 'Home',
                name: profile.name,
                phone: '+60 12-345 6789',
                street: '',
                city: '',
              });
              navigate('addressForm');
            }}
            className="text-[12px] font-semibold text-[#0071E3] hover:opacity-80"
          >
            + Add new
          </button>
        </div>

        {checkoutError && (
          <p className="text-[12px] font-semibold text-[#EF4444] bg-[#FEE2E2] px-3 py-2 rounded-[12px]">
            {checkoutError}
          </p>
        )}

        {addresses.map((addr) => {
          const active = addr.id === selectedAddressId;
          return (
            <button
              key={addr.id}
              type="button"
              onClick={() => setSelectedAddressId(addr.id)}
              className={`w-full text-left p-3.5 rounded-[16px] border ${
                active ? 'bg-white border-[#171717]' : 'bg-white border-[#EEEEEE]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[13.5px] font-bold">
                  {addr.label} · {addr.name}
                </span>
                {active && <CheckCircle2 className="w-4 h-4 text-[#171717]" />}
              </div>
              <p className="text-[12.5px] text-[#737373] mt-0.5">{addr.street}</p>
              <p className="text-[12px] text-[#737373]">{addr.city}</p>
            </button>
          );
        })}
      </div>

      {/* Delivery Method */}
      <div className="space-y-2">
        <h2 className="text-[14px] font-bold">Delivery Method</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'express', label: 'Express', sub: '1–2 days' },
            { id: 'standard', label: 'Standard', sub: '3–5 days · Free' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setDeliveryMethod(m.id)}
              className={`p-3 rounded-[16px] border text-left ${
                deliveryMethod === m.id
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-white text-[#171717] border-[#EEEEEE]'
              }`}
            >
              <p className="text-[13.5px] font-bold">{m.label}</p>
              <p
                className={`text-[11.5px] ${
                  deliveryMethod === m.id ? 'text-[#D9FF43]' : 'text-[#737373]'
                }`}
              >
                {m.sub}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="space-y-2">
        <h2 className="text-[14px] font-bold">Payment Method</h2>
        <div className="space-y-2">
          {[
            { id: 'apple-pay', label: 'Apple Pay', sub: 'Instant biometric checkout' },
            { id: 'fpx', label: 'FPX Online Banking', sub: 'Maybank, CIMB, RHB, Public Bank' },
            { id: 'card', label: 'Credit / Debit Card', sub: 'Visa or Mastercard' },
          ].map((pm) => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setPaymentMethod(pm.id)}
              className={`w-full p-3.5 rounded-[16px] border flex items-center justify-between text-left ${
                paymentMethod === pm.id ? 'bg-white border-[#171717]' : 'bg-white border-[#EEEEEE]'
              }`}
            >
              <div>
                <p className="text-[13.5px] font-bold">{pm.label}</p>
                <p className="text-[11.5px] text-[#737373]">{pm.sub}</p>
              </div>
              <span
                className={`w-4 h-4 rounded-full border-4 ${
                  paymentMethod === pm.id ? 'border-[#171717]' : 'border-[#D4D4D4]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-3 text-[13px]">
        <div className="flex items-center justify-between">
          <p className="text-[13.5px] font-bold">Order Summary</p>
          <span className="text-[12px] font-semibold text-[#6E6E73]">
            {selectedCartItems.reduce((sum, i) => sum + i.qty, 0)} item
            {selectedCartItems.reduce((sum, i) => sum + i.qty, 0) > 1 ? 's' : ''}
          </span>
        </div>

        {/* Selected Items List */}
        <div className="space-y-2.5 pb-2 border-b border-[#EEEEEE]">
          {selectedCartItems.map((item) => (
            <div key={item.key} className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-[12px] object-cover bg-[#F5F5F7] shrink-0 border border-[#D2D2D7]/50"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-[#1D1D1F] truncate">{item.name}</p>
                <p className="text-[11.5px] text-[#6E6E73]">
                  {item.color} · {item.size} · x{item.qty}
                </p>
              </div>
              <span className="text-[13px] font-bold text-[#1D1D1F] tabular-nums shrink-0">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between text-[#737373]">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-[#16A34A] font-semibold">
            <span>Discount</span>
            <span className="tabular-nums">-{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#737373]">
          <span>Shipping</span>
          <span className="tabular-nums">
            {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
          </span>
        </div>
        <div className="pt-2 border-t border-[#EEEEEE] flex justify-between text-[15px] font-extrabold">
          <span>Total Payment</span>
          <span className="tabular-nums">{formatPrice(grandTotal)}</span>
        </div>
      </div>
    </div>
  );

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === currentNav.params?.orderId) || orders[0] || INITIAL_ORDER,
    [orders, currentNav.params]
  );

  const renderOrderDetail = () => {
    const order = activeOrder;
    const steps = ['Processing', 'Shipped', 'Delivered'];
    const currentStepIdx = Math.max(0, steps.indexOf(order.status));

    return (
      <div className="px-4 py-5 space-y-5 animate-page pb-6">
        {orders.length > 1 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {orders.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => navigate('orderDetail', { orderId: o.id })}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-semibold border ${
                  o.id === order.id
                    ? 'bg-[#171717] text-[#D9FF43] border-[#171717]'
                    : 'bg-white text-[#171717] border-[#EEEEEE]'
                }`}
              >
                #{o.id}
              </button>
            ))}
          </div>
        )}

        <div className="bg-white rounded-[22px] border border-[#EEEEEE] p-5 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#D9FF43] text-[#171717] mx-auto flex items-center justify-center">
            <Check className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h1 className="text-[19px] font-bold">Order {order.status}</h1>
          <p className="text-[12.5px] text-[#737373]">
            #{order.id} · Placed {order.date}
          </p>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            {steps.map((step, idx) => {
              const done = idx <= currentStepIdx;
              return (
                <div key={step} className="space-y-1.5">
                  <div
                    className={`h-1.5 rounded-full ${done ? 'bg-[#171717]' : 'bg-[#EEEEEE]'}`}
                  />
                  <p
                    className={`text-[11.5px] ${
                      done ? 'font-bold text-[#171717]' : 'text-[#A3A3A3]'
                    }`}
                  >
                    {step}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-3">
          <p className="text-[13.5px] font-bold">Purchased Items</p>
          {order.items.map((item, idx) => (
            <div key={`${item.productId}-${idx}`} className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-[12px] object-cover bg-[#F4F4F2]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold truncate">{item.name}</p>
                <p className="text-[11.5px] text-[#737373]">
                  {item.color} · {item.size} · x{item.qty}
                </p>
              </div>
              <span className="text-[13px] font-bold tabular-nums">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        {/* Shipping & Payment */}
        <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-2 text-[13px]">
          <p className="font-bold">Delivery & Payment</p>
          <p className="text-[#737373]">
            {order.address?.name} · {order.address?.street}, {order.address?.city}
          </p>
          <p className="text-[#737373]">
            {order.deliveryMethod} · {order.paymentMethod}
          </p>
          <div className="pt-2 border-t border-[#EEEEEE] flex justify-between text-[15px] font-extrabold">
            <span>Total Paid</span>
            <span className="tabular-nums">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    );
  };

  const renderAddressForm = () => {
    const editingId = currentNav.params?.addressId || null;

    return (
      <div className="px-4 py-4 space-y-5 animate-page pb-8">
        <div>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[#1D1D1F]">
            {editingId ? 'Edit Address' : 'New Address'}
          </h1>
          <p className="text-[13px] text-[#6E6E73] mt-0.5">
            Enter your delivery details for fast checkout.
          </p>
        </div>

        {/* Label Preset Chips */}
        <div className="space-y-2">
          <p className="text-[12.5px] font-bold text-[#1D1D1F]">Address Label</p>
          <div className="flex gap-2 flex-wrap">
            {['Home', 'Office', 'Studio', 'Other'].map((label) => {
              const active = newAddress.label === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setNewAddress((a) => ({ ...a, label }))}
                  className={`px-4 py-2 rounded-full text-[12.5px] font-semibold border transition-colors ${
                    active
                      ? 'bg-[#0071E3] text-white border-[#0071E3]'
                      : 'bg-white text-[#1D1D1F] border-[#D2D2D7]/80'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Fields */}
        <div className="bg-white rounded-[20px] border border-[#D2D2D7]/70 p-4 space-y-3.5">
          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-[#6E6E73]">Recipient Name</label>
            <input
              type="text"
              value={newAddress.name}
              onChange={(e) => setNewAddress((a) => ({ ...a, name: e.target.value }))}
              placeholder="Full name"
              className="w-full h-11 px-3.5 rounded-[14px] bg-[#F5F5F7] border border-transparent focus:bg-white focus:border-[#0071E3] text-[14px] text-[#1D1D1F] focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-[#6E6E73]">Phone Number</label>
            <input
              type="tel"
              value={newAddress.phone}
              onChange={(e) => setNewAddress((a) => ({ ...a, phone: e.target.value }))}
              placeholder="+60 12-345 6789"
              className="w-full h-11 px-3.5 rounded-[14px] bg-[#F5F5F7] border border-transparent focus:bg-white focus:border-[#0071E3] text-[14px] text-[#1D1D1F] focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-[#6E6E73]">Street Address</label>
            <textarea
              rows={2}
              value={newAddress.street}
              onChange={(e) => setNewAddress((a) => ({ ...a, street: e.target.value }))}
              placeholder="Unit, floor, building, street name"
              className="w-full p-3.5 rounded-[14px] bg-[#F5F5F7] border border-transparent focus:bg-white focus:border-[#0071E3] text-[14px] text-[#1D1D1F] focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-[#6E6E73]">City & Postal Code</label>
            <input
              type="text"
              value={newAddress.city}
              onChange={(e) => setNewAddress((a) => ({ ...a, city: e.target.value }))}
              placeholder="Kuala Lumpur, 55100"
              className="w-full h-11 px-3.5 rounded-[14px] bg-[#F5F5F7] border border-transparent focus:bg-white focus:border-[#0071E3] text-[14px] text-[#1D1D1F] focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>
    );
  };

  // BottomAction per standalone page
  const renderBottomAction = () => {
    if (currentRoute === 'product') {
      const chosenColor = selectedColor || activeProduct.colors[0]?.name || 'Default';
      const chosenSize = selectedSize || activeProduct.sizes[0] || 'One Size';
      return (
        <BottomAction>
          <div className="flex items-center gap-2.5">
            <div className="shrink-0 pr-1">
              <p className="text-[10.5px] text-[#737373] font-medium">Price</p>
              <p className="text-[15px] font-extrabold tabular-nums">
                {formatPrice(resolvedVariantPrice * detailQty)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openVariantSheet(activeProduct)}
              className="flex-1 min-h-[52px] rounded-[16px] bg-[#0071E3] text-white font-semibold text-[14.5px] flex items-center justify-center active:bg-[#0077ED] active:scale-[0.985] transition-all"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(
                  { ...activeProduct, price: resolvedVariantPrice },
                  chosenColor,
                  chosenSize,
                  detailQty
                );
                navigate('checkout');
              }}
              className="flex-1 min-h-[52px] rounded-[16px] border border-[#1D1D1F] bg-white text-[#1D1D1F] font-semibold text-[14.5px] flex items-center justify-center active:scale-[0.985] transition-all"
            >
              Buy Now
            </button>
          </div>
        </BottomAction>
      );
    }
    if (currentRoute === 'cart' && cart.length > 0) {
      return (
        <BottomAction>
          <PrimaryButton
            disabled={selectedCartItems.length === 0}
            onClick={() => navigate('checkout')}
          >
            Checkout · {formatPrice(grandTotal)}
          </PrimaryButton>
        </BottomAction>
      );
    }
    if (currentRoute === 'checkout') {
      return (
        <BottomAction>
          <PrimaryButton
            disabled={selectedCartItems.length === 0 || isPlacingOrder}
            onClick={handlePlaceOrder}
          >
            {isPlacingOrder ? 'Placing Order...' : `Place Order · ${formatPrice(grandTotal)}`}
          </PrimaryButton>
        </BottomAction>
      );
    }
    if (currentRoute === 'orderDetail') {
      return (
        <BottomAction>
          <PrimaryButton
            onClick={() => {
              const first = activeOrder.items[0];
              const prod = CATALOG_PRODUCTS.find((p) => p.id === first?.productId) || CATALOG_PRODUCTS[0];
              addToCart(prod, first?.color, first?.size, first?.qty || 1);
              navigate('cart');
            }}
          >
            Buy Again
          </PrimaryButton>
        </BottomAction>
      );
    }
    if (currentRoute === 'addressForm') {
      const editingId = currentNav.params?.addressId || null;
      return (
        <BottomAction>
          <PrimaryButton
            onClick={() => {
              if (!newAddress.name.trim() || !newAddress.street.trim() || !newAddress.city.trim()) {
                showToast('Please complete required address fields', 'danger');
                return;
              }
              if (editingId) {
                setAddresses((prev) =>
                  prev.map((a) => (a.id === editingId ? { ...a, ...newAddress } : a))
                );
                showToast('Address updated');
              } else {
                const created = {
                  id: `addr-${Date.now()}`,
                  ...newAddress,
                  isDefault: addresses.length === 0,
                };
                setAddresses((prev) => [...prev, created]);
                setSelectedAddressId(created.id);
                setCheckoutError('');
                showToast('Address saved');
              }
              goBack();
            }}
          >
            {editingId ? 'Update Address' : 'Save Address'}
          </PrimaryButton>
        </BottomAction>
      );
    }
    return null;
  };

  return (
    <>
      <GlobalStyles />
      <div className="h-[100dvh] w-full flex justify-center overflow-hidden bg-[#E8E8ED]">
        <div className="AppLayout flex flex-col w-full max-w-[500px] h-full min-h-0 relative mx-auto overflow-hidden bg-[#F5F5F7] shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
          {/* Header */}
          {isStandalone ? (
            <StandaloneHeader
              cartCount={cartCount}
              onBack={goBack}
              onLogoClick={() => navigate('home')}
              onOpenCart={() => navigate('cart')}
            />
          ) : (
            <MainHeader
              unreadCount={unreadCount}
              cartCount={cartCount}
              onLogoClick={() => navigate('home')}
              onOpenNotifications={() => navigate('notifications')}
              onOpenCart={() => navigate('cart')}
            />
          )}

          {/* MainContent */}
          <main
            ref={mainRef}
            className="MainContent flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-y-contain no-scrollbar"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {currentRoute === 'home' && renderHome()}
            {currentRoute === 'shop' && renderShop()}
            {currentRoute === 'profile' && renderProfile()}
            {currentRoute === 'notifications' && renderNotifications()}
            {currentRoute === 'product' && renderProductDetail()}
            {currentRoute === 'cart' && renderCart()}
            {currentRoute === 'checkout' && renderCheckout()}
            {currentRoute === 'orderDetail' && renderOrderDetail()}
            {currentRoute === 'addressForm' && renderAddressForm()}
          </main>

          {/* Bottom Navigation or Bottom Action */}
          {!isStandalone ? (
            <BottomNavigation currentRoute={currentRoute} onNavigate={(r) => navigate(r)} />
          ) : (
            renderBottomAction()
          )}

          {/* Toast Notification */}
          {toast && (
            <div className="animate-pop absolute bottom-24 left-1/2 z-50 px-4 py-2.5 rounded-full shadow-lg text-[13px] font-semibold flex items-center gap-2 whitespace-nowrap bg-[#1D1D1F] text-white">
              <span
                className={`w-2 h-2 rounded-full ${
                  toast.type === 'danger' ? 'bg-[#FF3B30]' : 'bg-[#2997FF]'
                }`}
              />
              {toast.message}
            </div>
          )}

          {/* Add to Cart Variant BottomSheet */}
          {variantSheetProduct && (
            <div
              onClick={() => setVariantSheetProduct(null)}
              className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[2px] flex items-end"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full bg-white rounded-t-[24px] p-5 space-y-4 max-h-[80%] overflow-y-auto animate-page"
              >
                <div className="w-10 h-1 rounded-full bg-[#D2D2D7] mx-auto -mt-1 mb-1" />

                <div className="flex items-center gap-3">
                  <img
                    src={variantSheetProduct.images[0]}
                    alt={variantSheetProduct.name}
                    className="w-16 h-16 rounded-[14px] object-cover bg-[#F5F5F7] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-bold truncate text-[#1D1D1F]">
                      {variantSheetProduct.name}
                    </p>
                    <p className="text-[15px] font-extrabold text-[#0071E3] tabular-nums">
                      {formatPrice(variantSheetProduct.price * sheetQty)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVariantSheetProduct(null)}
                    aria-label="Close variant sheet"
                    className="w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Color Selection */}
                <div className="space-y-2">
                  <p className="text-[12.5px] font-bold text-[#1D1D1F]">
                    Color: <span className="font-medium text-[#6E6E73]">{sheetColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {variantSheetProduct.colors.map((c) => {
                      const active = sheetColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSheetColor(c.name)}
                          className={`px-3 py-2 rounded-[12px] border flex items-center gap-2 text-[12.5px] font-semibold ${
                            active
                              ? 'border-[#0071E3] bg-[#0071E3]/8 text-[#0071E3]'
                              : 'border-[#D2D2D7]/80 bg-white text-[#1D1D1F]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: c.hex }}
                          />
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="space-y-2">
                  <p className="text-[12.5px] font-bold text-[#1D1D1F]">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {variantSheetProduct.sizes.map((s) => {
                      const active = sheetSize === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSheetSize(s)}
                          className={`min-w-[54px] h-10 px-3 rounded-[12px] border text-[12.5px] font-bold ${
                            active
                              ? 'bg-[#0071E3] text-white border-[#0071E3]'
                              : 'bg-white text-[#1D1D1F] border-[#D2D2D7]/80'
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[13px] font-bold text-[#1D1D1F]">Quantity</span>
                  <QuantitySelector value={sheetQty} onChange={setSheetQty} />
                </div>

                <PrimaryButton
                  onClick={() => {
                    setSelectedColor(sheetColor);
                    setSelectedSize(sheetSize);
                    setDetailQty(sheetQty);
                    addToCart(variantSheetProduct, sheetColor, sheetSize, sheetQty);
                    setVariantSheetProduct(null);
                  }}
                >
                  Confirm & Add to Cart · {formatPrice(variantSheetProduct.price * sheetQty)}
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Profile Sheets (Wishlist / Edit / Addresses) */}
          {profileModal && (
            <div className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[2px] flex items-end">
              <div className="w-full bg-white rounded-t-[24px] p-5 space-y-4 max-h-[75%] overflow-y-auto animate-page">
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-bold capitalize">
                    {profileModal === 'edit' ? 'Edit Profile' : profileModal}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setProfileModal(null)}
                    className="w-8 h-8 rounded-full bg-[#F8F8F7] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {profileModal === 'edit' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full h-11 px-3.5 rounded-[14px] bg-[#F8F8F7] border border-[#EEEEEE] text-[14px]"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="Email address"
                      className="w-full h-11 px-3.5 rounded-[14px] bg-[#F8F8F7] border border-[#EEEEEE] text-[14px]"
                    />
                    <PrimaryButton
                      onClick={() => {
                        setProfile({
                          name: editForm.name.trim() || profile.name,
                          email: editForm.email.trim() || profile.email,
                        });
                        setProfileModal(null);
                        showToast('Profile updated');
                      }}
                    >
                      Save Changes
                    </PrimaryButton>
                  </div>
                )}

                {profileModal === 'wishlist' && (
                  <div className="space-y-2.5">
                    {wishlist.length === 0 ? (
                      <p className="text-[13px] text-[#737373] py-6 text-center">
                        No saved items yet.
                      </p>
                    ) : (
                      wishlist.map((id) => {
                        const p = CATALOG_PRODUCTS.find((item) => item.id === id);
                        if (!p) return null;
                        return (
                          <div
                            key={id}
                            className="flex items-center gap-3 p-2.5 rounded-[16px] border border-[#EEEEEE]"
                          >
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-14 h-14 rounded-[12px] object-cover bg-[#F4F4F2]"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[13.5px] font-semibold truncate">{p.name}</p>
                              <p className="text-[12.5px] font-bold">{formatPrice(p.price)}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setProfileModal(null);
                                navigate('product', { productId: p.id });
                              }}
                              className="px-3 py-1.5 rounded-full bg-[#171717] text-white text-[12px] font-semibold"
                            >
                              View
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {profileModal === 'addresses' && (
                  <div className="space-y-2.5">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-3.5 rounded-[16px] border border-[#EEEEEE] text-[13px] flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-bold">
                            {addr.label} · {addr.name}
                          </p>
                          <p className="text-[#737373] mt-0.5">{addr.street}</p>
                          <p className="text-[#737373]">{addr.city}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setNewAddress({
                              label: addr.label,
                              name: addr.name,
                              phone: addr.phone || '+60 12-345 6789',
                              street: addr.street,
                              city: addr.city,
                            });
                            setProfileModal(null);
                            navigate('addressForm', { addressId: addr.id });
                          }}
                          className="shrink-0 text-[12px] font-semibold text-[#0071E3]"
                        >
                          Edit
                        </button>
                      </div>
                    ))}
                    <PrimaryButton
                      onClick={() => {
                        setNewAddress({
                          label: 'Home',
                          name: profile.name,
                          phone: '+60 12-345 6789',
                          street: '',
                          city: '',
                        });
                        setProfileModal(null);
                        navigate('addressForm');
                      }}
                    >
                      + Add New Address
                    </PrimaryButton>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
