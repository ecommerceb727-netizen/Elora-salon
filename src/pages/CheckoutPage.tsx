import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {AlertCircle, ArrowLeft, Lock} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {ProductVisual} from '../components/ProductVisual';
import {useSalon} from '../context/SalonContext';

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingFee,
    estimatedTax,
    orderTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useSalon();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('CA');
  const [zip, setZip] = useState('');

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ok: boolean; text: string} | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [stripeNotice, setStripeNotice] = useState<{
    draftReference: string;
    message: string;
  } | null>(null);

  const handlePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await applyPromoCode(promoInput);
    setPromoMsg({ok: res.ok, text: res.message});
    if (res.ok) setPromoInput('');
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    setStripeNotice(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          items: cart.map((item) => ({
            id: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
          })),
          customer: {
            fullName,
            email,
            phone,
            address,
            city,
            state: stateCode,
            zip,
          },
          promoCode: appliedPromo?.code || '',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCheckoutError(data.error || 'Please verify all shipping fields.');
        return;
      }

      if (!data.paymentConfigured) {
        setStripeNotice({
          draftReference: data.draftReference,
          message: data.message,
        });
      }
    } catch {
      setCheckoutError('Unable to reach checkout endpoint right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Checkout"
        description="Review your Élora Beauty Lounge apothecary bag, shipping details, and payment configuration."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#29221F]/70 hover:text-[#29221F] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </Link>

        <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F] pb-8 border-b border-[#E8DDD0]">
          Apothecary Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="mt-10 bg-[#FFFFFF] border border-[#E8DDD0] p-12 text-center space-y-4">
            <h2 className="font-serif text-3xl text-[#29221F]">Your Shopping Bag Is Empty</h2>
            <p className="text-sm text-[#29221F]/70">
              Add botanical haircare or skincare rituals from our shop before checking out.
            </p>
            <Link
              to="/shop"
              className="inline-block px-7 py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider font-medium"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Customer Information Form */}
            <form
              onSubmit={handleCheckout}
              className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-serif text-2xl text-[#29221F]">
                Shipping &amp; Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Whitmore"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(310) 555-0199"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="1234 Sunset Plaza Dr"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Los Angeles"
                    className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={stateCode}
                      onChange={(e) => setStateCode(e.target.value)}
                      placeholder="CA"
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#29221F]/70 mb-1.5">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="90210"
                      className="w-full px-4 py-3 bg-[#F8F5F0] border border-[#E8DDD0] text-sm tabular-nums focus:outline-none focus:border-[#29221F]"
                    />
                  </div>
                </div>
              </div>

              {checkoutError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">
                  {checkoutError}
                </p>
              )}

              {stripeNotice && (
                <div className="p-5 bg-[#E8DDD0]/55 border border-[#B69A70] space-y-2 text-sm text-[#29221F]">
                  <div className="flex items-center gap-2 font-medium">
                    <AlertCircle className="w-4 h-4 text-[#B69A70]" />
                    <span>
                      Payment Gateway Configuration Required (Draft {stripeNotice.draftReference})
                    </span>
                  </div>
                  <p className="text-xs text-[#29221F]/80 leading-relaxed">
                    {stripeNotice.message}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {submitting
                    ? 'Verifying Checkout...'
                    : `Review Payment · $${orderTotal.toFixed(2)}`}
                </span>
              </button>
            </form>

            {/* Order Summary */}
            <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8DDD0] p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl text-[#29221F]">Order Summary</h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cart.map(({product, quantity}) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 pb-3 border-b border-[#F8F5F0]"
                  >
                    <div className="w-14 h-16 shrink-0 border border-[#E8DDD0] overflow-hidden">
                      <ProductVisual product={product} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-serif text-[#29221F] truncate">{product.name}</p>
                      <p className="text-xs text-[#29221F]/65 tabular-nums">
                        Qty {quantity} × ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Discount Code */}
              {appliedPromo ? (
                <div className="flex items-center justify-between text-xs bg-[#F8F5F0] p-3 border border-[#E8DDD0]">
                  <span>
                    Code <strong>{appliedPromo.code}</strong> applied ({appliedPromo.label})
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
                <form onSubmit={handlePromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Discount code (try ELORA15)"
                    className="flex-1 px-3 py-2 text-xs bg-[#F8F5F0] border border-[#E8DDD0] focus:outline-none focus:border-[#29221F]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#E8DDD0] text-xs font-medium hover:bg-[#D9BDB7] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoMsg && (
                <p className={`text-xs ${promoMsg.ok ? 'text-[#29221F]' : 'text-red-700'}`}>
                  {promoMsg.text}
                </p>
              )}

              <div className="space-y-2 text-sm pt-2 border-t border-[#E8DDD0]">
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
                  <span>US Shipping</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#29221F]/75">
                  <span>Estimated CA Tax (9.5%)</span>
                  <span className="tabular-nums">${estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-medium pt-3 border-t border-[#E8DDD0]">
                  <span>Total</span>
                  <span className="tabular-nums">${orderTotal.toFixed(2)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
