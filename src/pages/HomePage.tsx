import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Eye, Heart, Instagram, Play, Star} from 'lucide-react';
import {triggerBrandIntroReplay} from '../components/BrandIntroOverlay';
import {HeroSlider} from '../components/HeroSlider';
import {LuxuryCarousel} from '../components/LuxuryCarousel';
import {PageMeta} from '../components/PageMeta';
import {ProductVisual} from '../components/ProductVisual';
import {useSalon} from '../context/SalonContext';
import {
  SALON_CONTACT,
  SALON_IMAGES,
  SALON_SERVICES,
  TEAM_MEMBERS,
  TESTIMONIALS,
  TRANSFORMATIONS,
} from '../data/salonData';
import {SHOP_PRODUCTS} from '../data/shopData';

const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: SALON_IMAGES.heroSalon,
    caption: 'Golden hour inside our Beverly Hills travertine styling suite.',
    linkTo: '/location',
    label: 'Visit the Lounge',
  },
  {
    id: 'ig-2',
    image: SALON_IMAGES.hairArtistry,
    caption: 'Champagne dimension and weightless movement by Claire.',
    linkTo: '/book?service=balayage-highlights',
    label: 'Book Balayage',
  },
  {
    id: 'ig-3',
    image: SALON_IMAGES.signatureFacial,
    caption: 'Seventy-five minutes of sculpted facial stillness with Elena.',
    linkTo: '/book?service=signature-facial',
    label: 'Book Signature Facial',
  },
  {
    id: 'ig-4',
    image: SALON_IMAGES.botanicalCollection,
    caption: 'Cedar & Bergamot backbar rituals crafted for home longevity.',
    linkTo: '/shop',
    label: 'Shop Apothecary',
  },
  {
    id: 'ig-5',
    image: SALON_IMAGES.silkElixir,
    caption: 'Botanica Luminous Serum & Rose Hydrosol for daily glow.',
    linkTo: '/shop?category=Hair%20Treatments',
    label: 'Explore Elixirs',
  },
  {
    id: 'ig-6',
    image: SALON_IMAGES.heroSlideHairSignature,
    caption: 'Soft caramel ribbons calibrated to catch California sunlight.',
    linkTo: '/services#color',
    label: 'Explore Color Menu',
  },
];

