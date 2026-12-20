import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home as HomeIcon,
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
  CheckCircle2,
  Truck,
  ShieldCheck,
  CreditCard,
  MapPin,
  ChevronRight,
  Settings,
  HelpCircle,
  LogOut,
  Package,
  SlidersHorizontal,
  Sparkles,
  Tag,
  X,
  Clock,
  RefreshCw,
} from 'lucide-react';

// ============================================================================
// DESIGN SYSTEM TOKENS & GLOBAL STYLES
// ============================================================================
const GlobalStyles = () => (
  <style>{`
    :root {
      --primary: #171717;
      --secondary: #737373;
      --background: #F8F8F7;
      --surface: #FFFFFF;
      --border: #EEEEEE;
      --accent: #D9FF43;
      --success: #16A34A;
      --danger: #EF4444;
      --muted: #A3A3A3;
    }

    html, body, #root {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
      background-color: #E5E5E4;
      color: var(--primary);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      touch-action: pan-x pan-y;
    }

    input, textarea, select {
      font-size: 16px;
    }

    .app-shell {
      width: 100%;
      max-width: 500px;
      height: 100dvh;
      margin: 0 auto;
      position: relative;
      display: flex;
      flex-direction: column;
      background-color: var(--background);
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
    }

    .main-content {
      flex: 1;
      min-height: 0;
      width: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior-y: contain;
      -webkit-overflow-scrolling: touch;
      scroll-behavior: smooth;
    }

    .main-content::-webkit-scrollbar,
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .main-content, .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    .safe-top {
      padding-top: env(safe-area-inset-top, 0px);
    }
    .safe-bottom {
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-page {
      animation: fadeSlideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes popIn {
      0% { transform: scale(0.92); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-pop {
      animation: popIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
  `}</style>
);

// ============================================================================
// REALISTIC MOCK PRODUCT DATA
// ============================================================================
const CATEGORIES = ['All', 'Sneakers', 'Fashion', 'Electronics', 'Accessories', 'Lifestyle'];

