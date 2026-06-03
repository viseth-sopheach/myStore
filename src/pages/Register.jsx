import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { useStore } from '../context/StoreContext';
import Alert from '../components/Alert';

export default function Register() {
  const navigate = useNavigate();
  const { authReady, login, user } = useStore();

  useEffect(() => {
    if (authReady && user) {
      navigate('/store', { replace: true });
    }
  }, [authReady, navigate, user]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('/auth/register', { method: 'POST', body: form });
      login(data);
      navigate('/store');
    } catch (err) {
      const validationError = err.payload?.errors
        ? Object.values(err.payload.errors)[0]?.[0]
        : '';
      setError(validationError || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-shell">
      <div className="auth-layout">
        {/* Left panel */}
        <div className="hero-card flex flex-col justify-center">
          <span className="eyebrow">Create account</span>
          <h1 className="section-title mt-4">
            Join the store, track your orders, and keep your reading list moving.
          </h1>
          <p className="section-subtitle max-w-xl">
            New accounts are created as readers. Admin access is managed separately.
          </p>
        </div>

        {/* Form */}
        <div className="auth-card p-6 sm:p-8">
          <h2 className="text-3xl font-black text-[#123458]">Create Your Account</h2>
          <p className="mt-2 text-[#5b7088]">Start browsing and ordering in a few seconds.</p>

          {error && (
            <Alert type="error" className="mt-6">
              {error}
            </Alert>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-bold text-[#123458]">Full Name</label>
              <input
                className="field"
                value={form.name}
                onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))}
                required
                autoComplete="name"
              />
            </div>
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
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-[#123458]">Password</label>
                <input
                  className="field"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((c) => ({ ...c, password: e.target.value }))}
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-[#123458]">Confirm Password</label>
                <input
                  className="field"
                  type="password"
                  value={form.password_confirmation}
                  onChange={(e) => setForm((c) => ({ ...c, password_confirmation: e.target.value }))}
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="solid-button w-full"
            >
              {loading ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5b7088]">
            Already have an account?{' '}
            <Link to="/login" className="font-black text-[#1b9aaa]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