export function HomePage() {
  const {addToCart, setQuickViewProduct, toggleWishlist, isWishlisted} = useSalon();
  const [sliderPositions, setSliderPositions] = useState<Record<string, number>>({
    'champagne-balayage': 55,
    'silk-density-cut': 52,
    'barrier-glow-ritual': 58,
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message?: string;
  }>({type: 'idle'});

  const featuredProducts = SHOP_PRODUCTS.slice(0, 8);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus({type: 'loading'});
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: newsletterEmail.trim()}),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus({type: 'error', message: data.error || 'Subscription failed.'});
        return;
      }
      setNewsletterStatus({type: 'success', message: data.message});
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus({
        type: 'error',
        message: 'Unable to subscribe right now. Please try again shortly.',
      });
    }
  };

  return (
    <div>
      <PageMeta
        title="Beverly Hills Luxury Hair & Skincare Salon"
        description="Discover exceptional hair artistry, personalized skincare, and elevated beauty experiences designed around you at Élora Beauty Lounge in Beverly Hills."
      />

      {/* 1. Full-Width 5-Slide Cinematic Hero Slider */}
      <HeroSlider />

      {/* 2. Featured Services Image Carousel */}
      <section className="py-20 lg:py-28 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E8DDD0]">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
                Curated Service Menu
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#29221F] leading-tight">
                Signature Salon &amp; Skin Rituals
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#29221F] border-b border-[#29221F] pb-1 hover:text-[#B69A70] hover:border-[#B69A70] transition-colors self-start md:self-auto"
            >
              <span>View All 8 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 -mx-3">
            <LuxuryCarousel
              items={SALON_SERVICES}
              keyExtractor={(service) => service.id}
              desktopColumns={4}
              tabletColumns={2}
              ariaLabel="Featured salon services"
              renderItem={(service) => (
                <article className="group bg-[#FFFFFF] border border-[#E8DDD0] h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#E8DDD0]/40">
                      <img
                        src={service.image}
                        alt={service.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <p className="text-xs text-[#29221F]/60 tabular-nums">
                        {service.category} · {service.duration} · From ${service.startingPrice}
                      </p>
                      <h3 className="font-serif text-2xl text-[#29221F]">{service.name}</h3>
                      <p className="text-sm text-[#29221F]/75 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[#F8F5F0]">
                    <Link
                      to={`/book?service=${service.id}`}
                      className="text-xs uppercase tracking-[0.15em] font-medium text-[#29221F] hover:text-[#B69A70] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/services"
                      className="text-xs text-[#29221F]/60 hover:text-[#29221F] transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </article>
              )}
            />
          </div>
        </div>
      </section>

      {/* About Our Salon + Watch Brand Film */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-y border-[#E8DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 relative min-h-[360px] overflow-hidden bg-[#E8DDD0]">
              <img
                src={SALON_IMAGES.signatureFacial}
                alt="Calm luxury skincare treatment room at Élora Beauty Lounge"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70]">
                About Élora Beauty Lounge
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#29221F] leading-tight">
                Unhurried Craftsmanship in the Heart of Beverly Hills
              </h2>
              <p className="text-base text-[#29221F]/80 leading-relaxed">
                Founded on the belief that luxury beauty should feel serene rather than hurried,
                Élora Beauty Lounge pairs master-level American hair artistry with holistic
                European skin rituals. Every chair and treatment room is bathed in natural
                California light, warm travertine stone, and botanical aromas.
              </p>
              <p className="text-base text-[#29221F]/80 leading-relaxed">
                We formulate exclusively with bond-protecting color chemistry, 100% ethically
                sourced Remy hair, and barrier-first clinical skincare—so your hair and complexion
                grow healthier with every visit.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E8DDD0]">
                <div>
                  <p className="font-serif text-3xl text-[#29221F] tabular-nums">14+</p>
                  <p className="text-xs text-[#29221F]/65 mt-1">Years Master Artistry</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#29221F] tabular-nums">15 min</p>
                  <p className="text-xs text-[#29221F]/65 mt-1">Diagnostic Consultations</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#29221F] tabular-nums">100%</p>
                  <p className="text-xs text-[#29221F]/65 mt-1">Sulfate-Free Backbar</p>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/first-visit"
                  className="px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B69A70] transition-colors"
                >
                  First Visit Experience
                </Link>
                <button
                  type="button"
                  onClick={triggerBrandIntroReplay}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#29221F] text-[#29221F] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F8F5F0] transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Watch Brand Film</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Team Member Carousel */}
      <section className="py-20 lg:py-28 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E8DDD0]">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
                Leadership &amp; Artistry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#29221F]">
                Meet Our Beauty Experts
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#29221F] border-b border-[#29221F] pb-1 hover:text-[#B69A70] hover:border-[#B69A70] transition-colors self-start md:self-auto"
            >
              <span>Full Team Biographies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 -mx-3">
            <LuxuryCarousel
              items={TEAM_MEMBERS}
              keyExtractor={(member) => member.id}
              desktopColumns={2}
              tabletColumns={2}
              ariaLabel="Beauty experts team carousel"
              renderItem={(member) => (
                <article className="bg-[#FFFFFF] border border-[#E8DDD0] grid grid-cols-1 sm:grid-cols-12 items-stretch group h-full">
                  <div className="sm:col-span-5 aspect-[4/4] sm:aspect-auto min-h-[280px] overflow-hidden bg-[#E8DDD0]/50">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.title}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      style={{objectPosition: member.imagePosition}}
                      className="w-full h-full object-cover scale-125 transition-transform duration-500 group-hover:scale-[1.3]"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#B69A70] tracking-wide">
                        {member.title} · {member.experience}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#29221F]">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#29221F]/65">
                        {member.specialties.join(' · ')}
                      </p>
                      <p className="text-sm text-[#29221F]/80 leading-relaxed pt-1">
                        “{member.philosophy}”
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#F8F5F0] flex items-center justify-between">
                      <Link
                        to={`/book?stylist=${member.id}`}
                        className="text-xs uppercase tracking-[0.15em] font-medium text-[#29221F] hover:text-[#B69A70] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Book with {member.name.split(' ')[0]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to="/team"
                        className="text-xs text-[#29221F]/60 hover:text-[#29221F]"
                      >
                        Profile
                      </Link>
                    </div>
                  </div>
                </article>
              )}
            />
          </div>
        </div>
      </section>

      {/* 4. Before & After Transformation Carousel */}
      <section className="py-20 lg:py-28 bg-[#E8DDD0]/45 border-y border-[#E8DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
              Real Salon Results
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#29221F]">
              Before &amp; After Transformations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#29221F]/75">
              Drag the comparison slider on any study and browse through our signature color, cut,
              and skin transformations.
            </p>
          </div>

          <div className="-mx-3">
            <LuxuryCarousel
              items={TRANSFORMATIONS}
              keyExtractor={(item) => item.id}
              desktopColumns={2}
              tabletColumns={2}
              ariaLabel="Before and after transformation carousel"
              renderItem={(item) => {
                const pos = sliderPositions[item.id] ?? 55;
                return (
                  <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-5 sm:p-6 flex flex-col justify-between space-y-5 h-full">
                    <div className="space-y-4">
                      <div className="relative aspect-[16/10] overflow-hidden select-none bg-[#E8DDD0]">
                        <img
                          src={item.image}
                          alt={`${item.title} after result`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div
                          style={{width: `${pos}%`}}
                          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#FFFFFF]"
                        >
                          <img
                            src={item.image}
                            alt={`${item.title} before consultation state`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover max-w-none grayscale-[45%] brightness-90 contrast-90"
                            style={{width: '100%', minWidth: '480px'}}
                          />
                          <div className="absolute top-3 left-3 bg-[#29221F]/80 text-[#FFFFFF] px-2.5 py-1 text-[10px] uppercase tracking-widest">
                            Before
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-[#FFFFFF]/90 text-[#29221F] px-2.5 py-1 text-[10px] uppercase tracking-widest">
                          After
                        </div>
                        <input
                          type="range"
                          min={15}
                          max={85}
                          value={pos}
                          aria-label={`Compare before and after for ${item.title}`}
                          onChange={(e) =>
                            setSliderPositions((prev) => ({
                              ...prev,
                              [item.id]: Number(e.target.value),
                            }))
                          }
                          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                        />
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs text-[#B69A70]">
                          {item.service} · {item.stylistName} · {item.duration}
                        </p>
                        <h3 className="font-serif text-2xl text-[#29221F] leading-snug">
                          {item.title}
                        </h3>
                        <div className="text-xs text-[#29221F]/75 space-y-1.5 pt-1">
                          <p>
                            <strong className="text-[#29221F]">Before:</strong> {item.beforeSummary}
                          </p>
                          <p>
                            <strong className="text-[#29221F]">After:</strong> {item.afterSummary}
                          </p>
                        </div>
                      </div>
                    </div>
                    <Link
                      to="/book"
                      className="inline-flex items-center justify-center w-full py-2.5 border border-[#29221F] text-xs uppercase tracking-wider text-[#29221F] hover:bg-[#29221F] hover:text-[#FFFFFF] transition-colors"
                    >
                      Request Similar Consultation
                    </Link>
                  </div>
                );
              }}
            />
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonial Slider */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
              Client Reflections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
              Trusted Across Beverly Hills &amp; Brentwood
            </h2>
          </div>

          <div className="-mx-3">
            <LuxuryCarousel
              items={TESTIMONIALS}
              keyExtractor={(t) => t.id}
              desktopColumns={1}
              tabletColumns={1}
              ariaLabel="Customer testimonials slider"
              renderItem={(t) => (
                <blockquote className="bg-[#F8F5F0] border border-[#E8DDD0] p-8 sm:p-12 text-center space-y-6">
                  <div
                    className="flex items-center justify-center gap-1.5 text-[#B69A70]"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-[#B69A70]" />
                    ))}
                  </div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#29221F] leading-relaxed max-w-3xl mx-auto">
                    “{t.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#E8DDD0] max-w-md mx-auto">
                    <p className="text-sm font-medium text-[#29221F]">{t.clientName}</p>
                    <p className="text-xs text-[#29221F]/65 mt-0.5">{t.clientDetail}</p>
                    <p className="text-xs text-[#B69A70] mt-1">
                      {t.serviceTaken} · {t.outcome}
                    </p>
                  </footer>
                </blockquote>
              )}
            />
          </div>
        </div>
      </section>

      {/* 6. Beauty Product Carousel */}
      <section className="py-20 lg:py-28 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E8DDD0]">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
                The Élora Apothecary
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#29221F]">
                Featured Salon Formulations
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#29221F] border-b border-[#29221F] pb-1 hover:text-[#B69A70] hover:border-[#B69A70] transition-colors self-start md:self-auto"
            >
              <span>Shop All 12 Essentials</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-10 -mx-3">
            <LuxuryCarousel
              items={featuredProducts}
              keyExtractor={(product) => product.id}
              desktopColumns={4}
              tabletColumns={2}
              ariaLabel="Featured beauty products carousel"
              renderItem={(product) => (
                <div className="group bg-[#FFFFFF] border border-[#E8DDD0] flex flex-col justify-between h-full transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <div className="relative aspect-[4/4] overflow-hidden bg-[#F8F5F0]">
                      <ProductVisual product={product} />
                      <div className="absolute top-3 right-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Save ${product.name} to wishlist`}
                          className="p-2 bg-[#FFFFFF]/90 text-[#29221F] hover:text-[#B69A70] transition-colors shadow-xs"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isWishlisted(product.id) ? 'fill-[#29221F]' : ''
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          aria-label={`Quick view ${product.name}`}
                          className="p-2 bg-[#FFFFFF]/90 text-[#29221F] hover:text-[#B69A70] transition-colors shadow-xs"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-wider text-[#29221F]/60">
                        {product.brand} · {product.category}
                      </p>
                      <h3 className="font-serif text-xl text-[#29221F] leading-snug">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm font-medium tabular-nums text-[#29221F]">
                          ${product.price.toFixed(2)}
                        </span>
                        <span className="text-xs text-[#29221F]/60 tabular-nums">
                          {product.rating.toFixed(1)} ({product.reviewCount})
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1, true)}
                      className="w-full py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              )}
            />
          </div>
        </div>
      </section>

      {/* 7. Instagram Photo Gallery Slider */}
      <section className="py-20 bg-[#FFFFFF] border-t border-[#E8DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-2">
                Inside the Atelier
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
                Follow {SALON_CONTACT.instagramHandle}
              </h2>
            </div>
            <a
              href={SALON_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#29221F] hover:text-[#B69A70] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Open Instagram</span>
            </a>
          </div>

          <div className="-mx-3">
            <LuxuryCarousel
              items={INSTAGRAM_POSTS}
              keyExtractor={(post) => post.id}
              desktopColumns={4}
              tabletColumns={2}
              ariaLabel="Instagram photo gallery slider"
              renderItem={(post) => (
                <Link
                  to={post.linkTo}
                  className="group relative aspect-square overflow-hidden bg-[#E8DDD0] block"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/80 via-[#29221F]/20 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-[#FFFFFF]">
                    <p className="text-xs leading-relaxed">{post.caption}</p>
                    <span className="mt-2 text-[11px] uppercase tracking-wider text-[#E8DDD0] underline underline-offset-4">
                      {post.label}
                    </span>
                  </div>
                </Link>
              )}
            />
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-[#D9BDB7]/35 border-t border-[#E8DDD0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[#29221F]/75">
            The Élora Edit
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
            Receive Private Invitations &amp; 15% Off Your First Order
          </h2>
          <p className="text-sm sm:text-base text-[#29221F]/75 max-w-xl mx-auto">
            Seasonal beauty essays, haircare guidance from our Beverly Hills directors, and early
            access to limited-batch apothecary formulations.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="flex-1 px-4 py-3.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm text-[#29221F] focus:outline-none focus:border-[#29221F]"
            />
            <button
              type="submit"
              disabled={newsletterStatus.type === 'loading'}
              className="px-7 py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              {newsletterStatus.type === 'loading' ? 'Subscribing' : 'Join the Edit'}
            </button>
          </form>

          {newsletterStatus.type === 'success' && (
            <p className="text-sm text-[#29221F] bg-[#FFFFFF] border border-[#E8DDD0] py-3 px-4 max-w-lg mx-auto">
              {newsletterStatus.message}
            </p>
          )}
          {newsletterStatus.type === 'error' && (
            <p className="text-sm text-red-700">{newsletterStatus.message}</p>
          )}
        </div>
      </section>
    </div>
  );
}
