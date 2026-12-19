import { useState } from 'react';
import { ShoppingCart, CheckCircle2, Trash2, BookOpen } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const PRODUCTS = [
  { id: 'b1', title: 'Everyday Gardening Almanac', price: 18 },
  { id: 'b2', title: 'Simple 30-Minute Soups', price: 22 },
  { id: 'b3', title: 'Beginner Watercolor Notebook', price: 14 },
];

export function OnlineCheckoutSim({ onComplete }: SimProps) {
  const [cart, setCart] = useState<string[]>([]);
  const [step, setStep] = useState<'browse' | 'cart' | 'done'>('browse');
  const [paymentChoice, setPaymentChoice] = useState('Credit Card (Fictional Demo)');
  const [autoRenewChecked, setAutoRenewChecked] = useState(false);

  const add = (id: string) => setCart((prev) => [...prev, id]);
  const remove = (idx: number) => setCart((prev) => prev.filter((_, i) => i !== idx));

  const cartItems = cart.map((id) => PRODUCTS.find((p) => p.id === id)!);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  const finishOrder = () => {
    setStep('done');
    onComplete?.();
  };

  return (
    <div className="space-y-5 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="rounded-xl bg-warm-soft p-3.5 text-sm text-navy">
        <strong>Fictional shopping practice:</strong> Never enter real credit card numbers or
        payment info. Everything here uses pretend demo items only.
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div>
          <p className="text-xs font-medium text-accent">Fictional Storefront</p>
          <h3 className="font-display text-xl font-semibold text-navy">Corner Bookshop</h3>
        </div>
        {step !== 'done' && (
          <button
            type="button"
            onClick={() => setStep(step === 'browse' ? 'cart' : 'browse')}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4 text-accent" aria-hidden="true" />
            {step === 'browse' ? `View Cart (${cart.length})` : 'Continue Browsing'}
          </button>
        )}
      </div>

      {step === 'browse' && (
        <div className="grid gap-4 md:grid-cols-3">
          {PRODUCTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-canvas p-4"
            >
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <h4 className="font-semibold text-navy">{item.title}</h4>
                <p className="font-mono text-sm font-medium text-navy tabular-nums">
                  ${item.price}.00
                </p>
              </div>
              <button
                type="button"
                onClick={() => add(item.id)}
                className="w-full rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {step === 'cart' && (
        <div className="space-y-5">
          {cartItems.length === 0 ? (
            <p className="rounded-xl bg-surface-subtle p-6 text-center text-sm text-muted">
              Your fictional cart is empty. Add a book above to walk through checkout!
            </p>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <h4 className="font-display text-lg font-semibold text-navy">Your Cart</h4>
                <div className="divide-y divide-hairline rounded-xl border border-hairline">
                  {cartItems.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex items-center justify-between p-4">
                      <div>
                        <p className="text-sm font-semibold text-navy">{item.title}</p>
                        <p className="font-mono text-xs text-muted tabular-nums">
                          ${item.price}.00
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(idx)}
                        aria-label={`Remove ${item.title}`}
                        className="rounded p-1.5 text-muted hover:bg-danger-soft hover:text-danger cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Recurring billing awareness checkbox */}
                <label className="flex items-start gap-2.5 rounded-xl bg-surface-subtle p-3.5 text-xs text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRenewChecked}
                    onChange={(e) => setAutoRenewChecked(e.target.checked)}
                    className="mt-0.5"
                  />
                  <span>
                    Optional lesson check: Sign up for “Monthly Book Box” ($19/month automatic
                    renewal). Leave unchecked if you only want a one-time purchase!
                  </span>
                </label>
              </div>

              <div className="space-y-4 rounded-xl border border-hairline bg-canvas p-5 lg:col-span-5">
                <h4 className="font-display text-lg font-semibold text-navy">Review Order</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Subtotal</span>
                    <span className="font-mono tabular-nums text-navy">${subtotal}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Shipping</span>
                    <span className="text-success font-medium">Free (Demo)</span>
                  </div>
                  <div className="flex justify-between border-t border-hairline pt-2 font-semibold text-navy">
                    <span>Total Today</span>
                    <span className="font-mono tabular-nums">${subtotal}.00</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-muted">Choose fictional payment method</p>
                  <select
                    value={paymentChoice}
                    onChange={(e) => setPaymentChoice(e.target.value)}
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                  >
                    <option>Credit Card (Fictional Demo)</option>
                    <option>PayPal (Fictional Demo)</option>
                    <option>Apple Pay / Google Wallet (Fictional Demo)</option>
                  </select>
                </div>

                <p className="text-xs text-muted">
                  Simulated shipping: 123 Sample Maple St, Oakwood (fictional placeholder).
                </p>

                <button
                  type="button"
                  onClick={finishOrder}
                  className="w-full rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
                >
                  Place Fictional Order
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 'done' && (
        <div className="space-y-4 rounded-xl bg-success-soft p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h4 className="font-display text-2xl font-semibold text-navy">
            Simulated Order Confirmed!
          </h4>
          <p className="mx-auto max-w-lg text-sm text-ink">
            Order #DEMO-4082 · Total <span className="font-mono">${subtotal}.00</span> via{' '}
            {paymentChoice}.{' '}
            {autoRenewChecked
              ? 'Notice you opted into the pretend monthly renewal checkbox—on real stores, always uncheck unwanted subscriptions!'
              : 'Great job avoiding the optional recurring subscription checkbox!'}
          </p>
          <p className="text-xs text-muted">
            No real payment was processed and no personal information was collected.
          </p>
          <button
            type="button"
            onClick={() => {
              setCart([]);
              setAutoRenewChecked(false);
              setStep('browse');
            }}
            className="rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
}
