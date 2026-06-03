import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiLogOut, FiMenu, FiShoppingCart, FiUser, FiX } from 'react-icons/fi';
import { isAdmin, isUser } from '../lib/auth';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount, logout, user } = useStore();
  const homeLink = user ? (isAdmin(user) ? '/admin' : '/store') : '/login';

  const navItems = [
    ...(user && isUser(user) ? [{ label: 'Browse Books', to: '/store' }] : []),
    ...(user
      ? [{ label: isAdmin(user) ? 'Dashboard' : 'My Account', to: isAdmin(user) ? '/admin' : '/user' }]
      : []),
  ];

  const handleLogout = async () => {
    setIsOpen(false);
    await logout();
    navigate('/login');
  };

  const close = () => setIsOpen(false);

  return (
    <div className="nav-wrapper">
      <header className="nav-shell">
        {/* Brand */}
        <Link to={homeLink} className="flex items-center gap-3 min-w-0" onClick={close}>
          <span className="brand-mark">B</span>
          <div className="min-w-0">
            <div className="text-xl font-black tracking-tight text-[#123458] truncate">BookStore</div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1b9aaa] hidden sm:block">
              Read, collect, repeat
            </div>
          </div>
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          className="nav-toggle inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d7e1ea] bg-[#fff1dc] text-[#123458] md:hidden flex-shrink-0"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        {/* Nav items */}
        <nav className={`nav-menu${isOpen ? ' is-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'rounded-full bg-[#d7e1ea] px-4 py-2 text-sm font-bold text-[#123458]'
                  : 'rounded-full px-4 py-2 text-sm font-bold text-[#5b7088] transition hover:bg-[#f2efe6]'
              }
              onClick={close}
            >
              {item.label}
            </NavLink>
          ))}

          {/* Cart badge — only for regular users */}
          {user && isUser(user) && (
            <NavLink
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full bg-[#d7f2f5] px-4 py-2 text-sm font-bold text-[#123458] transition hover:bg-[#c0eaef]"
              onClick={close}
            >
              <FiShoppingCart />
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </NavLink>
          )}

          {/* User info + logout / auth buttons */}
          {user ? (
            <>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#fff1dc] px-4 py-2 text-sm font-bold text-[#123458] min-w-0 max-w-[180px]">
                <FiUser className="flex-shrink-0" />
                <span className="truncate">{user.name}</span>
              </div>
              <button type="button" className="solid-button-secondary" onClick={handleLogout}>
                <FiLogOut />
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="ghost-button" onClick={close}>
                Sign In
              </NavLink>
              <NavLink to="/register" className="solid-button" onClick={close}>
                Create Account
              </NavLink>
            </>
          )}
        </nav>
      </header>
    </div>
  );
}
