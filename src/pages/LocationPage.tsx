import {Link} from 'react-router-dom';
import {Car, Clock, ExternalLink, Info, Mail, MapPin, Phone} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {SALON_CONTACT, SALON_IMAGES} from '../data/salonData';

export function LocationPage() {
  const googleMapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapsConfigured = Boolean(googleMapsKey && String(googleMapsKey).trim().length > 0);

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Location, Parking & Hours"
        description="Visit Élora Beauty Lounge in Beverly Hills, California. View opening hours, parking details, and Google Maps configuration status."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl pb-10 border-b border-[#E8DDD0]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
            Beverly Hills Flagship
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Location, Hours &amp; Arrival
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
            Set in the tranquil Golden Triangle district of Beverly Hills, California, with nearby
            complimentary two-hour municipal structure parking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Columns: Address, Hours, Parking, Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B69A70] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-serif text-2xl text-[#29221F]">Salon Address</h2>
                  <p className="text-sm text-[#29221F] mt-1.5 leading-relaxed">
                    {SALON_CONTACT.addressLine1}
                    <br />
                    {SALON_CONTACT.addressCityStateZip}
                    <br />
                    United States
                  </p>
                  <p className="text-xs text-[#29221F]/60 mt-2">
                    Placeholder street suite address provided for client branding customization.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F8F5F0] flex flex-wrap gap-3">
                <a
                  href={SALON_CONTACT.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
                >
                  <span>Get Directions (Beverly Hills)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center px-5 py-3 border border-[#29221F] text-[#29221F] text-xs uppercase tracking-wider font-medium hover:bg-[#F8F5F0] transition-colors"
                >
                  Book Appointment
                </Link>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">Opening Hours</h2>
              </div>
              <ul className="space-y-2.5 text-sm">
                {SALON_CONTACT.hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex justify-between gap-4 pb-2 border-b border-[#F8F5F0] last:border-b-0 last:pb-0"
                  >
                    <span className="font-medium text-[#29221F]">{item.day}</span>
                    <span className="tabular-nums text-[#29221F]/75 text-right">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <Car className="w-5 h-5 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">Parking &amp; Valet</h2>
              </div>
              <p className="text-sm text-[#29221F]/80 leading-relaxed">
                Beverly Hills municipal parking structures on Canon Drive and Crescent Drive offer
                complimentary parking for the first two hours before 6:00 PM. Private valet drop-off
                is available curbside for facial and bridal guests upon request.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-3">
              <h2 className="font-serif text-2xl text-[#29221F]">Direct Contact</h2>
              <div className="space-y-2 text-sm">
                <a
                  href={SALON_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 text-[#29221F] hover:text-[#B69A70] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B69A70]" />
                  <span>{SALON_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={SALON_CONTACT.emailHref}
                  className="flex items-center gap-2.5 text-[#29221F] hover:text-[#B69A70]"
                >
                  <Mail className="w-4 h-4 text-[#B69A70]" />
                  <span>{SALON_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Honest Google Maps Integration Status + Salon Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E8DDD0] overflow-hidden">
              {mapsConfigured ? (
                <div className="aspect-[16/10] w-full">
                  <iframe
                    title="Élora Beauty Lounge Location Map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
                      String(googleMapsKey),
                    )}&q=Beverly+Hills,CA+90210`}
                  />
                </div>
              ) : (
                <div className="p-8 sm:p-10 space-y-6 bg-gradient-to-br from-[#F8F5F0] to-[#E8DDD0]/60">
                  <div className="flex items-start gap-3 p-4 bg-[#FFFFFF] border border-[#E8DDD0]">
                    <Info className="w-5 h-5 text-[#B69A70] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-[#29221F]/80 space-y-1.5 leading-relaxed">
                      <p className="font-medium text-[#29221F]">
                        Interactive Google Maps Configuration Required
                      </p>
                      <p>
                        Google Maps Platform was not enabled in this workspace, so no live map tiles
                        are rendered here. To activate the interactive map, configure{' '}
                        <code className="bg-[#F8F5F0] px-1.5 py-0.5 text-[11px]">
                          VITE_GOOGLE_MAPS_API_KEY
                        </code>{' '}
                        in your environment variables and update the salon’s verified street
                        address.
                      </p>
                    </div>
                  </div>

                  {/* Clean Beverly Hills District Schematic */}
                  <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-6">
                    <p className="text-xs uppercase tracking-wider text-[#B69A70] mb-3">
                      Beverly Hills Golden Triangle Schematic
                    </p>
                    <svg
                      viewBox="0 0 600 280"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Architectural street orientation schematic of Beverly Hills Golden Triangle"
                    >
                      <rect width="600" height="280" fill="#F8F5F0" />
                      {/* Streets */}
                      <line x1="40" y1="65" x2="560" y2="65" stroke="#E8DDD0" strokeWidth="10" />
                      <line x1="40" y1="150" x2="560" y2="150" stroke="#E8DDD0" strokeWidth="8" />
                      <line x1="40" y1="225" x2="560" y2="225" stroke="#E8DDD0" strokeWidth="12" />
                      <line x1="160" y1="25" x2="160" y2="260" stroke="#E8DDD0" strokeWidth="8" />
                      <line x1="310" y1="25" x2="310" y2="260" stroke="#E8DDD0" strokeWidth="10" />
                      <line x1="460" y1="25" x2="460" y2="260" stroke="#E8DDD0" strokeWidth="8" />
                      {/* Street labels */}
                      <text x="55" y="55" fill="#7D6F68" fontSize="10" letterSpacing="1.2">
                        N. SANTA MONICA BLVD
                      </text>
                      <text x="55" y="140" fill="#7D6F68" fontSize="10" letterSpacing="1.2">
                        BRIGHTON WAY
                      </text>
                      <text x="55" y="213" fill="#7D6F68" fontSize="10" letterSpacing="1.2">
                        WILSHIRE BLVD
                      </text>
                      <text x="322" y="45" fill="#7D6F68" fontSize="10" letterSpacing="1.2">
                        N. CANON DR
                      </text>
                      {/* Salon Marker */}
                      <circle cx="310" cy="112" r="22" fill="#D9BDB7" fillOpacity="0.45" />
                      <circle cx="310" cy="112" r="9" fill="#29221F" />
                      <circle cx="310" cy="112" r="3.5" fill="#B69A70" />
                      <rect x="330" y="92" width="175" height="40" fill="#FFFFFF" stroke="#E8DDD0" />
                      <text x="342" y="109" fill="#29221F" fontSize="10" fontFamily="serif" fontWeight="600">
                        ÉLORA BEAUTY LOUNGE
                      </text>
                      <text x="342" y="123" fill="#7D6F68" fontSize="8.5">
                        Placeholder Suite · 90210
                      </text>
                      {/* Parking */}
                      <rect x="145" y="98" width="26" height="26" rx="3" fill="#B69A70" />
                      <text x="158" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                        P
                      </text>
                    </svg>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DDD0] grid grid-cols-1 sm:grid-cols-2 items-stretch">
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={SALON_IMAGES.heroSalon}
                  alt="Inside Élora Beauty Lounge"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex flex-col justify-center space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#B69A70]">
                  Private Sanctuary
                </p>
                <h3 className="font-serif text-2xl text-[#29221F]">
                  Arrive Ten Minutes Early
                </h3>
                <p className="text-sm text-[#29221F]/75 leading-relaxed">
                  Unwind in our champagne-travertine reception lounge before your specialist greets
                  you for your personalized consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
