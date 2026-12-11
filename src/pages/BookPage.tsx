import React, {useEffect, useMemo, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {Calendar, CheckCircle2, Clock, Info, Sparkles, UserCheck} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {SALON_SERVICES, TEAM_MEMBERS} from '../data/salonData';

interface AvailabilitySlot {
  time: string;
  available: boolean;
}

interface BookingResult {
  referenceCode: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: string;
  stylistName: string;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  isFirstVisit: boolean;
  notes: string;
}

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  // Skip Monday if default lands on Monday
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export function BookPage() {
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get('service') || SALON_SERVICES[0].id;
  const initialStylistId = searchParams.get('stylist') || 'any';
  const initialFirstVisit = searchParams.get('firstVisit') === 'true';

  const [selectedServiceId, setSelectedServiceId] = useState<string>(() =>
    SALON_SERVICES.some((s) => s.id === initialServiceId) ? initialServiceId : SALON_SERVICES[0].id,
  );
  const [selectedStylistId, setSelectedStylistId] = useState<string>(() =>
    initialStylistId === 'any' || TEAM_MEMBERS.some((t) => t.id === initialStylistId)
      ? initialStylistId
      : 'any',
  );
  const [selectedDate, setSelectedDate] = useState<string>(getDefaultDateString);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [isClosedDay, setIsClosedDay] = useState(false);
  const [closedReason, setClosedReason] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isFirstVisit, setIsFirstVisit] = useState(initialFirstVisit);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    booking: BookingResult;
    message: string;
  } | null>(null);

  const selectedService = useMemo(
    () => SALON_SERVICES.find((s) => s.id === selectedServiceId) || SALON_SERVICES[0],
    [selectedServiceId],
  );

  const selectedStylistName = useMemo(() => {
    if (selectedStylistId === 'any') return 'First Available Master Specialist';
    return TEAM_MEMBERS.find((m) => m.id === selectedStylistId)?.name || 'First Available Master Specialist';
  }, [selectedStylistId]);

  useEffect(() => {
    let active = true;
    const fetchSlots = async () => {
      setLoadingSlots(true);
      setSelectedTimeSlot('');
      try {
        const res = await fetch(
          `/api/bookings/availability?date=${encodeURIComponent(selectedDate)}&stylistId=${encodeURIComponent(
            selectedStylistId,
          )}`,
        );
        const data = await res.json();
        if (!active) return;
        if (res.ok) {
          setIsClosedDay(Boolean(data.closed));
          setClosedReason(data.reason || '');
          setSlots(Array.isArray(data.slots) ? data.slots : []);
        } else {
          setSlots([]);
        }
      } catch {
        if (active) setSlots([]);
      } finally {
        if (active) setLoadingSlots(false);
      }
    };
    fetchSlots();
    return () => {
      active = false;
    };
  }, [selectedDate, selectedStylistId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!selectedTimeSlot) {
      setSubmitError('Please select an available time slot before submitting your request.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          serviceId: selectedService.id,
          serviceName: selectedService.name,
          servicePrice: selectedService.startingPrice,
          serviceDuration: selectedService.duration,
          stylistId: selectedStylistId,
          stylistName: selectedStylistName,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          fullName,
          email,
          phone,
          isFirstVisit,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not submit your booking request.');
        return;
      }
      setConfirmation({booking: data.booking, message: data.message});
    } catch {
      setSubmitError('Network error while saving your booking request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="py-16 lg:py-24 bg-[#F8F5F0]">
        <PageMeta
          title="Appointment Request Recorded"
          description="Your Élora Beauty Lounge appointment request summary and reference details."
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-8 sm:p-12 space-y-8">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-8 h-8 text-[#B69A70] shrink-0 mt-1" />
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B69A70]">
                  Concierge Booking Inquiry Logged · Ref {confirmation.booking.referenceCode}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
                  Thank You, {confirmation.booking.fullName}
                </h1>
                <p className="text-sm text-[#29221F]/80 leading-relaxed">
                  {confirmation.message}
                </p>
              </div>
            </div>

            <div className="bg-[#F8F5F0] border border-[#E8DDD0] p-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#E8DDD0] pb-2.5">
                <span className="text-[#29221F]/65">Requested Service</span>
                <span className="font-medium text-[#29221F]">
                  {confirmation.booking.serviceName} (From ${confirmation.booking.servicePrice})
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E8DDD0] pb-2.5">
                <span className="text-[#29221F]/65">Beauty Professional</span>
                <span className="font-medium text-[#29221F]">{confirmation.booking.stylistName}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E8DDD0] pb-2.5">
                <span className="text-[#29221F]/65">Preferred Date &amp; Time</span>
                <span className="font-medium text-[#29221F] tabular-nums">
                  {confirmation.booking.date} at {confirmation.booking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E8DDD0] pb-2.5">
                <span className="text-[#29221F]/65">Duration</span>
                <span className="text-[#29221F] tabular-nums">{confirmation.booking.serviceDuration}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#29221F]/65">Guest Contact</span>
                <span className="text-[#29221F]">
                  {confirmation.booking.email} · {confirmation.booking.phone}
                </span>
              </div>
            </div>

            <div className="p-4 bg-[#E8DDD0]/45 border border-[#E8DDD0] flex items-start gap-3 text-xs text-[#29221F]/80 leading-relaxed">
              <Info className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
              <p>
                <strong>Integration Transparency:</strong> No external calendar sync or automated
                confirmation email was dispatched because a third-party booking provider
                (<code className="text-[11px]">BOOKING_WEBHOOK_URL</code>) is not yet configured.
                Your request is saved in our local concierge ledger and visible anytime under Guest
                Suite → Check Appointment Requests.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setSelectedTimeSlot('');
                }}
                className="px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
              >
                Submit Another Request
              </button>
              <Link
                to="/first-visit"
                className="px-6 py-3 border border-[#29221F] text-[#29221F] text-xs uppercase tracking-wider font-medium hover:bg-[#F8F5F0] transition-colors"
              >
                Prepare for Your First Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Book an Appointment"
        description="Reserve your customized hair artistry, color, extensions, or skincare appointment request at Élora Beauty Lounge in Beverly Hills."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#E8DDD0]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
            Beverly Hills Reservation Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Book Your Appointment
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
            Select your preferred treatment, specialist, and time below. Your reservation request is
            logged directly with our front desk concierge for final confirmation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Steps */}
          <div className="lg:col-span-8 space-y-10">
            {/* Step 1: Service */}
            <section className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">1. Select a Service</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SALON_SERVICES.map((service) => {
                  const active = service.id === selectedServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`text-left p-4 border transition-colors ${
                        active
                          ? 'border-[#29221F] bg-[#F8F5F0]'
                          : 'border-[#E8DDD0] bg-[#FFFFFF] hover:border-[#B69A70]'
                      }`}
                    >
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="font-serif text-lg text-[#29221F]">{service.name}</span>
                        <span className="text-xs font-medium tabular-nums text-[#29221F]">
                          From ${service.startingPrice}
                        </span>
                      </div>
                      <p className="text-xs text-[#29221F]/65 mt-1 tabular-nums">
                        {service.category} · {service.duration}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Beauty Professional */}
            <section className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">2. Choose Your Beauty Expert</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedStylistId('any')}
                  className={`text-left p-4 border transition-colors ${
                    selectedStylistId === 'any'
                      ? 'border-[#29221F] bg-[#F8F5F0]'
                      : 'border-[#E8DDD0] hover:border-[#B69A70]'
                  }`}
                >
                  <p className="font-serif text-lg text-[#29221F]">First Available Master Specialist</p>
                  <p className="text-xs text-[#29221F]/65 mt-1">
                    Matched by our concierge to your hair or skin goals
                  </p>
                </button>
                {TEAM_MEMBERS.map((member) => {
                  const active = selectedStylistId === member.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedStylistId(member.id)}
                      className={`text-left p-4 border transition-colors ${
                        active
                          ? 'border-[#29221F] bg-[#F8F5F0]'
                          : 'border-[#E8DDD0] hover:border-[#B69A70]'
                      }`}
                    >
                      <p className="font-serif text-lg text-[#29221F]">{member.name}</p>
                      <p className="text-xs text-[#B69A70] mt-0.5">{member.title}</p>
                      <p className="text-xs text-[#29221F]/65 mt-1">
                        {member.specialties.slice(0, 2).join(' · ')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Date & Available Time Slots */}
            <section className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">3. Preferred Date &amp; Time</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                  >
                    Appointment Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm tabular-nums focus:outline-none focus:border-[#29221F]"
                  />
                  <p className="text-xs text-[#29221F]/60 mt-2">
                    Open Tue–Sun. Closed Mondays.
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#29221F]/70 mb-2">
                    Available Time Slots
                  </p>
                  {loadingSlots ? (
                    <div className="p-4 text-xs text-[#29221F]/65 bg-[#F8F5F0] border border-[#E8DDD0]">
                      Checking live availability...
                    </div>
                  ) : isClosedDay ? (
                    <div className="p-4 text-xs text-[#29221F] bg-[#D9BDB7]/30 border border-[#D9BDB7]">
                      {closedReason} Please choose Tuesday through Sunday.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {slots.map((slot) => {
                        const selected = selectedTimeSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setSelectedTimeSlot(slot.time)}
                            className={`py-2.5 px-3 text-xs font-medium tabular-nums border transition-colors ${
                              !slot.available
                                ? 'bg-[#F8F5F0] text-[#29221F]/35 border-[#E8DDD0] line-through cursor-not-allowed'
                                : selected
                                ? 'bg-[#29221F] text-[#FFFFFF] border-[#29221F]'
                                : 'bg-[#FFFFFF] text-[#29221F] border-[#E8DDD0] hover:border-[#B69A70]'
                            }`}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Step 4: Guest Details */}
            <section className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B69A70]" />
                <h2 className="font-serif text-2xl text-[#29221F]">4. Your Contact Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="guest-name" className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Lauren Whitmore"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div>
                  <label htmlFor="guest-email" className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div>
                  <label htmlFor="guest-phone" className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2">
                    Mobile Phone *
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(310) 555-0142"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2.5 text-sm text-[#29221F] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFirstVisit}
                      onChange={(e) => setIsFirstVisit(e.target.checked)}
                      className="w-4 h-4 accent-[#29221F]"
                    />
                    <span>This is my first visit to Élora Beauty Lounge</span>
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="guest-notes" className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2">
                    Hair History, Skin Sensitivities, or Notes
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share previous color history, desired length, or skincare sensitivities..."
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Live Appointment Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B69A70]">
                Appointment Summary
              </p>
              <h2 className="font-serif text-2xl text-[#29221F] mt-1">
                {selectedService.name}
              </h2>
            </div>

            <div className="space-y-3 text-sm border-y border-[#E8DDD0] py-4">
              <div className="flex justify-between gap-2">
                <span className="text-[#29221F]/65">Specialist</span>
                <span className="font-medium text-right">{selectedStylistName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#29221F]/65">Date</span>
                <span className="font-medium tabular-nums">{selectedDate}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#29221F]/65">Time</span>
                <span className="font-medium tabular-nums">
                  {selectedTimeSlot || 'Not yet selected'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#29221F]/65">Estimated Duration</span>
                <span className="tabular-nums">{selectedService.duration}</span>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-[#F8F5F0]">
                <span className="text-[#29221F]/65">Starting Price</span>
                <span className="font-medium tabular-nums text-base">
                  From ${selectedService.startingPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#29221F]/65 leading-relaxed">
              Submitting records your appointment inquiry in our salon concierge ledger. Final
              pricing may vary based on hair length, density, and stylist selection.
            </p>

            {submitError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || isClosedDay}
              className="w-full py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting Request...' : 'Request Appointment'}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
