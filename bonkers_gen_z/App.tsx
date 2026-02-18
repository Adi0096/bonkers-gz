import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { AuthPage } from './pages/Auth.tsx';
import { ShopPage } from './pages/Shop.tsx';
import { CartPage } from './pages/Cart.tsx';
import { AdminPage } from './pages/Admin.tsx';
import { Role } from './types';
import { ShoppingCart, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, cart, logout } = useStore();
  const location = useLocation();

  if (!user || location.pathname === '/login') return null;

  return (
    <nav className="sticky top-0 z-40 bg-dark/90 backdrop-blur border-b-2 border-white/10 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-black text-white tracking-tighter uppercase select-none">
          BONKERS<span className="text-acid">.GZ</span>
        </div>
        
        <div className="flex items-center gap-6">
          {user.role === Role.ADMIN ? (
             <div className="text-hotpink font-bold flex items-center gap-2">
               <LayoutDashboard size={20}/> ADMIN
             </div>
          ) : (
            <a href="#/shop" className="text-white hover:text-acid font-bold uppercase text-sm">Shop</a>
          )}
          
          {user.role === Role.USER && (
            <a href="#/cart" className="relative group">
              <ShoppingCart className="text-white group-hover:text-acid transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-hotpink text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-none border border-black shadow-[2px_2px_0px_0px_#000]">
                  {cart.length}
                </span>
              )}
            </a>
          )}

          <div className="flex items-center gap-4 border-l border-white/20 pl-6">
            <span className="text-xs text-gray-500 hidden md:block uppercase tracking-widest">{user.name}</span>
            <button onClick={logout} className="text-gray-400 hover:text-red-500" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Route Guards
const ProtectedRoute: React.FC<{ role?: Role }> = ({ role }) => {
  const { user } = useStore();
  
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    // Redirect based on actual role if trying to access unauthorized area
    return <Navigate to={user.role === Role.ADMIN ? '/admin' : '/shop'} replace />;
  }
  
  return <Outlet />;
};

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-hotpink selection:text-white pb-20">
      <Navbar />
      <Outlet />
    </div>
  );
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      
      <Route element={<Layout />}>
        {/* User Routes */}
        <Route element={<ProtectedRoute role={Role.USER} />}>
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute role={Role.ADMIN} />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Route>
    </Routes>
  );
}

const App: React.FC = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </StoreProvider>
  );
};

export default App;