import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Check, Info} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {SALON_SERVICES, type ServiceCategory} from '../data/salonData';

const SERVICE_SECTIONS: ServiceCategory[] = [
  'Hair',
  'Color',
  'Styling',
  'Extensions',
  'Skincare',
];

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');

  const visibleSections =
    activeCategory === 'All' ? SERVICE_SECTIONS : SERVICE_SECTIONS.filter((c) => c === activeCategory);

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Salon Services & Pricing"
        description="Explore luxury haircut, balayage, hair color, hand-tied extensions, blowouts, deep conditioning, and clinical facials at Élora Beauty Lounge."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#E8DDD0]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
            Service Menu · Beverly Hills
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Bespoke Hair, Color &amp; Skincare Services
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#29221F]/80 leading-relaxed">
            Every treatment begins with an unhurried consultation and includes aromatic scalp
            therapy or restorative facial touchpoints tailored to your comfort.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {(['All', ...SERVICE_SECTIONS] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-medium border transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#29221F] text-[#FFFFFF] border-[#29221F]'
                  : 'bg-[#FFFFFF] text-[#29221F] border-[#E8DDD0] hover:border-[#B69A70]'
              }`}
            >
              {cat === 'All' ? 'All Services' : cat}
            </button>
          ))}
        </div>

        {/* Pricing Transparency Notice */}
        <div className="mt-8 bg-[#E8DDD0]/55 border border-[#E8DDD0] p-5 flex items-start gap-3 text-sm text-[#29221F]">
          <Info className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Transparent Pricing Note:</strong> Listed rates are starting prices. Final
            pricing may depend on hair length, hair density, existing color condition, additional
            product formulation, and your chosen stylist’s tier. A clear quote is always reviewed
            during your consultation prior to service.
          </p>
        </div>

        {/* Service Sections */}
        <div className="mt-14 space-y-16">
          {visibleSections.map((category) => {
            const services = SALON_SERVICES.filter((s) => s.category === category);
            return (
              <section key={category} id={category.toLowerCase()} className="space-y-8">
                <div className="pb-3 border-b border-[#E8DDD0] flex items-baseline justify-between">
                  <h2 className="font-serif text-3xl text-[#29221F]">{category}</h2>
                  <span className="text-xs text-[#29221F]/60 tabular-nums">
                    {services.length} {services.length === 1 ? 'Service' : 'Services'}
                  </span>
                </div>

                <div className="space-y-8">
                  {services.map((service) => (
                    <article
                      key={service.id}
                      className="bg-[#FFFFFF] border border-[#E8DDD0] grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    >
                      <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#E8DDD0]">
                        <img
                          src={service.image}
                          alt={service.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <h3 className="font-serif text-3xl text-[#29221F]">{service.name}</h3>
                            <div className="text-right">
                              <span className="text-lg font-medium tabular-nums text-[#29221F]">
                                Starting at ${service.startingPrice}
                              </span>
                              <span className="text-xs text-[#29221F]/60 ml-2 tabular-nums">
                                · {service.duration}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm sm:text-base text-[#29221F]/80 leading-relaxed">
                            {service.description}
                          </p>
                          <div className="pt-3">
                            <p className="text-xs uppercase tracking-wider text-[#B69A70] mb-2.5">
                              What’s Included
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#29221F]/80">
                              {service.included.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#F8F5F0] flex flex-wrap items-center justify-between gap-4">
                          <Link
                            to={`/book?service=${service.id}`}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors"
                          >
                            <span>Book This Service</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            to="/first-visit"
                            className="text-xs underline underline-offset-4 text-[#29221F]/70 hover:text-[#29221F]"
                          >
                            First visit preparation guide
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
