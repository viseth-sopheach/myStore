import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { useStore } from '../context/StoreContext';
import Alert from '../components/Alert';

export default function Cart() {
  const { cart, clearCart, removeFromCart, token, updateCartItem, user } = useStore();
  const [shippingAddress, setShippingAddress] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = cart.length === 0 || subtotal >= 60 ? 0 : 6.99;
    return {
      subtotal,
      tax,
      shipping,
      total: subtotal + tax + shipping,
    };
  }, [cart]);

  const handleCheckout = async () => {
    if (!user) {
      setFeedback({ type: 'error', message: 'Please sign in before checking out.' });
      return;
    }

    if (shippingAddress.trim().length < 10) {
      setFeedback({
        type: 'error',
        message: 'Please enter a complete shipping address (at least 10 characters).',
      });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      const order = await apiRequest('/orders', {
        method: 'POST',
        token,
        body: {
          shipping_address: shippingAddress,
          items: cart.map((item) => ({ product_id: item.id, quantity: item.quantity })),
        },
      });

      clearCart();
      setShippingAddress('');
      setFeedback({ type: 'success', message: `Order #${order.id} was placed successfully.` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-shell">
      <div className="hero-card">
        <span className="eyebrow">Cart and checkout</span>
        <h1 className="section-title mt-4">Review your books, update quantities, and place an order.</h1>
        <p className="section-subtitle max-w-2xl">
          Checkout is connected to the Laravel backend so signed-in readers can keep an order history.
        </p>
      </div>

      {feedback.message && (
        <Alert type={feedback.type === 'error' ? 'error' : 'success'}>
          {feedback.message}
        </Alert>
      )}

      <div className="cart-layout">
        {/* Cart items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.length === 0 ? (
            <div className="panel p-10 text-center">
              <h2 className="text-2xl font-black text-[#123458]">Your cart is empty.</h2>
              <p className="mt-2 text-[#5b7088]">Pick a few books from the storefront and they'll show up here.</p>
              <Link to="/store" className="solid-button mt-6" style={{ display: 'inline-flex', marginTop: '1.5rem' }}>
                Continue Shopping
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <article key={item.id} className="panel p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      style={{
                        width: '5rem',
                        height: '6rem',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        background: '#fff1dc',
                        flexShrink: 0,
                      }}
                    >
                      {item.cover_url ? (
                        <img
                          src={item.cover_url}
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg font-black text-[#123458] leading-snug">{item.title}</h2>
                      <p className="mt-1 text-sm text-[#5b7088]">{item.author}</p>
                      <p className="mt-2 font-bold text-[#1b9aaa]">${Number(item.price).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center rounded-full border border-[#d7e1ea] bg-[#fffdf8] p-1">
                      <button
                        type="button"
                        onClick={() => updateCartItem(item.id, item.quantity - 1)}
                        className="qty-button"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-4 font-black text-[#123458]">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartItem(item.id, item.quantity + 1)}
                        className="qty-button qty-button--cool"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-black text-[#123458]">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-bold text-[#d1495b] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Order summary sidebar */}
        <aside className="summary-card p-6" style={{ alignSelf: 'start', position: 'sticky', top: '6rem' }}>
          <h2 className="text-2xl font-black text-[#123458]">Order Summary</h2>
          <div className="mt-6 space-y-4 text-[#5b7088]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <strong className="text-[#123458]">${totals.subtotal.toFixed(2)}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <strong className="text-[#123458]">
                {totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Estimated Tax (8%)</span>
              <strong className="text-[#123458]">${totals.tax.toFixed(2)}</strong>
            </div>
            {totals.subtotal > 0 && totals.subtotal < 60 && (
              <p className="text-xs text-[#5b7088] bg-[#fff1dc] rounded-2xl px-3 py-2">
                Add ${(60 - totals.subtotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className="flex items-center justify-between rounded-3xl bg-[#123458] px-4 py-5 text-white">
              <span className="text-lg font-bold">Total</span>
              <span className="text-3xl font-black">${totals.total.toFixed(2)}</span>
            </div>
          </div>

          <label className="mt-6 block">
            <span className="mb-2 block text-sm font-bold text-[#123458]">Shipping Address</span>
            <textarea
              className="textarea"
              placeholder="123 Story Lane, Reading City, 10001"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
            />
          </label>

          <button
            type="button"
            disabled={cart.length === 0 || submitting}
            className="solid-button mt-4 w-full"
            onClick={handleCheckout}
          >
            {submitting ? 'Processing Order...' : user ? 'Place Order' : 'Sign In to Checkout'}
          </button>
          {!user && (
            <p className="mt-4 text-center text-sm text-[#5b7088]">
              Orders require an account so customers can revisit their purchases later.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
