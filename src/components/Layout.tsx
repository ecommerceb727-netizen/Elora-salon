import React, {useEffect, useMemo, useState} from 'react';
import {Link, NavLink, useLocation, useNavigate} from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
  ArrowRight,
  Check,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useSalon} from '../context/SalonContext';
import {SALON_CONTACT, SALON_SERVICES} from '../data/salonData';
import {SHOP_PRODUCTS} from '../data/shopData';
import {JOURNAL_ARTICLES} from '../data/journalData';
import {ProductVisual} from './ProductVisual';
import {triggerBrandIntroReplay} from './BrandIntroOverlay';

interface StoredBookingLookup {
  referenceCode: string;
  serviceName: string;
  stylistName: string;
  date: string;
  timeSlot: string;
  status: string;
}

export function Layout({children}: {children: React.ReactNode}) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    cart,
    cartCount,
    subtotal,
    discountAmount,
    shippingFee,
    appliedPromo,
    wishlistIds,
    isCartOpen,
    isSearchOpen,
    isAccountOpen,
    quickViewProduct,
    toastMessage,
    setIsCartOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    isWishlisted,
    applyPromoCode,
    removePromoCode,
  } = useSalon();

  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guideDropdownOpen, setGuideDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ok: boolean; text: string} | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  // Guest Account Booking Inquiry Lookup
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupResults, setLookupResults] = useState<StoredBookingLookup[] | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    setMobileMenuOpen(false);
    setGuideDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    setQuickViewQty(1);
  }, [quickViewProduct]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        products: SHOP_PRODUCTS.slice(0, 3),
        services: SALON_SERVICES.slice(0, 3),
        articles: JOURNAL_ARTICLES.slice(0, 2),
      };
    }
    return {
      products: SHOP_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      ).slice(0, 5),
      services: SALON_SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q),
      ).slice(0, 4),
      articles: JOURNAL_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.topic.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q),
      ).slice(0, 3),
    };
  }, [searchQuery]);

  const wishlistedProducts = useMemo(
    () => SHOP_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds],
  );

  const handlePromoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await applyPromoCode(promoInput);
    setPromoFeedback({ok: res.ok, text: res.message});
    if (res.ok) setPromoInput('');
  };

  const handleLookupBookings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupEmail.trim()) return;
    setLookupLoading(true);
    setLookupError(null);
    try {
      const res = await fetch(`/api/bookings?email=${encodeURIComponent(lookupEmail.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || 'Could not retrieve booking requests.');
      } else {
        setLookupResults(data.bookings || []);
      }
    } catch {
      setLookupError('Unable to reach salon ledger right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  const freeShippingRemaining = Math.max(0, 150 - Math.max(0, subtotal - discountAmount));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#29221F]">
      {/* Slim Dismissible Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-[#29221F] text-[#F8F5F0] text-xs px-4 py-2 flex items-center justify-center relative">
          <p className="text-center tracking-wide pr-6">
            Complimentary US shipping on orders $150+ · Use code{' '}
            <span className="text-[#B69A70] font-medium">ELORA15</span> for 15% off your first apothecary ritual.{' '}
            <Link to="/shop" className="underline underline-offset-4 hover:text-[#D9BDB7] ml-1">
              Shop Collection
            </Link>
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#E8DDD0]/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Sticky Luxury Header */}
      <header className="sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E8DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger + Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 -ml-2 text-[#29221F] hover:text-[#B69A70] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link
              to="/"
              className="font-serif text-2xl md:text-[28px] tracking-[0.22em] font-medium text-[#29221F] whitespace-nowrap shrink-0"
            >
              ÉLORA
            </Link>
          </div>

          {/* Primary Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#29221F]/85">
            <NavLink
              to="/services"
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'border-[#B69A70] text-[#29221F]'
                    : 'border-transparent hover:text-[#29221F] hover:border-[#D9BDB7]'
                }`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/shop"
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'border-[#B69A70] text-[#29221F]'
                    : 'border-transparent hover:text-[#29221F] hover:border-[#D9BDB7]'
                }`
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/team"
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'border-[#B69A70] text-[#29221F]'
                    : 'border-transparent hover:text-[#29221F] hover:border-[#D9BDB7]'
                }`
              }
            >
              Meet Our Team
            </NavLink>
            <NavLink
              to="/journal"
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'border-[#B69A70] text-[#29221F]'
                    : 'border-transparent hover:text-[#29221F] hover:border-[#D9BDB7]'
                }`
              }
            >
              Beauty Journal
            </NavLink>

            {/* Interactive Salon Guide Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGuideDropdownOpen(true)}
              onMouseLeave={() => setGuideDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setGuideDropdownOpen((v) => !v)}
                aria-expanded={guideDropdownOpen}
                className="flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-[#29221F]/85 hover:text-[#29221F] transition-colors"
              >
                <span>Salon Guide</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {guideDropdownOpen && (
                  <motion.div
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: 4}}
                    transition={{duration: 0.16}}
                    className="absolute left-0 top-full pt-2 w-52 z-50"
                  >
                    <div className="bg-[#FFFFFF] border border-[#E8DDD0] shadow-lg py-2">
                      <Link
                        to="/first-visit"
                        className="block px-4 py-2.5 text-sm text-[#29221F] hover:bg-[#F8F5F0] transition-colors"
                      >
                        First Visit Guide
                      </Link>
                      <Link
                        to="/faq"
                        className="block px-4 py-2.5 text-sm text-[#29221F] hover:bg-[#F8F5F0] transition-colors"
                      >
                        Frequently Asked Questions
                      </Link>
                      <Link
                        to="/location"
                        className="block px-4 py-2.5 text-sm text-[#29221F] hover:bg-[#F8F5F0] transition-colors"
                      >
                        Beverly Hills Location
                      </Link>
                      <Link
                        to="/contact"
                        className="block px-4 py-2.5 text-sm text-[#29221F] hover:bg-[#F8F5F0] transition-colors"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Functional Utilities + Primary Book CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products, services, and journal"
              className="p-2 text-[#29221F] hover:text-[#B69A70] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Guest account, wishlist, and booking lookup"
              className="relative p-2 text-[#29221F] hover:text-[#B69A70] transition-colors"
            >
              <User className="w-[18px] h-[18px]" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#B69A70]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative p-2 text-[#29221F] hover:text-[#B69A70] transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#29221F] text-[#FFFFFF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs font-medium tracking-wider uppercase hover:bg-[#B69A70] transition-colors whitespace-nowrap shrink-0"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={{opacity: 0, height: 0}}
              className="lg:hidden bg-[#FFFFFF] border-t border-[#E8DDD0] overflow-hidden"
            >
              <div className="px-6 py-5 space-y-3 text-sm font-medium">
                <Link to="/" className="block py-2 border-b border-[#F8F5F0]">
                  Home
                </Link>
                <Link to="/book" className="block py-2 border-b border-[#F8F5F0] text-[#B69A70]">
                  Book an Appointment
                </Link>
                <Link to="/services" className="block py-2 border-b border-[#F8F5F0]">
                  Services
                </Link>
                <Link to="/shop" className="block py-2 border-b border-[#F8F5F0]">
                  Shop Apothecary
                </Link>
                <Link to="/team" className="block py-2 border-b border-[#F8F5F0]">
                  Meet Our Team
                </Link>
                <Link to="/journal" className="block py-2 border-b border-[#F8F5F0]">
                  Beauty Journal
                </Link>
                <Link to="/first-visit" className="block py-2 border-b border-[#F8F5F0]">
                  First Visit Guide
                </Link>
                <Link to="/faq" className="block py-2 border-b border-[#F8F5F0]">
                  FAQ
                </Link>
                <Link to="/location" className="block py-2 border-b border-[#F8F5F0]">
                  Location &amp; Hours
                </Link>
                <Link to="/contact" className="block py-2">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Route Content */}
      <main className="flex-1">{children}</main>

      {/* Luxury Footer */}
      <footer className="bg-[#29221F] text-[#F8F5F0] pt-16 pb-10 border-t border-[#29221F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E8DDD0]/15">
            <div>
              <Link
                to="/"
                className="font-serif text-3xl tracking-[0.22em] font-medium text-[#FFFFFF] inline-block"
              >
                ÉLORA
              </Link>
              <p className="mt-3 text-sm text-[#E8DDD0]/85 leading-relaxed">
                {SALON_CONTACT.tagline}
              </p>
              <p className="mt-4 text-xs text-[#E8DDD0]/70 leading-relaxed">
                {SALON_CONTACT.addressLine1}
                <br />
                {SALON_CONTACT.addressCityStateZip}
              </p>
              <div className="mt-5 flex items-center gap-4 text-xs">
                <a
                  href={SALON_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E8DDD0] hover:text-[#B69A70] underline underline-offset-4 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SALON_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E8DDD0] hover:text-[#B69A70] underline underline-offset-4 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={SALON_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E8DDD0] hover:text-[#B69A70] underline underline-offset-4 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#FFFFFF] mb-4">Salon Experience</h3>
              <ul className="space-y-2.5 text-sm text-[#E8DDD0]/80">
                <li>
                  <Link to="/book" className="hover:text-[#FFFFFF] transition-colors">
                    Book an Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#FFFFFF] transition-colors">
                    Service Menu &amp; Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-[#FFFFFF] transition-colors">
                    Meet Our Team
                  </Link>
                </li>
                <li>
                  <Link to="/first-visit" className="hover:text-[#FFFFFF] transition-colors">
                    First Visit Guide
                  </Link>
                </li>
                <li>
                  <Link to="/location" className="hover:text-[#FFFFFF] transition-colors">
                    Location &amp; Directions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#FFFFFF] mb-4">Apothecary &amp; Editorial</h3>
              <ul className="space-y-2.5 text-sm text-[#E8DDD0]/80">
                <li>
                  <Link to="/shop" className="hover:text-[#FFFFFF] transition-colors">
                    Shop All Products
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Hair%20Treatments" className="hover:text-[#FFFFFF] transition-colors">
                    Hair Treatments &amp; Elixirs
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Skincare" className="hover:text-[#FFFFFF] transition-colors">
                    Clinical Skincare
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#FFFFFF] transition-colors">
                    Beauty Journal
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#FFFFFF] transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#FFFFFF] mb-4">Concierge &amp; Hours</h3>
              <ul className="space-y-2 text-xs text-[#E8DDD0]/80">
                {SALON_CONTACT.hours.map((item) => (
                  <li key={item.day} className="flex justify-between gap-2">
                    <span className="text-[#E8DDD0]">{item.day}</span>
                    <span className="tabular-nums text-right">{item.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 space-y-1.5 text-sm">
                <a
                  href={SALON_CONTACT.phoneHref}
                  className="block text-[#E8DDD0] hover:text-[#B69A70] transition-colors tabular-nums"
                >
                  {SALON_CONTACT.phoneDisplay}
                </a>
                <a
                  href={SALON_CONTACT.emailHref}
                  className="block text-[#E8DDD0] hover:text-[#B69A70] transition-colors break-all"
                >
                  {SALON_CONTACT.email}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-wider text-[#B69A70] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DDD0]/60">
            <p>© {new Date().getFullYear()} Élora Beauty Lounge, Beverly Hills. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={triggerBrandIntroReplay}
                className="hover:text-[#E8DDD0] transition-colors cursor-pointer"
              >
                Brand Film
              </button>
              <Link to="/first-visit" className="hover:text-[#E8DDD0] transition-colors">
                Salon Policies
              </Link>
              <Link to="/faq" className="hover:text-[#E8DDD0] transition-colors">
                Shipping &amp; Returns
              </Link>
              <Link to="/checkout" className="hover:text-[#E8DDD0] transition-colors">
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 12}}
            className="fixed bottom-5 right-5 z-50 bg-[#29221F] text-[#F8F5F0] px-5 py-3 shadow-xl border border-[#B69A70]/40 text-sm flex items-center gap-2.5"
          >
            <Check className="w-4 h-4 text-[#B69A70] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Shopping Bag Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-[#29221F]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{x: '100%'}}
              animate={{x: 0}}
              exit={{x: '100%'}}
              transition={{type: 'spring', damping: 32, stiffness: 320}}
              className="relative z-10 w-full max-w-md bg-[#F8F5F0] h-full flex flex-col shadow-2xl border-l border-[#E8DDD0]"
              aria-label="Shopping Bag"
            >
              <div className="px-6 py-5 border-b border-[#E8DDD0] flex items-center justify-between bg-[#FFFFFF]">
                <div>
                  <h2 className="font-serif text-2xl text-[#29221F]">Your Shopping Bag</h2>
                  <p className="text-xs text-[#29221F]/65 tabular-nums">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close shopping bag"
                  className="p-2 text-[#29221F] hover:text-[#B69A70] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div className="px-6 py-3 bg-[#E8DDD0]/55 border-b border-[#E8DDD0] text-xs text-[#29221F]">
                {freeShippingRemaining === 0 && subtotal > 0 ? (
                  <span>You have unlocked complimentary US shipping.</span>
                ) : (
                  <span className="tabular-nums">
                    Add ${freeShippingRemaining.toFixed(2)} more for complimentary US shipping ($150+ orders).
                  </span>
                )}
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <ShoppingBag className="w-10 h-10 mx-auto text-[#B69A70]" />
                    <div>
                      <p className="font-serif text-xl text-[#29221F]">Your bag is empty</p>
                      <p className="text-sm text-[#29221F]/65 mt-1">
                        Explore our salon-formulated shampoos, serums, and skincare rituals.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/shop');
                      }}
                      className="px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider hover:bg-[#B69A70] transition-colors"
                    >
                      Explore the Shop
                    </button>
                  </div>
                ) : (
                  cart.map(({product, quantity}) => (
                    <div
                      key={product.id}
                      className="flex gap-4 pb-5 border-b border-[#E8DDD0]"
                    >
                      <div className="w-20 h-24 shrink-0 border border-[#E8DDD0] overflow-hidden bg-[#FFFFFF]">
                        <ProductVisual product={product} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] uppercase tracking-wider text-[#29221F]/60">
                              {product.brand}
                            </p>
                            <h3 className="font-serif text-base text-[#29221F] leading-snug">
                              {product.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-[#29221F]/50 hover:text-[#29221F] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#29221F]/60 mt-0.5">{product.size}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E8DDD0] bg-[#FFFFFF]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#29221F] hover:bg-[#F8F5F0]"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#29221F] hover:bg-[#F8F5F0]"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-medium tabular-nums">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 bg-[#FFFFFF] border-t border-[#E8DDD0] space-y-4">
                  {/* Discount Code */}
                  {appliedPromo ? (
                    <div className="flex items-center justify-between text-xs bg-[#F8F5F0] px-3 py-2 border border-[#E8DDD0]">
                      <span>
                        Code <strong>{appliedPromo.code}</strong> ({appliedPromo.label})
                      </span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="underline text-[#29221F]/70 hover:text-[#29221F]"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePromoSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. ELORA15)"
                        className="flex-1 px-3 py-2 text-xs bg-[#F8F5F0] border border-[#E8DDD0] focus:outline-none focus:border-[#B69A70]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#E8DDD0] text-[#29221F] text-xs font-medium hover:bg-[#D9BDB7] transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {promoFeedback && (
                    <p
                      className={`text-xs ${
                        promoFeedback.ok ? 'text-[#29221F]' : 'text-red-700'
                      }`}
                    >
                      {promoFeedback.text}
                    </p>
                  )}

                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#29221F]/75">
                      <span>Subtotal</span>
                      <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#B69A70]">
                        <span>Discount</span>
                        <span className="tabular-nums">−${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#29221F]/75">
                      <span>Estimated Shipping</span>
                      <span className="tabular-nums">
                        {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="w-full py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Product Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-[#29221F]/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              className="relative z-10 bg-[#FFFFFF] border border-[#E8DDD0] max-w-3xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={quickViewProduct.name}
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="absolute right-4 top-4 z-20 p-2 bg-[#F8F5F0] text-[#29221F] hover:text-[#B69A70]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/5] md:aspect-auto md:min-h-[420px] bg-[#F8F5F0]">
                <ProductVisual product={quickViewProduct} />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#29221F]/65">
                    <span>{quickViewProduct.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{quickViewProduct.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount})
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-[#29221F] leading-tight">
                    {quickViewProduct.name}
                  </h2>
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl font-medium tabular-nums text-[#29221F]">
                      ${quickViewProduct.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#29221F]/60">{quickViewProduct.size}</span>
                  </div>
                  <p className="text-sm text-[#29221F]/80 leading-relaxed">
                    {quickViewProduct.description}
                  </p>
                  <div className="pt-2 border-t border-[#E8DDD0]">
                    <p className="text-xs font-medium text-[#29221F] mb-1">Key Botanicals &amp; Actives</p>
                    <p className="text-xs text-[#29221F]/70 leading-relaxed">
                      {quickViewProduct.keyIngredients.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#29221F] mb-1">Atelier Ritual</p>
                    <p className="text-xs text-[#29221F]/70 leading-relaxed">
                      {quickViewProduct.howToUse}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E8DDD0] space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center border border-[#E8DDD0]">
                      <button
                        type="button"
                        onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-2.5 hover:bg-[#F8F5F0]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm tabular-nums">{quickViewQty}</span>
                      <button
                        type="button"
                        onClick={() => setQuickViewQty((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="p-2.5 hover:bg-[#F8F5F0]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct, quickViewQty, true);
                        setQuickViewProduct(null);
                      }}
                      className="flex-1 py-3 px-5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
                    >
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct.id)}
                      aria-label="Toggle wishlist"
                      className={`p-3 border transition-colors ${
                        isWishlisted(quickViewProduct.id)
                          ? 'border-[#B69A70] bg-[#D9BDB7]/30 text-[#29221F]'
                          : 'border-[#E8DDD0] text-[#29221F]/70 hover:text-[#29221F]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWishlisted(quickViewProduct.id) ? 'fill-[#29221F]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 bg-[#29221F]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{opacity: 0, y: -12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -12}}
              className="relative z-10 bg-[#FFFFFF] border border-[#E8DDD0] w-full max-w-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8DDD0]">
                <Search className="w-4 h-4 text-[#B69A70]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search haircare, balayage, facials, or beauty journal..."
                  className="flex-1 text-sm bg-transparent focus:outline-none text-[#29221F]"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-[#29221F]/60 hover:text-[#29221F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
                {searchResults.products.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/55 mb-2.5">
                      Apothecary Products
                    </p>
                    <div className="space-y-2">
                      {searchResults.products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false);
                            setQuickViewProduct(p);
                          }}
                          className="w-full text-left flex items-center justify-between px-3 py-2.5 hover:bg-[#F8F5F0] transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#29221F]">{p.name}</p>
                            <p className="text-xs text-[#29221F]/60">
                              {p.brand} · {p.category}
                            </p>
                          </div>
                          <span className="text-sm tabular-nums text-[#29221F]">${p.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.services.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/55 mb-2.5">
                      Salon Services
                    </p>
                    <div className="space-y-2">
                      {searchResults.services.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false);
                            navigate(`/book?service=${s.id}`);
                          }}
                          className="w-full text-left flex items-center justify-between px-3 py-2.5 hover:bg-[#F8F5F0] transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#29221F]">{s.name}</p>
                            <p className="text-xs text-[#29221F]/60">
                              {s.category} · {s.duration}
                            </p>
                          </div>
                          <span className="text-sm tabular-nums text-[#29221F]">
                            From ${s.startingPrice}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.articles.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/55 mb-2.5">
                      Beauty Journal
                    </p>
                    <div className="space-y-2">
                      {searchResults.articles.map((a) => (
                        <button
                          key={a.slug}
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false);
                            navigate(`/journal/${a.slug}`);
                          }}
                          className="w-full text-left px-3 py-2.5 hover:bg-[#F8F5F0] transition-colors"
                        >
                          <p className="text-sm font-medium text-[#29221F]">{a.title}</p>
                          <p className="text-xs text-[#29221F]/60">
                            {a.topic} · {a.readingTime}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.products.length === 0 &&
                  searchResults.services.length === 0 &&
                  searchResults.articles.length === 0 && (
                    <p className="text-sm text-center py-6 text-[#29221F]/65">
                      No matching products, services, or journal articles found for “{searchQuery}”.
                    </p>
                  )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Guest Account, Saved Wishlist & Booking Lookup Drawer */}
      <AnimatePresence>
        {isAccountOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setIsAccountOpen(false)}
              className="fixed inset-0 bg-[#29221F]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{x: '100%'}}
              animate={{x: 0}}
              exit={{x: '100%'}}
              transition={{type: 'spring', damping: 32, stiffness: 320}}
              className="relative z-10 w-full max-w-md bg-[#F8F5F0] h-full flex flex-col shadow-2xl border-l border-[#E8DDD0]"
            >
              <div className="px-6 py-5 border-b border-[#E8DDD0] flex items-center justify-between bg-[#FFFFFF]">
                <div>
                  <h2 className="font-serif text-2xl text-[#29221F]">Guest Suite</h2>
                  <p className="text-xs text-[#29221F]/65">
                    Saved wishlist &amp; appointment inquiry lookup
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen(false)}
                  aria-label="Close guest suite"
                  className="p-2 text-[#29221F] hover:text-[#B69A70]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Booking Request Lookup */}
                <section className="space-y-3">
                  <h3 className="font-serif text-xl text-[#29221F]">Check Appointment Requests</h3>
                  <p className="text-xs text-[#29221F]/70 leading-relaxed">
                    Enter the email address used for your appointment request to inspect your concierge status.
                  </p>
                  <form onSubmit={handleLookupBookings} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={lookupEmail}
                      onChange={(e) => setLookupEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E8DDD0] focus:outline-none focus:border-[#B69A70]"
                    />
                    <button
                      type="submit"
                      disabled={lookupLoading}
                      className="px-4 py-2 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider hover:bg-[#B69A70] transition-colors disabled:opacity-50"
                    >
                      {lookupLoading ? 'Checking' : 'Lookup'}
                    </button>
                  </form>
                  {lookupError && <p className="text-xs text-red-700">{lookupError}</p>}
                  {lookupResults && (
                    <div className="space-y-2 pt-2">
                      {lookupResults.length === 0 ? (
                        <p className="text-xs text-[#29221F]/65 bg-[#FFFFFF] p-3 border border-[#E8DDD0]">
                          No booking requests found for this email yet.
                        </p>
                      ) : (
                        lookupResults.map((b) => (
                          <div
                            key={b.referenceCode}
                            className="p-3.5 bg-[#FFFFFF] border border-[#E8DDD0] text-xs space-y-1"
                          >
                            <div className="flex justify-between font-medium text-[#29221F]">
                              <span>{b.serviceName}</span>
                              <span className="tabular-nums text-[#B69A70]">{b.referenceCode}</span>
                            </div>
                            <p className="text-[#29221F]/70">
                              {b.date} · {b.timeSlot} · {b.stylistName}
                            </p>
                            <p className="text-[#29221F]/60">
                              Status: Pending concierge confirmation
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </section>

                {/* Saved Wishlist */}
                <section className="space-y-3 pt-6 border-t border-[#E8DDD0]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-[#29221F]">
                      Saved Wishlist ({wishlistedProducts.length})
                    </h3>
                    <Link
                      to="/shop"
                      onClick={() => setIsAccountOpen(false)}
                      className="text-xs underline underline-offset-4 text-[#29221F]/75 hover:text-[#29221F]"
                    >
                      Browse Shop
                    </Link>
                  </div>
                  {wishlistedProducts.length === 0 ? (
                    <p className="text-xs text-[#29221F]/65 bg-[#FFFFFF] p-4 border border-[#E8DDD0]">
                      Tap the heart icon on any apothecary formula in the Shop to save it here.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {wishlistedProducts.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-3 bg-[#FFFFFF] border border-[#E8DDD0]"
                        >
                          <div className="w-14 h-16 shrink-0 border border-[#E8DDD0] overflow-hidden">
                            <ProductVisual product={product} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-serif text-[#29221F] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#29221F]/70 tabular-nums">
                              ${product.price.toFixed(2)}
                            </p>
                            <div className="mt-2 flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => {
                                  addToCart(product, 1, true);
                                  setIsAccountOpen(false);
                                }}
                                className="text-xs underline underline-offset-4 text-[#29221F] hover:text-[#B69A70]"
                              >
                                Move to Bag
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(product.id)}
                                className="text-xs text-[#29221F]/55 hover:text-[#29221F]"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
