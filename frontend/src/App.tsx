import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Menu } from './pages/Menu';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-coffee-900 pt-20 pb-10 px-6 border-t-8 border-coffee-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-coffee-500 p-2 rounded-lg"><Coffee className="w-8 h-8 text-white" /></div>
              <h1 className="text-2xl font-serif font-bold text-white tracking-widest">Artisan</h1>
            </div>
            <p className="text-coffee-300 font-medium">Brewing excellence since 1994. Every cup tells a story of passion and sustainability.</p>
            <div className="flex gap-4">
              <Instagram className="w-6 h-6 text-coffee-400 hover:text-gold-500 transition-colors cursor-pointer" />
              <Facebook className="w-6 h-6 text-coffee-400 hover:text-gold-500 transition-colors cursor-pointer" />
              <Twitter className="w-6 h-6 text-coffee-400 hover:text-gold-500 transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-3 text-coffee-400 font-bold text-sm">
              <li className="hover:text-gold-500 cursor-pointer">Our Beans</li>
              <li className="hover:text-gold-500 cursor-pointer">Brew Guide</li>
              <li className="hover:text-gold-500 cursor-pointer">Locations</li>
              <li className="hover:text-gold-500 cursor-pointer">Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-3 text-coffee-400 font-bold text-sm">
              <li className="hover:text-gold-500 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-gold-500 cursor-pointer">Terms of Service</li>
              <li className="hover:text-gold-500 cursor-pointer">Refunds</li>
              <li className="hover:text-gold-500 cursor-pointer">FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-6">Newsletter</h4>
            <div className="bg-coffee-800 p-2 rounded-2xl flex">
              <input type="text" placeholder="Email.." className="bg-transparent border-none outline-none text-white px-3 w-full" />
              <button className="bg-gold-500 text-coffee-900 px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>
        <div className="text-center pt-10 border-t border-coffee-800">
          <p className="text-coffee-500 text-xs font-bold uppercase tracking-[0.3em]">&copy; 2026 Artisan Beverage Company. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/" element={<><Navbar /><Landing /><Footer /></>} />

              <Route element={<ProtectedRoute />}>
                <Route path="/menu" element={<><Navbar /><Menu /><Footer /></>} />
                <Route path="/product/:id" element={<><Navbar /><ProductDetail /><Footer /></>} />
                <Route path="/cart" element={<><Navbar /><Cart /><Footer /></>} />
                <Route path="/profile" element={<><Navbar /><Profile /><Footer /></>} />
              </Route>
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;