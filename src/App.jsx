import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './pages/Navbar';
import Product from './pages/Product';
import Admin from './pages/Admin';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import User from './pages/User';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/store" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/store"
            element={
              <ProtectedRoute userOnly>
                <Product />
              </ProtectedRoute>
            }
          />
          <Route path="/product" element={<Navigate to="/store" replace />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute userOnly>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user"
            element={
              <ProtectedRoute userOnly>
                <User />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/store" replace />} />
        </Routes>
      </main>
    </div>
  );
}
