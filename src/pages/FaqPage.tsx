import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronDown, Search} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {FAQ_ITEMS, type FaqItem} from '../data/journalData';

const FAQ_CATEGORIES: FaqItem['category'][] = [
  'Booking Appointments',
  'Cancellation Policies',
  'Pricing & Consultations',
  'Hair Color & Extensions',
  'Skincare Treatments',
  'Payments, Gift Cards & Hours',
];

export function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FaqItem['category'] | 'All'>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Frequently Asked Questions"
        description="Answers to common questions about appointments, cancellation policies, pricing, consultations, balayage, extensions, skincare, payments, and hours."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="pb-8 border-b border-[#E8DDD0] space-y-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70]">
            Guest Information
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#29221F]/75 max-w-2xl">
            Everything you need to know regarding reservations, color consultations, extensions,
            facials, and our Beverly Hills concierge policies.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#29221F]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. cancellation, extensions, gift cards)..."
                aria-label="Search frequently asked questions"
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
              />
            </div>

            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setOpenIds(filteredFaqs.map((f) => f.id))}
                className="underline underline-offset-4 text-[#29221F]/75 hover:text-[#29221F]"
              >
                Expand All
              </button>
              <span aria-hidden="true" className="text-[#29221F]/30">
                ·
              </span>
              <button
                type="button"
                onClick={() => setOpenIds([])}
                className="underline underline-offset-4 text-[#29221F]/75 hover:text-[#29221F]"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(['All', ...FAQ_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#29221F] text-[#FFFFFF] border-[#29221F]'
                  : 'bg-[#FFFFFF] text-[#29221F] border-[#E8DDD0] hover:border-[#B69A70]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-[#29221F]">No matching questions found</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider"
              >
                Reset Search
              </button>
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-[#FFFFFF] border border-[#E8DDD0]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8F5F0]/50 transition-colors"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#B69A70] mb-1">
                        {item.category}
                      </p>
                      <h2 className="font-serif text-xl sm:text-2xl text-[#29221F]">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#29221F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#29221F]/80 leading-relaxed border-t border-[#F8F5F0]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl text-[#29221F]">Still Have a Specific Question?</h2>
            <p className="text-sm text-[#29221F]/70 mt-1">
              Reach our Beverly Hills concierge directly for personalized hair or skincare guidance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3 border border-[#29221F] text-xs uppercase tracking-wider font-medium hover:bg-[#F8F5F0] transition-colors"
            >
              Contact Concierge
            </Link>
            <Link
              to="/book"
              className="px-6 py-3 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium hover:bg-[#B69A70] transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
