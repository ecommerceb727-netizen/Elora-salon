import {Link} from 'react-router-dom';
import {ArrowRight, Check} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {SALON_IMAGES, SALON_SERVICES} from '../data/salonData';

const CONSULTATION_STEPS = [
  {
    step: '01. Welcome & Beverage Ritual',
    detail:
      'Arrive ten minutes early to settle into our sunlit lounge with complimentary organic herbal tea, sparkling mineral water, or ceremonial matcha.',
  },
  {
    step: '02. Unhurried Diagnostic Consultation',
    detail:
      'Your stylist or aesthetician reviews your hair history, lifestyle, maintenance goals, and sensitivities—never rushing straight to the bowl.',
  },
  {
    step: '03. Transparent Service Blueprint',
    detail:
      'Before mixing color or beginning treatment, we confirm your customized plan, session timing, and transparent final pricing.',
  },
  {
    step: '04. Custom Ritual & Home Care Plan',
    detail:
      'After your finish, receive tailored at-home maintenance notes and product recommendations matched strictly to your hair or skin.',
  },
];

export function FirstVisitPage() {
  const recommended = SALON_SERVICES.filter((s) =>
    ['haircut-styling', 'balayage-highlights', 'signature-facial'].includes(s.id),
  );

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="First Visit Guide"
        description="Everything first-time guests need to know before visiting Élora Beauty Lounge in Beverly Hills: consultation process, preparation, and salon policies."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Welcome Header */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-[#FFFFFF] border border-[#E8DDD0]">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70]">
              New Guest Concierge Guide
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F] leading-tight">
              Your First Visit to Élora Beauty Lounge
            </h1>
            <p className="text-base text-[#29221F]/80 leading-relaxed">
              Walking into a new salon should feel effortless and reassuring. Whether you are
              joining us for dimensional color, a tailored haircut, or your first sculptural facial,
              every detail of your visit is paced around calm communication and unhurried comfort.
            </p>
            <div className="pt-2">
              <Link
                to="/book?firstVisit=true"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors"
              >
                <span>Request Your First Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[320px] overflow-hidden bg-[#E8DDD0]">
            <img
              src={SALON_IMAGES.heroSalon}
              alt="Serene lounge seating and sunlit mirrors at Élora Beauty Lounge"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Consultation Process */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-2">
              What to Expect
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
              Our Four-Step Consultation Ritual
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTATION_STEPS.map((item) => (
              <div key={item.step} className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 space-y-3">
                <h3 className="font-serif text-xl text-[#29221F]">{item.step}</h3>
                <p className="text-sm text-[#29221F]/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Prepare & Policies */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-8 space-y-5">
            <h2 className="font-serif text-3xl text-[#29221F]">How to Prepare</h2>
            <ul className="space-y-3 text-sm text-[#29221F]/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>For Hair Color &amp; Balayage:</strong> Arrive with clean, dry hair washed
                  within the past 24–48 hours and free of heavy dry shampoo or root spray.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>For Haircuts:</strong> Wear your hair styled as you normally wear it day
                  to day so your stylist can observe your natural part and texture.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>For Facials:</strong> Pause retinoids, exfoliating acids, and facial
                  waxing 48–72 hours before your appointment.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>Inspiration Photos:</strong> Save 2–3 photos of tones or silhouettes you
                  love—clarity helps us tailor your exact tone.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-8 space-y-5">
            <h2 className="font-serif text-3xl text-[#29221F]">Salon Policies</h2>
            <ul className="space-y-3 text-sm text-[#29221F]/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>48-Hour Rescheduling Courtesy:</strong> Please notify us 48 hours ahead for
                  color, extension, or facial changes (24 hours for haircuts and blowouts).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>15-Minute Grace Period:</strong> Beyond 15 minutes late, we may modify or
                  reschedule your service to respect subsequent guests’ reservations.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>Quiet Sanctuary Atmosphere:</strong> To preserve a restorative environment,
                  we kindly ask guests to keep phone calls to silent mode inside treatment areas.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#B69A70] shrink-0 mt-1" />
                <span>
                  <strong>7-Day Complimentary Refinement:</strong> If a fringe trim or tonal tweak is
                  needed within 7 days of your service, reach out and we will refine it gladly.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Recommended First-Visit Services */}
        <section className="space-y-8">
          <h2 className="font-serif text-3xl text-[#29221F]">
            Ideal First-Visit Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommended.map((s) => (
              <div
                key={s.id}
                className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[#B69A70] tabular-nums">
                    {s.category} · {s.duration} · From ${s.startingPrice}
                  </p>
                  <h3 className="font-serif text-2xl text-[#29221F]">{s.name}</h3>
                  <p className="text-sm text-[#29221F]/75 leading-relaxed">{s.shortDescription}</p>
                </div>
                <Link
                  to={`/book?service=${s.id}&firstVisit=true`}
                  className="inline-flex items-center justify-center py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider hover:bg-[#B69A70] transition-colors"
                >
                  Book First-Visit Session
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
