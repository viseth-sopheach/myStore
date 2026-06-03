import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { apiRequest } from '../lib/api';
import { isAdmin, isUser } from '../lib/auth';

const StoreContext = createContext(null);
const AUTH_KEY = 'bookstore-auth';

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_KEY));
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [cartReady, setCartReady] = useState(false);
  const skipCartSync = useRef(false);

  const syncCartToServer = useCallback(
    async (items) => {
      if (!token || !user || !isUser(user)) {
        return;
      }

      await apiRequest('/cart', {
        method: 'PUT',
        token,
        body: {
          items: items.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
          })),
        },
      });
    },
    [token, user],
  );

  useEffect(() => {
    if (!token) {
      setUser(null);
      setCart([]);
      setAuthReady(true);
      setCartReady(true);
      localStorage.removeItem(AUTH_KEY);
      return;
    }

    localStorage.setItem(AUTH_KEY, token);
    setAuthReady(false);
    setCartReady(false);

    apiRequest('/auth/me', { token })
      .then(async (data) => {
        setUser(data);
        setAuthReady(true);

        if (isUser(data)) {
          const serverCart = await apiRequest('/cart', { token });
          skipCartSync.current = true;
          setCart(serverCart);
        } else {
          setCart([]);
        }
      })
      .catch(() => {
        setToken(null);
        setUser(null);
        setCart([]);
        localStorage.removeItem(AUTH_KEY);
        setAuthReady(true);
      })
      .finally(() => {
        setCartReady(true);
      });
  }, [token]);

  useEffect(() => {
    if (!cartReady || skipCartSync.current) {
      skipCartSync.current = false;
      return;
    }

    if (!token || !user || !isUser(user)) {
      return;
    }

    const timeout = window.setTimeout(() => {
      syncCartToServer(cart).catch(() => {
        // Keep local cart if sync fails; user can retry on next change.
      });
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [cart, cartReady, syncCartToServer, token, user]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, product.inventory) }
            : item,
        );
      }

      return [
        ...current,
        {
          id: product.id,
          title: product.title,
          author: product.author,
          price: Number(product.price),
          cover_url: product.cover_url,
          inventory: product.inventory,
          quantity: 1,
        },
      ];
    });
  };

  const updateCartItem = (productId, quantity) => {
    setCart((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId) => {
    setCart((current) => current.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    if (token && user && isUser(user)) {
      apiRequest('/cart', { method: 'DELETE', token }).catch(() => {});
    }
  };

  const login = ({ token: nextToken, user: nextUser }) => {
    setToken(nextToken);
    setUser(nextUser);
    setAuthReady(true);
  };

  const logout = async () => {
    if (token) {
      try {
        await apiRequest('/auth/logout', { method: 'POST', token });
      } catch {
        // Ignore logout API failures and clear local session anyway.
      }
    }

    setToken(null);
    setUser(null);
    setCart([]);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <StoreContext.Provider
      value={{
        addToCart,
        authReady,
        cart,
        cartCount,
        cartReady,
        clearCart,
        login,
        logout,
        removeFromCart,
        setCart,
        token,
        updateCartItem,
        user,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside StoreProvider');
  }

  return context;
}
