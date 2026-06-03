import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';
import { roleLabel } from '../lib/auth';
import { useStore } from '../context/StoreContext';
import LoadingPanel from '../components/LoadingPanel';

export default function User() {
  const { token, user } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/orders', { token })
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <section className="page-shell">
      {/* Header */}
      <div className="hero-card">
        <span className="eyebrow">Customer account</span>
        <h1 className="section-title mt-4">Welcome back, {user?.name}.</h1>
        <p className="section-subtitle max-w-2xl">
          View your profile and order history from past checkouts.
        </p>
      </div>

      {/* Profile stat cards */}
      <div className="stats-grid">
        <article className="stat-card p-6" style={{ gridColumn: 'span 1' }}>
          <div className="text-sm font-semibold text-[#5b7088]">Email</div>
          <p
            className="mt-2 font-black text-[#123458]"
            style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', wordBreak: 'break-word' }}
          >
            {user?.email}
          </p>
        </article>
        <article className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Orders placed</div>
          <p className="mt-2 text-3xl font-black text-[#123458]">{orders.length}</p>
        </article>
        <article className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Account type</div>
          <p className="mt-2 text-xl font-black text-[#123458]">{roleLabel(user)}</p>
        </article>
      </div>

      {/* Orders table */}
      <div className="table-card overflow-hidden">
        <div className="border-b border-[#d7e1ea] px-6 py-5">
          <h2 className="text-2xl font-black text-[#123458]">Order History</h2>
          <p className="mt-1 text-sm text-[#5b7088]">Every checkout from the cart appears here.</p>
        </div>

        {loading ? (
          <LoadingPanel message="Loading your orders..." />
        ) : error ? (
          <div className="p-10 text-center text-[#aa3140]">{error}</div>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center text-[#5b7088]">
            You haven&apos;t placed an order yet.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="responsive-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Status</th>
                  <th>Books</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td data-label="Order">
                      <div className="font-black text-[#123458]">#{order.id}</div>
                      <p className="mt-1 text-sm text-[#5b7088]">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </td>
                    <td data-label="Status">
                      <span className="status-chip status-chip--warm">{order.status}</span>
                    </td>
                    <td data-label="Books" className="text-[#5b7088]" style={{ maxWidth: '220px' }}>
                      {order.items.map((item) => `${item.title} ×${item.quantity}`).join(', ')}
                    </td>
                    <td data-label="Total" className="font-black text-[#123458]">
                      ${Number(order.total).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