const PRODUCTS = [
  {
    id: 'trx-01',
    name: 'Minimal Everyday Sneakers',
    brand: 'TRX Studio',
    category: 'Sneakers',
    price: 129,
    originalPrice: 165,
    rating: 4.9,
    reviews: 214,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    colors: ['#171717', '#F3F4F6', '#D4C5B9'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Engineered with full-grain Italian leather, recycled cork footbed, and a sculpted ultralight sole for effortless all-day movement.',
    specs: ['Full-grain calfskin upper', 'Memory foam insole', 'Hand-stitched cupsole', 'Weight: 290g'],
  },
  {
    id: 'trx-02',
    name: 'Wireless Noise Cancelling Headphones',
    brand: 'TRX Audio',
    category: 'Electronics',
    price: 249,
    originalPrice: 299,
    rating: 4.8,
    reviews: 412,
    isFeatured: true,
    isBestSeller: true,
    isNew: true,
    colors: ['#171717', '#E5E7EB', '#4B5563'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Adaptive active noise cancellation paired with custom 40mm acoustic drivers and 42 hours of uninterrupted playback.',
    specs: ['42h battery life', 'USB-C fast charge', 'Bluetooth 5.3 multipoint', 'Spatial Audio'],
  },
  {
    id: 'trx-03',
    name: 'Premium Oversized T-Shirt',
    brand: 'TRX Apparel',
    category: 'Fashion',
    price: 45,
    originalPrice: 60,
    rating: 4.7,
    reviews: 189,
    isFeatured: false,
    isBestSeller: true,
    isNew: true,
    colors: ['#171717', '#FFFFFF', '#52525B'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Cut in a relaxed boxy silhouette from heavyweight 280gsm organic cotton jersey with a refined ribbed collar.',
    specs: ['100% Organic Cotton (280gsm)', 'Pre-shrunk finish', 'Dropped shoulders', 'Made in Portugal'],
  },
  {
    id: 'trx-04',
    name: 'Smart Digital Watch Series X',
    brand: 'TRX Tech',
    category: 'Electronics',
    price: 319,
    originalPrice: 379,
    rating: 4.9,
    reviews: 328,
    isFeatured: true,
    isBestSeller: false,
    isNew: true,
    colors: ['#171717', '#A3A3A3'],
    sizes: ['41mm', '45mm'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'An ultra-thin titanium chassis houses an always-on LTPO OLED display, precision health sensors, and multi-day battery life.',
    specs: ['Sapphire crystal glass', '5ATM water resistance', 'GPS + Cellular', 'Titanium case'],
  },
  {
    id: 'trx-05',
    name: 'Modern Leather Crossbody Bag',
    brand: 'TRX Studio',
    category: 'Accessories',
    price: 158,
    originalPrice: 195,
    rating: 4.8,
    reviews: 96,
    isFeatured: false,
    isBestSeller: true,
    isNew: false,
    colors: ['#171717', '#78350F'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Minimalist daily carry crafted from vegetable-tanned leather with matte anodized hardware and concealed magnetic closure.',
    specs: ['Vegetable-tanned leather', 'Adjustable strap', 'Interior zip pocket', '2.5L capacity'],
  },
  {
    id: 'trx-06',
    name: 'Essential Running Jacket',
    brand: 'TRX Apparel',
    category: 'Fashion',
    price: 135,
    originalPrice: 170,
    rating: 4.6,
    reviews: 84,
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    colors: ['#171717', '#D9FF43', '#64748B'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Featherweight wind- and water-resistant shell designed for urban runs and unpredictable weather.',
    specs: ['Ripstop nylon shell', 'Packable chest pocket', 'Reflective piping', 'Breathable vents'],
  },
  {
    id: 'trx-07',
    name: 'Minimalist Polarized Sunglasses',
    brand: 'TRX Eyewear',
    category: 'Accessories',
    price: 92,
    originalPrice: 120,
    rating: 4.7,
    reviews: 141,
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    colors: ['#171717', '#44403C'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Hand-finished Japanese acetate frames fitted with UV400 polarized CR-39 lenses for crisp clarity.',
    specs: ['UV400 Polarized', 'Japanese acetate', '5-barrel steel hinges', 'Hard case included'],
  },
  {
    id: 'trx-08',
    name: 'Premium Everyday Backpack',
    brand: 'TRX Lifestyle',
    category: 'Lifestyle',
    price: 179,
    originalPrice: 215,
    rating: 4.9,
    reviews: 276,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    colors: ['#171717', '#3F3F46'],
    sizes: ['20L'],
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A sleek weatherproof commuter backpack with suspended 16-inch laptop protection and luggage pass-through.',
    specs: ['Weatherproof Cordura', 'Fits 16" MacBook Pro', 'YKK AquaGuard zippers', '20L capacity'],
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'order',
    title: 'Order #TRX-8841 Shipped',
    message: 'Your Minimal Everyday Sneakers are on the way. Expected delivery: Tomorrow.',
    time: '12m ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'promo',
    title: 'Member Exclusive: 15% Off',
    message: 'Use code TRX15 at checkout on your next order above $100.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'payment',
    title: 'Payment Confirmed',
    message: 'Payment of $129.00 via Apple Pay has been successfully verified.',
    time: '1d ago',
    read: true,
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Alex Morgan',
    phone: '+1 (415) 555-0194',
    street: '412 Hayes Street, Apt 4B',
    city: 'San Francisco, CA 94102',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Studio',
    name: 'Alex Morgan',
    phone: '+1 (415) 555-0194',
    street: '880 Harrison Street, Suite 200',
    city: 'San Francisco, CA 94107',
    isDefault: false,
  },
];

const INITIAL_ORDER = {
  id: 'TRX-8841',
  date: 'December 18, 2026',
  status: 'Shipped',
  paymentMethod: 'Apple Pay',
  deliveryMethod: 'Express Courier (1-2 days)',
  address: INITIAL_ADDRESSES[0],
  items: [
    {
      productId: 'trx-01',
      name: 'Minimal Everyday Sneakers',
      image: PRODUCTS[0].images[0],
      price: 129,
      quantity: 1,
      color: '#171717',
      size: '42',
    },
  ],
  subtotal: 129,
  shipping: 0,
  discount: 0,
  total: 129,
};

// ============================================================================
// UTILITY HELPERS
// ============================================================================
const formatPrice = (val) => `RM ${Number(val || 0).toFixed(2).replace(/\.00$/, '')}`;
const calcDiscount = (price, original) =>
  original > price ? Math.round(((original - price) / original) * 100) : 0;

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================
const TrxLogo = ({ size = 'md' }) => (
  <div className="inline-flex items-center gap-1.5 select-none">
    <span
      className={`font-black tracking-[-0.06em] leading-none text-[#171717] ${
        size === 'lg' ? 'text-2xl' : 'text-[22px]'
      }`}
    >
      TRX
    </span>
    <span className="w-2 h-2 rounded-full bg-[#D9FF43] border border-[#171717]/15" />
  </div>
);

const PrimaryButton = ({ children, onClick, disabled, className = '', type = 'button' }) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`w-full min-h-[52px] px-5 rounded-[16px] bg-[#171717] text-white font-semibold text-[15px] tracking-tight flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none shadow-sm ${className}`}
  >
    {children}
  </button>
);

const SecondaryButton = ({ children, onClick, className = '', type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    className={`w-full min-h-[48px] px-5 rounded-[16px] bg-white text-[#171717] border border-[#E5E5E5] font-semibold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${className}`}
  >
    {children}
  </button>
);

const IconButton = ({ children, onClick, badge, dot, ariaLabel, className = '' }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className={`relative w-10 h-10 rounded-full flex items-center justify-center text-[#171717] bg-[#F8F8F7] border border-[#EEEEEE] active:scale-90 transition-transform ${className}`}
  >
    {children}
    {dot && (
      <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
    )}
    {badge > 0 && (
      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#171717] text-[#D9FF43] text-[10px] font-bold flex items-center justify-center ring-2 ring-white animate-pop">
        {badge > 9 ? '9+' : badge}
      </span>
    )}
  </button>
);

const Badge = ({ children, variant = 'dark', className = '' }) => {
  const styles = {
    dark: 'bg-[#171717] text-white',
    accent: 'bg-[#D9FF43] text-[#171717]',
    light: 'bg-[#F3F3F1] text-[#171717]',
    success: 'bg-[#DCFCE7] text-[#16A34A]',
    danger: 'bg-[#FEE2E2] text-[#EF4444]',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-tight ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

const RatingStars = ({ rating, reviews, compact = false }) => (
  <div className="inline-flex items-center gap-1">
    <Star className="w-3.5 h-3.5 fill-[#171717] text-[#171717]" />
    <span className="text-[12px] font-semibold text-[#171717]">{rating}</span>
    {!compact && reviews !== undefined && (
      <span className="text-[12px] text-[#737373]">({reviews})</span>
    )}
  </div>
);

const PriceTag = ({ price, originalPrice, size = 'md' }) => {
  const sizeClass =
    size === 'lg' ? 'text-[22px]' : size === 'sm' ? 'text-[14px]' : 'text-[16px]';
  return (
    <div className="inline-flex items-baseline gap-1.5">
      <span className={`font-bold text-[#171717] tracking-tight ${sizeClass}`}>
        {formatPrice(price)}
      </span>
      {originalPrice > price && (
        <span className="text-[12px] text-[#A3A3A3] line-through">
          {formatPrice(originalPrice)}
        </span>
      )}
    </div>
  );
};

const SectionHeader = ({ title, actionLabel, onAction }) => (
  <div className="flex items-center justify-between mb-3">
    <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#171717]">{title}</h2>
    {actionLabel && (
      <button
        type="button"
        onClick={onAction}
        className="text-[13px] font-medium text-[#737373] hover:text-[#171717] transition-colors flex items-center gap-0.5"
      >
        {actionLabel}
        <ChevronRight className="w-4 h-4" />
      </button>
    )}
  </div>
);

const SearchBar = ({ value, onChange, onFocus, placeholder = 'Search sneakers, audio, apparel...' }) => (
  <div className="relative flex items-center w-full">
    <Search className="w-4 h-4 text-[#A3A3A3] absolute left-4 pointer-events-none" />
    <input
      type="text"
      value={value}
      onFocus={onFocus}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-[46px] pl-11 pr-9 rounded-[16px] bg-white border border-[#EEEEEE] text-[14px] text-[#171717] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#171717]/30 transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange('')}
        className="absolute right-3 w-6 h-6 rounded-full bg-[#F3F3F1] flex items-center justify-center text-[#737373]"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

const QuantitySelector = ({ value, onChange, min = 1, max = 10, compact = false }) => (
  <div
    className={`inline-flex items-center bg-[#F8F8F7] border border-[#EEEEEE] rounded-full ${
      compact ? 'h-8 px-1 gap-2' : 'h-10 px-1.5 gap-3'
    }`}
  >
    <button
      type="button"
      onClick={() => onChange(Math.max(min, value - 1))}
      className={`${
        compact ? 'w-6 h-6' : 'w-7 h-7'
      } rounded-full bg-white flex items-center justify-center text-[#171717] shadow-sm active:scale-90 transition-transform`}
    >
      <Minus className="w-3.5 h-3.5" />
    </button>
    <span className="text-[13px] font-semibold min-w-[16px] text-center">{value}</span>
    <button
      type="button"
      onClick={() => onChange(Math.min(max, value + 1))}
      className={`${
        compact ? 'w-6 h-6' : 'w-7 h-7'
      } rounded-full bg-white flex items-center justify-center text-[#171717] shadow-sm active:scale-90 transition-transform`}
    >
      <Plus className="w-3.5 h-3.5" />
    </button>
  </div>
);

const ProductCard = ({ product, isWishlisted, onToggleWishlist, onOpen, onQuickAdd }) => {
  const discount = calcDiscount(product.price, product.originalPrice);
  return (
    <div className="group bg-transparent overflow-hidden flex flex-col">
      <div
        onClick={() => onOpen(product.id)}
        className="relative aspect-[4/4.2] bg-[#F4F4F2] rounded-[18px] overflow-hidden cursor-pointer border border-[#EEEEEE]"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {discount > 0 && (
          <Badge variant="accent" className="absolute top-2.5 left-2.5 shadow-sm">
            -{discount}%
          </Badge>
        )}
        <button
          type="button"
          aria-label="Toggle wishlist"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm active:scale-90 transition-transform"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#171717]'
            }`}
          />
        </button>
      </div>
      <div className="pt-2.5 flex flex-col flex-1 justify-between gap-1.5 bg-transparent">
        <div onClick={() => onOpen(product.id)} className="cursor-pointer space-y-1">
          <h3 className="text-[13.5px] font-medium text-[#171717] leading-snug truncate">
            {product.name}
          </h3>
          <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" />
        </div>
        <div className="flex items-center gap-3 pt-0.5 text-[11.5px] text-[#737373]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className="inline-flex items-center gap-1 active:scale-90 transition-transform"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#737373]'
              }`}
            />
            <span className="font-medium text-[#171717]">
              {product.reviews + (isWishlisted ? 1 : 0)}
            </span>
          </button>
          <span className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#171717] text-[#171717]" />
            <span className="font-medium text-[#171717]">{product.rating}</span>
            <span>({product.reviews})</span>
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SHELL COMPONENTS (HEADER, BOTTOM NAV, BOTTOM ACTION)
// ============================================================================
const Header = ({
  isStandalone,
  onBack,
  onGoHome,
  onOpenNotifications,
  onOpenCart,
  unreadCount,
  cartCount,
}) => (
  <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-[#EEEEEE] safe-top z-20">
    <div className="h-[64px] px-4 flex items-center justify-between">
      {isStandalone ? (
        <>
          <IconButton ariaLabel="Go back" onClick={onBack}>
            <ChevronLeft className="w-5 h-5" />
          </IconButton>
          <button type="button" onClick={onGoHome} className="focus:outline-none">
            <TrxLogo />
          </button>
          <IconButton ariaLabel="Open cart" onClick={onOpenCart} badge={cartCount}>
            <ShoppingBag className="w-[18px] h-[18px]" />
          </IconButton>
        </>
      ) : (
        <>
          <button type="button" onClick={onGoHome} className="focus:outline-none">
            <TrxLogo />
          </button>
          <div className="flex items-center gap-2.5">
            <IconButton
              ariaLabel="Open notifications"
              onClick={onOpenNotifications}
              dot={unreadCount > 0}
            >
              <Bell className="w-[18px] h-[18px]" />
            </IconButton>
            <IconButton ariaLabel="Open cart" onClick={onOpenCart} badge={cartCount}>
              <ShoppingBag className="w-[18px] h-[18px]" />
            </IconButton>
          </div>
        </>
      )}
    </div>
  </header>
);

const BottomNavigation = ({ currentPage, onNavigate }) => {
  const items = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
  ];
  return (
    <nav className="shrink-0 bg-white border-t border-[#EEEEEE] safe-bottom z-20">
      <div className="h-[66px] grid grid-cols-3 items-center px-2">
        {items.map(({ id, label, icon: Icon }) => {
          const active = currentPage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="flex flex-col items-center justify-center gap-1 h-full active:scale-95 transition-transform"
            >
              <div
                className={`px-4 py-1 rounded-full transition-colors ${
                  active ? 'bg-[#171717] text-[#D9FF43]' : 'text-[#A3A3A3]'
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.3 : 1.9} />
              </div>
              <span
                className={`text-[11px] font-medium transition-colors ${
                  active ? 'text-[#171717] font-semibold' : 'text-[#A3A3A3]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const BottomAction = ({ children }) => (
  <div className="shrink-0 bg-white border-t border-[#EEEEEE] px-4 pt-3 pb-3 safe-bottom z-20 shadow-[0_-8px_24px_rgba(0,0,0,0.04)]">
    {children}
  </div>
);

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // Navigation State
  const [route, setRoute] = useState({ page: 'home', productId: null, orderId: null });
  const [history, setHistory] = useState([]);
  const scrollRef = useRef(null);

  // Persisted State
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('trx_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('trx_wishlist');
      return saved ? JSON.parse(saved) : ['trx-02', 'trx-04'];
    } catch {
      return ['trx-02', 'trx-04'];
    }
  });
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [orders, setOrders] = useState([INITIAL_ORDER]);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);

  // Shop Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Product Detail Local Selection
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [detailQty, setDetailQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Cart & Checkout State
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(INITIAL_ADDRESSES[0].id);
  const [deliveryMethod, setDeliveryMethod] = useState('express');
  const [paymentMethod, setPaymentMethod] = useState('apple-pay');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Flash Sale Countdown (seconds)
  const [flashSeconds, setFlashSeconds] = useState(2 * 3600 + 47 * 60 + 19);

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'dark') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2400);
  };

  // Sync localStorage
  useEffect(() => {
    try {
      localStorage.setItem('trx_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('trx_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Disable Zoom (Pinch & Ctrl+Wheel)
  useEffect(() => {
    const preventWheelZoom = (e) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    };
    const preventGesture = (e) => e.preventDefault();
    window.addEventListener('wheel', preventWheelZoom, { passive: false });
    document.addEventListener('gesturestart', preventGesture, { passive: false });
    document.addEventListener('gesturechange', preventGesture, { passive: false });
    return () => {
      window.removeEventListener('wheel', preventWheelZoom);
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
    };
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [route.page, route.productId, route.orderId]);

  // Flash Sale Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSeconds((prev) => (prev > 0 ? prev - 1 : 3 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Navigation helpers
  const navigate = (page, params = {}) => {
    setHistory((prev) => [...prev, route]);
    setRoute({ page, productId: params.productId || null, orderId: params.orderId || null });
    if (page === 'product' && params.productId) {
      const prod = PRODUCTS.find((p) => p.id === params.productId);
      if (prod) {
        setSelectedColor(prod.colors[0]);
        setSelectedSize(prod.sizes[0]);
        setDetailQty(1);
        setActiveImageIdx(0);
      }
    }
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setRoute(prev);
    } else {
      setRoute({ page: 'home', productId: null, orderId: null });
    }
  };

  // Cart Actions
  const addToCart = (product, qty = 1, color = product.colors[0], size = product.sizes[0]) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.color === color && item.size === size
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: Math.min(10, updated[idx].quantity + qty) };
        return updated;
      }
      return [
        ...prev,
        {
          key: `${product.id}-${color}-${size}`,
          productId: product.id,
          name: product.name,
          image: product.images[0],
          price: product.price,
          quantity: qty,
          color,
          size,
          selected: true,
        },
      ];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (key, newQty) => {
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity: newQty } : item)));
  };

  const toggleCartSelect = (key) => {
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, selected: !item.selected } : item))
    );
  };

  const removeCartItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showToast('Item removed from cart');
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  // Derived Totals
  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.quantity, 0), [cart]);
  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);
  const selectedCartItems = useMemo(() => cart.filter((i) => i.selected !== false), [cart]);
  const cartSubtotal = useMemo(
    () => selectedCartItems.reduce((acc, i) => acc + i.price * i.quantity, 0),
    [selectedCartItems]
  );
  const couponDiscount = appliedCoupon === 'TRX15' ? Math.round(cartSubtotal * 0.15) : 0;
  const shippingFee =
    selectedCartItems.length === 0 ? 0 : deliveryMethod === 'express' ? 12 : cartSubtotal >= 150 ? 0 : 8;
  const grandTotal = Math.max(0, cartSubtotal - couponDiscount + shippingFee);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'TRX15') {
      setAppliedCoupon('TRX15');
      showToast('Coupon TRX15 applied — 15% off!');
    } else {
      showToast('Invalid code. Try TRX15', 'danger');
    }
  };

  const handlePlaceOrder = () => {
    if (selectedCartItems.length === 0 || isPlacingOrder) return;
    setIsPlacingOrder(true);
    setTimeout(() => {
      const newOrderId = `TRX-${Math.floor(1000 + Math.random() * 9000)}`;
      const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
      const newOrder = {
        id: newOrderId,
        date: 'December 20, 2026',
        status: 'Processing',
        paymentMethod:
          paymentMethod === 'apple-pay'
            ? 'Apple Pay'
            : paymentMethod === 'card'
            ? 'Credit Card •••• 4242'
            : 'Bank Transfer',
        deliveryMethod:
          deliveryMethod === 'express' ? 'Express Courier (1-2 days)' : 'Standard Shipping (3-5 days)',
        address: addr,
        items: selectedCartItems,
        subtotal: cartSubtotal,
        shipping: shippingFee,
        discount: couponDiscount,
        total: grandTotal,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart((prev) => prev.filter((i) => i.selected === false));
      setAppliedCoupon(null);
      setCouponInput('');
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          type: 'order',
          title: `Order #${newOrderId} Confirmed`,
          message: `We received your order of ${formatPrice(grandTotal)} and are preparing it now.`,
          time: 'Just now',
          read: false,
        },
        ...prev,
      ]);
      setIsPlacingOrder(false);
      showToast('Order placed successfully!');
      navigate('orderDetail', { orderId: newOrderId });
    }, 650);
  };

  // Filtered Shop Products
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const isStandalone = ['product', 'cart', 'checkout', 'orderDetail'].includes(route.page);
  const activeProduct = PRODUCTS.find((p) => p.id === route.productId) || PRODUCTS[0];
  const activeOrder = orders.find((o) => o.id === route.orderId) || orders[0];

  const flashHours = String(Math.floor(flashSeconds / 3600)).padStart(2, '0');
  const flashMinutes = String(Math.floor((flashSeconds % 3600) / 60)).padStart(2, '0');
  const flashSecs = String(flashSeconds % 60).padStart(2, '0');

  // ==========================================================================
  // PAGE RENDERERS
  // ==========================================================================
  const renderHome = () => (
    <div className="px-4 py-4 space-y-6 animate-page pb-8">
      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-medium text-[#737373]">Good morning, Alex</p>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[#171717]">
            Curated essentials.
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-[#EEEEEE] bg-white">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80"
            alt="Alex"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Featured Carousel -> Flash Sale */}
      <div className="bg-white rounded-[22px] border border-[#EEEEEE] p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#171717] text-[#D9FF43] text-[11px] font-black tracking-wide uppercase">
              <Sparkles className="w-3 h-3" /> Flash Sale
            </span>
            <div className="flex items-center gap-1 text-[11px] font-bold tabular-nums">
              <span className="px-1.5 py-0.5 rounded-md bg-[#171717] text-white">{flashHours}</span>
              <span className="text-[#171717]">:</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#171717] text-white">{flashMinutes}</span>
              <span className="text-[#171717]">:</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#EF4444] text-white">{flashSecs}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSortBy('price-asc');
              navigate('shop');
            }}
            className="text-[12px] font-semibold text-[#171717] flex items-center gap-0.5 shrink-0"
          >
            See all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {PRODUCTS.filter((p) => p.isFeatured).map((prod, idx) => {
            const stockPercent = [84, 71, 92, 63][idx % 4];
            const discount = calcDiscount(prod.price, prod.originalPrice);
            return (
              <div
                key={prod.id}
                onClick={() => navigate('product', { productId: prod.id })}
                className="w-[152px] shrink-0 cursor-pointer group flex flex-col"
              >
                <div className="relative aspect-square rounded-[16px] overflow-hidden bg-[#F4F4F2] border border-[#EEEEEE]">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {discount > 0 && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-bold">
                      -{discount}%
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod.id);
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm active:scale-90 transition-transform"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        wishlist.includes(prod.id)
                          ? 'fill-[#EF4444] text-[#EF4444]'
                          : 'text-[#171717]'
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-2 space-y-1">
                  <PriceTag price={prod.price} originalPrice={prod.originalPrice} size="sm" />
                  <p className="text-[12px] font-medium text-[#171717] truncate">{prod.name}</p>
                  <div className="relative h-4 rounded-full bg-[#F3F3F1] overflow-hidden flex items-center justify-center">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#D9FF43] rounded-full"
                      style={{ width: `${stockPercent}%` }}
                    />
                    <span className="relative z-10 text-[10px] font-extrabold text-[#171717] tracking-tight">
                      {stockPercent >= 85 ? 'Almost Sold Out' : `${stockPercent}% Claimed`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Promo Strip */}
      <div className="bg-[#171717] rounded-[20px] p-4 flex items-center justify-between text-white">
          <div className="space-y-0.5">
          <p className="text-[11px] font-semibold text-[#D9FF43] tracking-wide uppercase">
            Member Perk
          </p>
          <p className="text-[15px] font-bold">Take 15% off with TRX15</p>
          <p className="text-[12px] text-white/60">Valid on all orders in cart.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCouponInput('TRX15');
            setAppliedCoupon('TRX15');
            showToast('Code TRX15 copied & applied!');
          }}
          className="px-3.5 py-2 rounded-full bg-[#D9FF43] text-[#171717] text-[12px] font-bold active:scale-95 transition-transform shrink-0"
        >
          Apply
        </button>
      </div>

      {/* Best Sellers Grid */}
      <div>
        <SectionHeader
          title="Best Sellers"
          actionLabel="See all"
          onAction={() => navigate('shop')}
        />
        <div className="grid grid-cols-2 gap-3">
          {PRODUCTS.filter((p) => p.isBestSeller)
            .slice(0, 4)
            .map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                isWishlisted={wishlist.includes(prod.id)}
                onToggleWishlist={toggleWishlist}
                onOpen={(id) => navigate('product', { productId: id })}
                onQuickAdd={addToCart}
              />
            ))}
        </div>
      </div>
    </div>
  );

  const renderShop = () => (
    <div className="px-4 py-4 space-y-4 animate-page pb-8">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.03em]">Shop</h1>
        <span className="text-[12px] font-medium text-[#737373]">
          {filteredProducts.length} items
        </span>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Category Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-medium border transition-colors ${
              selectedCategory === cat
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-white text-[#171717] border-[#EEEEEE]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort Row */}
      <div className="flex items-center justify-between bg-white border border-[#EEEEEE] rounded-[14px] px-3 py-2">
        <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#737373]">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Sort by
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-[13px] font-semibold text-[#171717] bg-transparent focus:outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center space-y-2">
          <Search className="w-10 h-10 text-[#A3A3A3] mx-auto" />
          <p className="text-[15px] font-semibold">No products found</p>
          <p className="text-[13px] text-[#737373]">Try adjusting your search or category.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-2 px-4 py-2 rounded-full bg-[#171717] text-white text-[13px] font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlist.includes(prod.id)}
              onToggleWishlist={toggleWishlist}
              onOpen={(id) => navigate('product', { productId: id })}
              onQuickAdd={addToCart}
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
        sub: `${orders.length} active`,
        action: () => navigate('orderDetail', { orderId: orders[0]?.id }),
      },
      {
        icon: Heart,
        label: 'Wishlist',
        sub: `${wishlist.length} saved`,
        action: () => {
          setSelectedCategory('All');
          navigate('shop');
          showToast(`${wishlist.length} items saved in your wishlist`);
        },
      },
      {
        icon: MapPin,
        label: 'Shipping Addresses',
        sub: `${addresses.length} saved`,
        action: () => showToast('Default address: San Francisco, CA'),
      },
      {
        icon: CreditCard,
        label: 'Payment Methods',
        sub: 'Apple Pay, Visa ••42',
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
        action: () => showToast('Support chat is ready to help'),
      },
    ];

    return (
      <div className="px-4 py-4 space-y-5 animate-page pb-8">
        {/* Profile Card */}
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border border-[#EEEEEE] shrink-0">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
              alt="Alex Morgan"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[18px] font-bold truncate">Alex Morgan</h2>
              <Badge variant="accent">PRO</Badge>
            </div>
            <p className="text-[13px] text-[#737373] truncate">alex.morgan@trxstore.com</p>
            <button
              type="button"
              onClick={() => showToast('Profile editing opened')}
              className="mt-1.5 text-[12px] font-semibold text-[#171717] underline underline-offset-2"
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Orders', value: orders.length },
            { label: 'Wishlist', value: wishlist.length },
            { label: 'Points', value: '1,240' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#EEEEEE] rounded-[16px] py-3 text-center"
            >
              <p className="text-[18px] font-bold text-[#171717]">{stat.value}</p>
              <p className="text-[11px] font-medium text-[#737373]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] divide-y divide-[#F3F3F1] overflow-hidden">
          {menuItems.map(({ icon: Icon, label, sub, action }) => (
            <button
              key={label}
              type="button"
              onClick={action}
              className="w-full px-4 py-3.5 flex items-center justify-between active:bg-[#F8F8F7] transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F8F8F7] flex items-center justify-center text-[#171717]">
                  <Icon className="w-[18px] h-[18px]" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#171717]">{label}</p>
                  <p className="text-[12px] text-[#737373]">{sub}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#A3A3A3]" />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showToast('Signed out of demo session')}
          className="w-full h-12 rounded-[16px] bg-white border border-[#EEEEEE] text-[#EF4444] font-semibold text-[14px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <LogOut className="w-4 h-4" /> Log Out
        </button>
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
            className="text-[12.5px] font-semibold text-[#171717] underline underline-offset-2"
          >
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="py-20 text-center space-y-2">
          <Bell className="w-10 h-10 text-[#A3A3A3] mx-auto" />
          <p className="text-[15px] font-semibold">You're all caught up</p>
          <p className="text-[13px] text-[#737373]">No new alerts at the moment.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                setNotifications((prev) =>
                  prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                );
                if (n.type === 'order') navigate('orderDetail', { orderId: orders[0]?.id });
              }}
              className={`w-full text-left p-4 rounded-[18px] border transition-colors flex gap-3.5 ${
                n.read
                  ? 'bg-white border-[#EEEEEE]'
                  : 'bg-white border-[#171717]/20 shadow-[0_4px_12px_rgba(0,0,0,0.03)]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center ${
                  n.type === 'promo'
                    ? 'bg-[#D9FF43] text-[#171717]'
                    : 'bg-[#171717] text-white'
                }`}
              >
                {n.type === 'order' ? (
                  <Truck className="w-[18px] h-[18px]" />
                ) : n.type === 'promo' ? (
                  <Tag className="w-[18px] h-[18px]" />
                ) : (
                  <CreditCard className="w-[18px] h-[18px]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#171717]">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#EF4444] mt-1.5 shrink-0" />}
                </div>
                <p className="text-[12.5px] text-[#737373] mt-0.5 leading-relaxed">{n.message}</p>
                <p className="text-[11px] font-medium text-[#A3A3A3] mt-2">{n.time}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderProductDetail = () => {
    const prod = activeProduct;
    const discount = calcDiscount(prod.price, prod.originalPrice);
    const isLiked = wishlist.includes(prod.id);
    const related = PRODUCTS.filter((p) => p.id !== prod.id).slice(0, 4);

    return (
      <div className="animate-page pb-6">
        {/* Image Gallery */}
        <div className="relative aspect-[4/4] bg-[#F3F3F1] overflow-hidden">
          <img
            src={prod.images[activeImageIdx] || prod.images[0]}
            alt={prod.name}
            className="w-full h-full object-cover"
          />
          {discount > 0 && (
            <Badge variant="accent" className="absolute top-4 left-4">
              -{discount}% OFF
            </Badge>
          )}
          <button
            type="button"
            onClick={() => toggleWishlist(prod.id)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-sm active:scale-90 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#171717]'}`}
            />
          </button>
          {prod.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              {prod.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    activeImageIdx === idx ? 'w-5 bg-[#D9FF43]' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="px-4 pt-5 space-y-5">
          {/* Title & Price */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                {prod.brand}
              </span>
              <RatingStars rating={prod.rating} reviews={prod.reviews} />
            </div>
            <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#171717]">
              {prod.name}
            </h1>
            <PriceTag price={prod.price} originalPrice={prod.originalPrice} size="lg" />
          </div>

          {/* Color Selector */}
          <div>
            <p className="text-[13px] font-semibold text-[#171717] mb-2">Color</p>
            <div className="flex items-center gap-2.5">
              {prod.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform active:scale-90 ${
                    selectedColor === c ? 'border-[#171717]' : 'border-transparent'
                  }`}
                >
                  <span
                    className="w-7 h-7 rounded-full border border-black/10"
                    style={{ backgroundColor: c }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <p className="text-[13px] font-semibold text-[#171717] mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {prod.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[52px] h-10 px-3 rounded-[12px] text-[13px] font-semibold border transition-colors ${
                    selectedSize === s
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-white text-[#171717] border-[#EEEEEE]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between py-2 border-y border-[#EEEEEE]">
            <span className="text-[14px] font-semibold">Quantity</span>
            <QuantitySelector value={detailQty} onChange={setDetailQty} />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-[15px] font-bold">Overview</h3>
            <p className="text-[13.5px] text-[#737373] leading-relaxed">{prod.description}</p>
          </div>

          {/* Specs */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-2">
            <h3 className="text-[14px] font-bold mb-1">Highlights</h3>
            {prod.specs.map((spec) => (
              <div key={spec} className="flex items-center gap-2 text-[13px] text-[#171717]">
                <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>{spec}</span>
              </div>
            ))}
          </div>

          {/* Delivery Info */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white border border-[#EEEEEE] rounded-[16px] p-3 flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-[#171717] shrink-0" />
              <div>
                <p className="text-[12px] font-bold">Free Shipping</p>
                <p className="text-[11px] text-[#737373]">Orders over RM 150</p>
              </div>
            </div>
            <div className="bg-white border border-[#EEEEEE] rounded-[16px] p-3 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#171717] shrink-0" />
              <div>
                <p className="text-[12px] font-bold">30-Day Returns</p>
                <p className="text-[11px] text-[#737373]">No questions asked</p>
              </div>
            </div>
          </div>

          {/* Related */}
          <div className="pt-2">
            <SectionHeader title="You May Also Like" />
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
              {related.map((p) => (
                <div key={p.id} className="w-[180px] shrink-0">
                  <ProductCard
                    product={p}
                    isWishlisted={wishlist.includes(p.id)}
                    onToggleWishlist={toggleWishlist}
                    onOpen={(id) => navigate('product', { productId: id })}
                    onQuickAdd={addToCart}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCart = () => (
    <div className="px-4 py-4 space-y-4 animate-page pb-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.03em]">Your Cart</h1>
        <span className="text-[13px] font-medium text-[#737373]">{cartCount} items</span>
      </div>

      {cart.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-white border border-[#EEEEEE] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-7 h-7 text-[#A3A3A3]" />
          </div>
          <p className="text-[16px] font-bold">Your cart is empty</p>
          <p className="text-[13px] text-[#737373] max-w-[220px] mx-auto">
            Explore our latest minimalist essentials and add something you love.
          </p>
          <div className="pt-2 max-w-[200px] mx-auto">
            <PrimaryButton onClick={() => navigate('shop')}>Start Shopping</PrimaryButton>
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-[18px] border border-[#EEEEEE] p-3 flex gap-3 items-center"
              >
                <button
                  type="button"
                  onClick={() => toggleCartSelect(item.key)}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    item.selected !== false
                      ? 'bg-[#171717] border-[#171717] text-[#D9FF43]'
                      : 'border-[#D4D4D4] bg-white'
                  }`}
                >
                  {item.selected !== false && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-[14px] object-cover bg-[#F4F4F2] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold truncate">{item.name}</h3>
                      <p className="text-[11.5px] text-[#737373] mt-0.5 flex items-center gap-1.5">
                        Size {item.size}
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 inline-block"
                          style={{ backgroundColor: item.color }}
                        />
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.key)}
                      className="text-[#A3A3A3] hover:text-[#EF4444] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <QuantitySelector
                      compact
                      value={item.quantity}
                      onChange={(q) => updateCartQty(item.key, q)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-3 flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Promo code (try TRX15)"
              className="flex-1 bg-[#F8F8F7] rounded-[12px] px-3 text-[13.5px] focus:outline-none"
            />
            <button
              type="button"
              onClick={applyCoupon}
              className="px-4 h-10 rounded-[12px] bg-[#171717] text-white text-[13px] font-semibold active:scale-95 transition-transform"
            >
              Apply
            </button>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-2.5 text-[13.5px]">
            <div className="flex justify-between text-[#737373]">
              <span>Subtotal</span>
              <span className="text-[#171717] font-medium">{formatPrice(cartSubtotal)}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-[#16A34A]">
                <span>Discount (TRX15)</span>
                <span className="font-semibold">-{formatPrice(couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#737373]">
              <span>Shipping estimate</span>
              <span className="text-[#171717] font-medium">
                {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="pt-2.5 border-t border-[#EEEEEE] flex justify-between text-[15px] font-bold">
              <span>Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderCheckout = () => (
    <div className="px-4 py-4 space-y-5 animate-page pb-6">
      <h1 className="text-[22px] font-bold tracking-[-0.03em]">Checkout</h1>

      {/* Address */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-bold">Shipping Address</h2>
          <button
            type="button"
            onClick={() => showToast('New address modal coming soon')}
            className="text-[12px] font-semibold text-[#737373] underline"
          >
            + Add new
          </button>
        </div>
        {addresses.map((addr) => (
          <button
            key={addr.id}
            type="button"
            onClick={() => setSelectedAddressId(addr.id)}
            className={`w-full text-left p-3.5 rounded-[18px] border transition-colors flex items-start gap-3 ${
              selectedAddressId === addr.id
                ? 'bg-white border-[#171717]'
                : 'bg-white border-[#EEEEEE]'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                selectedAddressId === addr.id ? 'border-[#171717]' : 'border-[#D4D4D4]'
              }`}
            >
              {selectedAddressId === addr.id && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#171717]" />
              )}
            </div>
            <div className="text-[13px]">
              <p className="font-bold text-[#171717]">
                {addr.label} · {addr.name}
              </p>
              <p className="text-[#737373] mt-0.5">{addr.street}</p>
              <p className="text-[#737373]">{addr.city}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Delivery */}
      <div className="space-y-2.5">
        <h2 className="text-[14px] font-bold">Delivery Method</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'express', label: 'Express', sub: '1-2 business days', price: 'RM 12' },
            {
              id: 'standard',
              label: 'Standard',
              sub: '3-5 business days',
              price: cartSubtotal >= 150 ? 'Free' : 'RM 8',
            },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setDeliveryMethod(m.id)}
              className={`p-3 rounded-[16px] border text-left transition-colors ${
                deliveryMethod === m.id
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-white text-[#171717] border-[#EEEEEE]'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[13px] font-bold">{m.label}</span>
                <span
                  className={`text-[12px] font-semibold ${
                    deliveryMethod === m.id ? 'text-[#D9FF43]' : 'text-[#171717]'
                  }`}
                >
                  {m.price}
                </span>
              </div>
              <p
                className={`text-[11px] mt-1 ${
                  deliveryMethod === m.id ? 'text-white/70' : 'text-[#737373]'
                }`}
              >
                {m.sub}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Payment */}
      <div className="space-y-2.5">
        <h2 className="text-[14px] font-bold">Payment Method</h2>
        <div className="bg-white rounded-[18px] border border-[#EEEEEE] divide-y divide-[#F3F3F1] overflow-hidden">
          {[
            { id: 'apple-pay', label: 'Apple Pay' },
            { id: 'card', label: 'Credit Card (•••• 4242)' },
            { id: 'bank', label: 'Instant Bank Transfer' },
          ].map((pm) => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setPaymentMethod(pm.id)}
              className="w-full px-4 py-3.5 flex items-center justify-between text-[13.5px] font-medium"
            >
              <span>{pm.label}</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === pm.id ? 'border-[#171717]' : 'border-[#D4D4D4]'
                }`}
              >
                {paymentMethod === pm.id && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#171717]" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-[18px] border border-[#EEEEEE] p-4 space-y-2.5 text-[13.5px]">
        <h2 className="text-[14px] font-bold mb-1">
          Order Summary ({selectedCartItems.length})
        </h2>
        {selectedCartItems.map((item) => (
          <div key={item.key} className="flex justify-between text-[#737373]">
            <span className="truncate pr-3">
              {item.quantity}x {item.name}
            </span>
            <span className="text-[#171717] font-medium shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
        <div className="pt-2.5 border-t border-[#EEEEEE] space-y-1.5">
          <div className="flex justify-between text-[#737373]">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</span>
          </div>
          {couponDiscount > 0 && (
            <div className="flex justify-between text-[#16A34A]">
              <span>Promo (TRX15)</span>
              <span>-{formatPrice(couponDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[15px] font-bold text-[#171717] pt-1">
            <span>Total Payment</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrderDetail = () => {
    const order = activeOrder;
    const steps = ['Processing', 'Shipped', 'Delivered'];
    const currentStepIdx = steps.indexOf(order.status);

    return (
      <div className="px-4 py-5 space-y-5 animate-page pb-6">
        <div className="bg-white rounded-[22px] border border-[#EEEEEE] p-5 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h1 className="text-[20px] font-bold">Order Confirmed</h1>
          <p className="text-[13px] text-[#737373]">
            Order #{order.id} · {order.date}
          </p>
          <Badge variant="accent" className="mt-1">
            {order.status}
          </Badge>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-4 space-y-4">
          <h2 className="text-[14px] font-bold">Tracking Status</h2>
          <div className="space-y-4">
            {steps.map((step, idx) => {
              const done = idx <= currentStepIdx;
              return (
                <div key={step} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                        done ? 'bg-[#171717] text-[#D9FF43]' : 'bg-[#F3F3F1] text-[#A3A3A3]'
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                    {idx < steps.length - 1 && (
                      <div
                        className={`w-0.5 h-6 mt-1 ${
                          idx < currentStepIdx ? 'bg-[#171717]' : 'bg-[#EEEEEE]'
                        }`}
                      />
                    )}
                  </div>
                  <div className="-mt-0.5">
                    <p
                      className={`text-[13.5px] font-semibold ${
                        done ? 'text-[#171717]' : 'text-[#A3A3A3]'
                      }`}
                    >
                      {step}
                    </p>
                    <p className="text-[11.5px] text-[#737373]">
                      {step === 'Processing'
                        ? 'Order verified & packed'
                        : step === 'Shipped'
                        ? 'In transit with courier'
                        : 'Pending delivery'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-4 space-y-3">
          <h2 className="text-[14px] font-bold">Purchased Items</h2>
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-[12px] object-cover bg-[#F4F4F2]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold truncate">{item.name}</p>
                <p className="text-[12px] text-[#737373]">
                  Qty {item.quantity} · Size {item.size}
                </p>
              </div>
              <span className="text-[14px] font-bold">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="bg-white rounded-[20px] border border-[#EEEEEE] p-4 space-y-2 text-[13px]">
          <div className="flex justify-between">
            <span className="text-[#737373]">Shipping to</span>
            <span className="font-medium text-right">{order.address.city}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#737373]">Payment</span>
            <span className="font-medium">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#EEEEEE] text-[15px] font-bold">
            <span>Total Paid</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDER UNIFIED APP LAYOUT
  // ==========================================================================
  return (
    <>
      <GlobalStyles />
      <div style={{ height: '100dvh', width: '100%', display: 'flex', justifyContent: 'center', overflow: 'hidden', backgroundColor: '#E5E5E4' }}>
      <div className="app-shell">
        <Header
          isStandalone={isStandalone}
          onBack={goBack}
          onGoHome={() => navigate('home')}
          onOpenNotifications={() => navigate('notifications')}
          onOpenCart={() => navigate('cart')}
          unreadCount={unreadCount}
          cartCount={cartCount}
        />

        <main ref={scrollRef} className="main-content">
          {route.page === 'home' && renderHome()}
          {route.page === 'shop' && renderShop()}
          {route.page === 'profile' && renderProfile()}
          {route.page === 'notifications' && renderNotifications()}
          {route.page === 'product' && renderProductDetail()}
          {route.page === 'cart' && renderCart()}
          {route.page === 'checkout' && renderCheckout()}
          {route.page === 'orderDetail' && renderOrderDetail()}
        </main>

        {/* Main Pages Bottom Navigation */}
        {['home', 'shop', 'profile'].includes(route.page) && (
          <BottomNavigation currentPage={route.page} onNavigate={(p) => navigate(p)} />
        )}

        {/* Standalone Bottom Actions */}
        {route.page === 'product' && (
          <BottomAction>
            <div className="flex items-center gap-3">
              <div className="shrink-0">
                <p className="text-[11px] font-medium text-[#737373]">Total</p>
                <p className="text-[19px] font-bold leading-tight">
                  {formatPrice(activeProduct.price * detailQty)}
                </p>
              </div>
              <PrimaryButton
                onClick={() => addToCart(activeProduct, detailQty, selectedColor, selectedSize)}
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </PrimaryButton>
            </div>
          </BottomAction>
        )}

        {route.page === 'cart' && cart.length > 0 && (
          <BottomAction>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[13px] font-medium text-[#737373]">
                {selectedCartItems.length} item(s) selected
              </span>
              <span className="text-[18px] font-bold">{formatPrice(grandTotal)}</span>
            </div>
            <PrimaryButton
              disabled={selectedCartItems.length === 0}
              onClick={() => navigate('checkout')}
            >
              Proceed to Checkout
            </PrimaryButton>
          </BottomAction>
        )}

        {route.page === 'checkout' && (
          <BottomAction>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[13px] font-medium text-[#737373]">Total Payment</span>
              <span className="text-[18px] font-bold">{formatPrice(grandTotal)}</span>
            </div>
            <PrimaryButton disabled={isPlacingOrder} onClick={handlePlaceOrder}>
              {isPlacingOrder ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                `Place Order · ${formatPrice(grandTotal)}`
              )}
            </PrimaryButton>
          </BottomAction>
        )}

        {route.page === 'orderDetail' && (
          <BottomAction>
            <PrimaryButton onClick={() => navigate('home')}>Continue Shopping</PrimaryButton>
          </BottomAction>
        )}

        {/* Toast Notification */}
        {toast && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full shadow-lg text-[13px] font-semibold flex items-center gap-2 whitespace-nowrap animate-pop bg-[#171717] text-white">
            <span
              className={`w-2 h-2 rounded-full ${
                toast.type === 'danger' ? 'bg-[#EF4444]' : 'bg-[#D9FF43]'
              }`}
            />
            {toast.message}
          </div>
        )}
      </div>
      </div>
    </>
  );
}
