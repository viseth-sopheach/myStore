import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { isAdmin } from '../lib/auth';
import { useStore } from '../context/StoreContext';
import Alert from '../components/Alert';

export default function Login() {
  const navigate = useNavigate();
  const { authReady, login, user } = useStore();

  useEffect(() => {
    if (authReady && user) {
      navigate(isAdmin(user) ? '/admin' : '/store', { replace: true });
    }
  }, [authReady, navigate, user]);

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: form });
      login(data);
      navigate(isAdmin(data.user) ? '/admin' : '/store');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-shell">
      <div className="auth-layout">
        {/* Left panel */}
        <div className="hero-card flex flex-col justify-center">
          <span className="eyebrow">Member access</span>
          <h1 className="section-title mt-4">
            Sign in to keep your cart, place orders, and manage books.
          </h1>
          <p className="section-subtitle max-w-xl">
            Sample accounts after seeding:{' '}
            <strong>admin@bookstore.test</strong> / <strong>AdminPass123</strong> (admin) or{' '}
            <strong>reader@gmail.com</strong> / <strong>ReaderPass123</strong> (user).
          </p>
        </div>

        {/* Form */}
        <div className="auth-card p-6 sm:p-8">
          <h2 className="text-3xl font-black text-[#123458]">Welcome Back</h2>
          <p className="mt-2 text-[#5b7088]">Sign in to your BookStore account.</p>

          {error && (
            <Alert type="error" className="mt-6">
              {error}
            </Alert>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-bold text-[#123458]">Email Address</label>
              <input
                className="field"
                type="email"
                value={form.email}
                onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#123458]">Password</label>
              <input
                className="field"
                type="password"
                value={form.password}
                onChange={(e) => setForm((c) => ({ ...c, password: e.target.value }))}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="solid-button w-full"
            >
              {loading ? 'Signing In…' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5b7088]">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-black text-[#1b9aaa]">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
