import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CartItem, OrderResponse } from '../types';
import { CulinaryImage } from './CulinaryImage';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderResponse | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed' && cart.length > 0) {
      setStep('cart');
    }
  }, [open, cart.length, step]);

  const subtotal = Number(
    cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0).toFixed(2)
  );
  const tax = Number((subtotal * 0.08).toFixed(2));
  const deliveryFee =
    fulfillmentType === 'delivery' && subtotal > 0 ? (subtotal >= 120 ? 0 : 8) : 0;
  const total = Number((subtotal + tax + deliveryFee).toFixed(2));

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          fulfillmentType,
          deliveryAddress,
          notes,
          items: cart.map((entry) => ({
            id: entry.item.id,
            name: entry.item.name,
            price: entry.item.price,
            quantity: entry.quantity,
          })),
        }),
      });

      const payload = (await response.json()) as {
        order?: OrderResponse;
        error?: string;
      };

      if (!response.ok || !payload.order) {
        setError(payload.error || 'Could not submit your order. Please verify your details.');
        return;
      }

      setConfirmedOrder(payload.order);
      onClearCart();
      setStep('confirmed');
    } catch {
      setError('Network error while submitting order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order bag and checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#12100E] border-l border-[#C9A461]/25 text-[#F5EFE6] flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A461]">
                  {step === 'confirmed'
                    ? 'Order Confirmation'
                    : step === 'checkout'
                    ? 'Kitchen Dispatch'
                    : 'Your Selection'}
                </p>
                <h2 className="font-serif text-2xl text-[#FAF7F2]">
                  {step === 'confirmed'
                    ? 'Order Received'
                    : step === 'checkout'
                    ? 'Complete Your Order'
                    : 'Culinary Order Bag'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-[#F5EFE6] hover:text-[#DFC28C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'confirmed' && confirmedOrder ? (
                <div className="space-y-6">
                  <div className="p-5 bg-[#0B0A09] border border-[#C9A461]/35">
                    <div className="flex items-center gap-3 text-emerald-300">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                        Submitted to Kitchen
                      </span>
                    </div>
                    <p className="mt-3 font-serif text-3xl text-[#FAF7F2] tabular-nums">
                      {confirmedOrder.orderNumber}
                    </p>
                    <p className="mt-1 text-xs text-[#A89F91]">
                      Confirmation recorded for {confirmedOrder.customerName} ({confirmedOrder.fulfillmentType === 'delivery' ? 'Local Delivery' : 'Restaurant Pickup'}).
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <h3 className="text-xs uppercase tracking-[0.14em] text-[#C9A461]">
                      Itemized Summary (Sample Pricing)
                    </h3>
                    {confirmedOrder.items.map((line) => (
                      <div
                        key={line.id}
                        className="flex items-center justify-between py-2 border-b border-white/8"
                      >
                        <span className="text-[#D8D0C3]">
                          <span className="tabular-nums text-[#DFC28C] mr-2">
                            {line.quantity}×
                          </span>
                          {line.name}
                        </span>
                        <span className="tabular-nums text-[#FAF7F2]">
                          ${(line.price * line.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 pt-2 text-sm">
                    <div className="flex justify-between text-[#A89F91]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">${confirmedOrder.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#A89F91]">
                      <span>Estimated Tax (8%)</span>
                      <span className="tabular-nums">${confirmedOrder.tax.toFixed(2)}</span>
                    </div>
                    {confirmedOrder.deliveryFee > 0 && (
                      <div className="flex justify-between text-[#A89F91]">
                        <span>Courier Delivery</span>
                        <span className="tabular-nums">
                          ${confirmedOrder.deliveryFee.toFixed(2)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between pt-3 border-t border-white/15 font-serif text-2xl text-[#DFC28C]">
                      <span>Total</span>
                      <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      onClose();
                    }}
                    className="w-full min-h-[46px] bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DFC28C] transition-colors cursor-pointer"
                  >
                    Return to Maison Aurelia
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-[#C9A461]/55 mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-[#FAF7F2]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#A89F91] max-w-xs">
                    Select signature courses or dishes from our menu to begin your order.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 min-h-[44px] inline-flex items-center px-6 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors"
                  >
                    Browse the Menu
                  </a>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-5">
                  <p className="text-xs text-[#A89F91]">
                    Sample pricing shown. Live payment integration can be connected at deployment.
                  </p>

                  {cart.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-5 border-b border-white/10"
                    >
                      <div className="w-20 h-20 shrink-0 bg-[#0B0A09] overflow-hidden">
                        <CulinaryImage
                          src={item.image}
                          alt={item.name}
                          title={item.name}
                          visualKind={item.visualKind}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg leading-snug text-[#FAF7F2]">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="p-1 text-[#7C7367] hover:text-rose-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-xs text-[#A89F91]">{item.category}</p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-white/15 bg-[#0B0A09]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-[#F5EFE6] hover:text-[#DFC28C] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-[#F5EFE6] hover:text-[#DFC28C] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-serif text-lg text-[#DFC28C] tabular-nums">
                            ${(item.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#0B0A09] border border-white/12">
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('pickup')}
                      className={`min-h-[40px] text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                        fulfillmentType === 'pickup'
                          ? 'bg-[#C9A461] text-[#0B0A09] font-semibold'
                          : 'text-[#B8B0A2] hover:text-[#FAF7F2]'
                      }`}
                    >
                      Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('delivery')}
                      className={`min-h-[40px] text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                        fulfillmentType === 'delivery'
                          ? 'bg-[#C9A461] text-[#0B0A09] font-semibold'
                          : 'text-[#B8B0A2] hover:text-[#FAF7F2]'
                      }`}
                    >
                      Local Delivery
                    </button>
                  </div>

                  <div>
                    <label htmlFor="order-name" className="block text-xs text-[#B8B0A2] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="order-name"
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Guest full name"
                      className="w-full min-h-[44px] px-3.5 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C9A461]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="order-phone" className="block text-xs text-[#B8B0A2] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="order-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (212) 555-0100"
                        className="w-full min-h-[44px] px-3.5 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C9A461]"
                      />
                    </div>
                    <div>
                      <label htmlFor="order-email" className="block text-xs text-[#B8B0A2] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="order-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full min-h-[44px] px-3.5 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C9A461]"
                      />
                    </div>
                  </div>

                  {fulfillmentType === 'delivery' && (
                    <div>
                      <label htmlFor="order-address" className="block text-xs text-[#B8B0A2] mb-1.5">
                        Delivery Address *
                      </label>
                      <input
                        id="order-address"
                        required
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Street address, apartment / suite"
                        className="w-full min-h-[44px] px-3.5 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C9A461]"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="order-notes" className="block text-xs text-[#B8B0A2] mb-1.5">
                      Dietary Notes or Cutlery Preference
                    </label>
                    <textarea
                      id="order-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Allergies, spice preferences, or arrival notes..."
                      className="w-full p-3 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C9A461]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 border border-rose-500/40 bg-rose-950/30 text-xs text-rose-200"
                    >
                      {error}
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Footer Calculations */}
            {cart.length > 0 && step !== 'confirmed' && (
              <div className="px-6 py-5 border-t border-white/10 bg-[#0B0A09] space-y-3">
                <div className="space-y-1.5 text-xs text-[#A89F91]">
                  <div className="flex justify-between">
                    <span>Subtotal (Sample Pricing)</span>
                    <span className="tabular-nums text-[#F5EFE6]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (8%)</span>
                    <span className="tabular-nums text-[#F5EFE6]">${tax.toFixed(2)}</span>
                  </div>
                  {step === 'checkout' && fulfillmentType === 'delivery' && (
                    <div className="flex justify-between">
                      <span>Courier Delivery {subtotal >= 120 ? '(Complimentary)' : ''}</span>
                      <span className="tabular-nums text-[#F5EFE6]">
                        ${deliveryFee.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-white/10 text-base font-serif text-[#DFC28C]">
                    <span>Total</span>
                    <span className="tabular-nums text-xl">${total.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full min-h-[46px] bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DFC28C] transition-colors cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="min-h-[46px] px-4 border border-white/20 text-xs font-medium uppercase tracking-wider text-[#F5EFE6] hover:border-[#C9A461] cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={submitting}
                      className="flex-1 min-h-[46px] bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DFC28C] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? 'Submitting Order...' : 'Place Sample Order'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
