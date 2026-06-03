import { useEffect, useState } from 'react';
import { FiEdit2, FiRefreshCw, FiTrash2, FiBookOpen, FiUsers } from 'react-icons/fi';
import { apiRequest } from '../lib/api';
import { useStore } from '../context/StoreContext';
import Alert from '../components/Alert';
import LoadingPanel from '../components/LoadingPanel';

const emptyForm = {
  title: '',
  author: '',
  category: '',
  price: '',
  inventory: '',
  cover_url: '',
  description: '',
  featured: false,
  published_year: '',
};

const emptyUserForm = {
  name: '',
  email: '',
  password: '',
  is_admin: false,
};

export default function Admin() {
  const { token } = useStore();
  const [activeTab, setActiveTab] = useState('books');

  const [catalog, setCatalog] = useState({ products: [], categories: [] });
  const [users, setUsers] = useState([]);
  const [dashboard, setDashboard] = useState({
    totals: { revenue: 0, orders: 0, books_sold: 0, customers: 0 },
    recent_orders: [],
  });

  // Book form
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [bookError, setBookError] = useState('');

  // User form
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [editingUserId, setEditingUserId] = useState(null);
  const [userMessage, setUserMessage] = useState('');
  const [userError, setUserError] = useState('');

  const [loading, setLoading] = useState(true);
  const [adminError, setAdminError] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    setAdminError('');
    try {
      const [productsData, usersData, dashboardData] = await Promise.all([
        apiRequest('/products'),
        apiRequest('/users', { token }),
        apiRequest('/admin/dashboard', { token }),
      ]);
      setCatalog(productsData);
      setUsers(usersData);
      setDashboard(dashboardData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
      setAdminError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [token]);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage('');
    setBookError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      inventory: Number(form.inventory),
      published_year: form.published_year ? Number(form.published_year) : null,
    };
    setBookError('');
    try {
      await apiRequest(editingId ? `/products/${editingId}` : '/products', {
        method: editingId ? 'PUT' : 'POST',
        token,
        body: payload,
      });
      setMessage(editingId ? 'Book updated successfully.' : 'Book created successfully.');
      resetForm();
      await loadAdminData();
    } catch (error) {
      setBookError(error.message);
    }
  };

  const resetUserForm = () => {
    setEditingUserId(null);
    setUserForm(emptyUserForm);
    setUserMessage('');
    setUserError('');
  };

  const handleUserSubmit = async (event) => {
    event.preventDefault();
    setUserError('');
    try {
      const payload = { ...userForm };
      if (editingUserId && !payload.password) delete payload.password;
      await apiRequest(editingUserId ? `/users/${editingUserId}` : '/users', {
        method: editingUserId ? 'PUT' : 'POST',
        token,
        body: payload,
      });
      setUserMessage(editingUserId ? 'User updated successfully.' : 'User created successfully.');
      resetUserForm();
      await loadAdminData();
    } catch (error) {
      setUserError(error.message);
    }
  };

  const handleUserDelete = async (id) => {
    setUserError('');
    try {
      await apiRequest(`/users/${id}`, { method: 'DELETE', token });
      setUserMessage('User deleted successfully.');
      await loadAdminData();
    } catch (error) {
      setUserError(error.message);
    }
  };

  return (
    <section className="page-shell">
      {/* Header */}
      <div className="hero-card">
        <span className="eyebrow">Admin dashboard</span>
        <h1 className="section-title mt-4 text-xl">
          Manage the catalog, watch orders come in, and monitor customers.
        </h1>
        <p className="section-subtitle max-w-3xl">
          This page is reserved for administrators and connected to protected Laravel endpoints.
        </p>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        <div className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Revenue</div>
          <div className="mt-2 text-3xl font-black text-[#123458]">
            ${Number(dashboard.totals.revenue).toFixed(2)}
          </div>
        </div>
        <div className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Orders</div>
          <div className="mt-2 text-3xl font-black text-[#123458]">{dashboard.totals.orders}</div>
        </div>
        <div className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Books Sold</div>
          <div className="mt-2 text-3xl font-black text-[#123458]">{dashboard.totals.books_sold}</div>
        </div>
        <div className="stat-card p-6">
          <div className="text-sm font-semibold text-[#5b7088]">Customers</div>
          <div className="mt-2 text-3xl font-black text-[#123458]">{dashboard.totals.customers}</div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="tab-bar">
        <button
          onClick={() => setActiveTab('books')}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold transition-all ${
            activeTab === 'books'
              ? 'bg-[#123458] text-white shadow-lg'
              : 'bg-[#fffdf8] text-[#5b7088] hover:bg-[#f2efe6] border border-[#d7e1ea]'
          }`}
        >
          <FiBookOpen />
          Manage Books
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold transition-all ${
            activeTab === 'users'
              ? 'bg-[#123458] text-white shadow-lg'
              : 'bg-[#fffdf8] text-[#5b7088] hover:bg-[#f2efe6] border border-[#d7e1ea]'
          }`}
        >
          <FiUsers />
          Manage Users
        </button>
      </div>

      {adminError && (
        <Alert type="error">{adminError}</Alert>
      )}

      {loading ? (
        <LoadingPanel message="Loading dashboard data..." />
      ) : activeTab === 'books' ? (
        /* ─── Books Tab ─── */
        <div className="admin-layout">
          {/* Book form */}
          <div className="panel p-6" style={{ alignSelf: 'start', position: 'sticky', top: '6rem' }}>
            <h2 className="mb-5 text-2xl font-black text-[#123458]">
              {editingId ? 'Edit Book' : 'Add New Book'}
            </h2>
            {message && (
              <div className="mb-4 rounded-3xl bg-[#f3fffb] px-4 py-3 text-sm font-bold text-[#1d7369]">
                {message}
              </div>
            )}
            {bookError && (
              <Alert type="error" className="mb-4">{bookError}</Alert>
            )}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                className="field"
                placeholder="Book title"
                value={form.title}
                onChange={(e) => setForm((c) => ({ ...c, title: e.target.value }))}
                required
              />
              <input
                className="field"
                placeholder="Author"
                value={form.author}
                onChange={(e) => setForm((c) => ({ ...c, author: e.target.value }))}
                required
              />
              <input
                className="field"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm((c) => ({ ...c, category: e.target.value }))}
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  className="field"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price"
                  value={form.price}
                  onChange={(e) => setForm((c) => ({ ...c, price: e.target.value }))}
                  required
                />
                <input
                  className="field"
                  type="number"
                  min="0"
                  placeholder="Inventory"
                  value={form.inventory}
                  onChange={(e) => setForm((c) => ({ ...c, inventory: e.target.value }))}
                  required
                />
              </div>
              <input
                className="field"
                placeholder="Cover image URL (optional)"
                value={form.cover_url}
                onChange={(e) => setForm((c) => ({ ...c, cover_url: e.target.value }))}
              />
              <input
                className="field"
                type="number"
                min="0"
                placeholder="Published year (optional)"
                value={form.published_year}
                onChange={(e) => setForm((c) => ({ ...c, published_year: e.target.value }))}
              />
              <textarea
                className="textarea"
                placeholder="Book description"
                value={form.description}
                onChange={(e) => setForm((c) => ({ ...c, description: e.target.value }))}
                required
              />
              <label className="flex items-center gap-3 text-sm text-[#5b7088]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((c) => ({ ...c, featured: e.target.checked }))}
                  className="h-4 w-4 accent-[#1b9aaa]"
                />
                Feature this book on the storefront
              </label>
              <div className="flex gap-3">
                {editingId && (
                  <button type="button" className="ghost-button flex-1" onClick={resetForm}>
                    Cancel
                  </button>
                )}
                <button type="submit" className="solid-button flex-1">
                  {editingId ? 'Save Changes' : 'Create Book'}
                </button>
              </div>
            </form>
          </div>

          {/* Book list + recent orders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="table-card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[#d7e1ea] px-5 py-4">
                <div>
                  <h2 className="text-xl font-black text-[#123458]">Book Inventory</h2>
                  <p className="mt-1 text-sm text-[#5b7088]">{catalog.products.length} books in the catalog</p>
                </div>
                <button type="button" className="solid-button-secondary" onClick={loadAdminData}>
                  <FiRefreshCw />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </div>
              <div className="table-wrapper">
                <table className="responsive-table">
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalog.products.map((product) => (
                      <tr key={product.id}>
                        <td data-label="Book">
                          <div className="font-black text-[#123458]">{product.title}</div>
                          <div className="mt-1 text-sm text-[#5b7088]">
                            {product.author} · {product.category}
                          </div>
                        </td>
                        <td data-label="Price">${Number(product.price).toFixed(2)}</td>
                        <td data-label="Stock">{product.inventory}</td>
                        <td data-label="Actions">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              className="ghost-button"
                              style={{ minHeight: 0, padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                              onClick={() => {
                                setEditingId(product.id);
                                setForm({
                                  title: product.title,
                                  author: product.author,
                                  category: product.category,
                                  price: product.price,
                                  inventory: product.inventory,
                                  cover_url: product.cover_url || '',
                                  description: product.description,
                                  featured: product.featured,
                                  published_year: product.published_year || '',
                                });
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                            >
                              <FiEdit2 />
                              Edit
                            </button>
                            <button
                              type="button"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                borderRadius: '14px',
                                background: '#d1495b',
                                color: 'white',
                                padding: '0.4rem 0.75rem',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                border: 'none',
                                cursor: 'pointer',
                              }}
                              onClick={async () => {
                                await apiRequest(`/products/${product.id}`, { method: 'DELETE', token });
                                await loadAdminData();
                              }}
                            >
                              <FiTrash2 />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent orders */}
            <div className="table-card overflow-hidden">
              <div className="border-b border-[#d7e1ea] px-5 py-4">
                <h2 className="text-xl font-black text-[#123458]">Recent Orders</h2>
              </div>
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {dashboard.recent_orders.length === 0 ? (
                  <p className="text-center text-sm text-[#5b7088] py-6">No orders yet.</p>
                ) : (
                  dashboard.recent_orders.map((order) => (
                    <div key={order.id} className="rounded-3xl border border-[#d7e1ea] bg-[#fffdf8] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-black text-[#123458]">Order #{order.id}</div>
                        <span className="status-chip status-chip--warm">{order.status}</span>
                      </div>
                      <div className="mt-2 text-sm text-[#5b7088]">
                        {order.customer_name} · {order.customer_email}
                      </div>
                      <div className="mt-2 font-bold text-[#123458]">${Number(order.total).toFixed(2)}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ─── Users Tab ─── */
        <div className="admin-layout">
          {/* User form */}
          <div className="panel p-6" style={{ alignSelf: 'start', position: 'sticky', top: '6rem' }}>
            <h2 className="mb-5 text-2xl font-black text-[#123458]">
              {editingUserId ? 'Edit User' : 'Add New User'}
            </h2>
            {userMessage && (
              <div className="mb-4 rounded-3xl bg-[#f3fffb] px-4 py-3 text-sm font-bold text-[#1d7369]">
                {userMessage}
              </div>
            )}
            {userError && (
              <Alert type="error" className="mb-4">{userError}</Alert>
            )}
            <form className="space-y-4" onSubmit={handleUserSubmit}>
              <input
                className="field"
                placeholder="Full name"
                value={userForm.name}
                onChange={(e) => setUserForm((c) => ({ ...c, name: e.target.value }))}
                required
              />
              <input
                className="field"
                type="email"
                placeholder="Email address"
                value={userForm.email}
                onChange={(e) => setUserForm((c) => ({ ...c, email: e.target.value }))}
                required
              />
              <input
                className="field"
                type="password"
                placeholder={editingUserId ? 'New password (optional)' : 'Password'}
                value={userForm.password}
                onChange={(e) => setUserForm((c) => ({ ...c, password: e.target.value }))}
                required={!editingUserId}
                minLength={8}
              />
              <label className="block text-sm font-bold text-[#123458]">Role</label>
              <select
                className="field"
                value={userForm.is_admin ? 'admin' : 'user'}
                onChange={(e) => setUserForm((c) => ({ ...c, is_admin: e.target.value === 'admin' }))}
              >
                <option value="user">Customer</option>
                <option value="admin">Administrator</option>
              </select>
              <div className="flex gap-3">
                {editingUserId && (
                  <button type="button" className="ghost-button flex-1" onClick={resetUserForm}>
                    Cancel
                  </button>
                )}
                <button type="submit" className="solid-button flex-1">
                  {editingUserId ? 'Save Changes' : 'Create User'}
                </button>
              </div>
            </form>
          </div>

          {/* User list */}
          <div>
            <div className="table-card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[#d7e1ea] px-5 py-4">
                <div>
                  <h2 className="text-xl font-black text-[#123458]">User Records</h2>
                  <p className="mt-1 text-sm text-[#5b7088]">{users.length} registered users</p>
                </div>
                <button type="button" className="solid-button-secondary" onClick={loadAdminData}>
                  <FiRefreshCw />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </div>
              <div className="table-wrapper">
                <table className="responsive-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((account) => (
                      <tr key={account.id}>
                        <td data-label="User">
                          <div className="font-black text-[#123458]">{account.name}</div>
                        </td>
                        <td data-label="Email" style={{ wordBreak: 'break-word' }}>{account.email}</td>
                        <td data-label="Role">
                          <span
                            className={
                              account.is_admin
                                ? 'status-chip status-chip--warm'
                                : 'status-chip status-chip--cool'
                            }
                          >
                            {account.is_admin ? 'Admin' : 'Customer'}
                          </span>
                        </td>
                        <td data-label="Actions">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              className="ghost-button"
                              style={{ minHeight: 0, padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                              onClick={() => {
                                setEditingUserId(account.id);
                                setUserForm({
                                  name: account.name,
                                  email: account.email,
                                  password: '',
                                  is_admin: Boolean(account.is_admin),
                                });
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                            >
                              <FiEdit2 />
                              Edit
                            </button>
                            <button
                              type="button"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                borderRadius: '14px',
                                background: '#d1495b',
                                color: 'white',
                                padding: '0.4rem 0.75rem',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                border: 'none',
                                cursor: 'pointer',
                              }}
                              onClick={() => handleUserDelete(account.id)}
                            >
                              <FiTrash2 />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
