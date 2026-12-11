import React, {useState} from 'react';
import {CheckCircle2, Info, Mail, MessageCircle, Phone} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {SALON_CONTACT} from '../data/salonData';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Appointment & Consultation Inquiry');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share at least 10 characters in your message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit your inquiry.');
        return;
      }
      setSubmitted({
        referenceCode: data.inquiry?.referenceCode || 'INQ',
        message: data.message,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setError('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Contact Us"
        description="Contact Élora Beauty Lounge in Beverly Hills by inquiry form, phone, email, WhatsApp, or social channels."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#E8DDD0]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
            Concierge Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Contact Élora Beauty Lounge
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
            Questions about color consultations, bridal parties, gift cards, or apothecary orders?
            Our Beverly Hills concierge team responds within one business day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-10">
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#B69A70] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider text-[#B69A70]">
                      Inquiry Logged · Reference {submitted.referenceCode}
                    </p>
                    <h2 className="font-serif text-3xl text-[#29221F]">
                      Thank You for Reaching Out
                    </h2>
                    <p className="text-sm text-[#29221F]/80 leading-relaxed">{submitted.message}</p>
                  </div>
                </div>
                <div className="p-4 bg-[#F8F5F0] border border-[#E8DDD0] flex items-start gap-3 text-xs text-[#29221F]/75">
                  <Info className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
                  <p>
                    Your message has been saved to our server-side salon inbox. Connect an SMTP
                    provider in production if automated email forwarding is desired.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-3xl text-[#29221F]">Send a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Natalie Henderson"
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(310) 555-0142"
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                    >
                      Subject *
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    >
                      <option>Appointment &amp; Consultation Inquiry</option>
                      <option>Bridal &amp; Private Suite Reservations</option>
                      <option>Apothecary Shop Order Support</option>
                      <option>Gift Cards &amp; Packages</option>
                      <option>Press &amp; Editorial Partnerships</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how our stylists or concierge can assist you..."
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending Message...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Direct Channels & Hours */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-5">
              <h2 className="font-serif text-2xl text-[#29221F]">Direct Channels</h2>
              <div className="space-y-4 text-sm">
                <a
                  href={SALON_CONTACT.emailHref}
                  className="flex items-start gap-3 p-3.5 bg-[#F8F5F0] border border-[#E8DDD0] hover:border-[#B69A70] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/60">Email Concierge</p>
                    <p className="font-medium text-[#29221F] break-all">{SALON_CONTACT.email}</p>
                  </div>
                </a>

                <a
                  href={SALON_CONTACT.phoneHref}
                  className="flex items-start gap-3 p-3.5 bg-[#F8F5F0] border border-[#E8DDD0] hover:border-[#B69A70] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/60">Salon Telephone</p>
                    <p className="font-medium text-[#29221F] tabular-nums">
                      {SALON_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SALON_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 bg-[#F8F5F0] border border-[#E8DDD0] hover:border-[#B69A70] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B69A70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#29221F]/60">WhatsApp Concierge</p>
                    <p className="font-medium text-[#29221F]">Message via WhatsApp</p>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E8DDD0] flex items-center gap-6 text-xs uppercase tracking-wider">
                <a
                  href={SALON_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[#29221F] hover:text-[#B69A70]"
                >
                  Instagram
                </a>
                <a
                  href={SALON_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[#29221F] hover:text-[#B69A70]"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#29221F]">Business Hours</h2>
              <ul className="space-y-2 text-sm">
                {SALON_CONTACT.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-2">
                    <span className="text-[#29221F]">{h.day}</span>
                    <span className="tabular-nums text-[#29221F]/75 text-right">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
