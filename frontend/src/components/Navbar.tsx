import { Link, useNavigate } from 'react-router-dom';
import { Coffee, ShoppingCart, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const { totalItems } = useCart();
    const navigate = useNavigate();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-coffee-900 shadow-xl sticky top-0 z-50 text-coffee-50 border-b-4 border-coffee-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="bg-coffee-500 p-2 rounded-lg shadow-lg border-2 border-coffee-600 group-hover:bg-coffee-400 transition-colors">
                            <Coffee className="w-8 h-8 text-coffee-50" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-serif font-bold tracking-tight">Artisan Beverage</h1>
                            <p className="text-coffee-200 text-xs font-sans tracking-widest uppercase">Premium & Fresh</p>
                        </div>
                    </Link>

                    {/* Links & Actions */}
                    <div className="flex items-center gap-6">
                        <Link to="/menu" className="font-bold hover:text-gold-500 transition-colors">Menu</Link>

                        {/* Cart */}
                        <Link to="/cart" className="relative p-2 hover:bg-coffee-800 rounded-full transition-colors">
                            <ShoppingCart className="w-6 h-6" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gold-500 text-coffee-900 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border-2 border-coffee-900">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Auth Buttons */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                    className="flex items-center gap-2 hover:bg-coffee-800 px-3 py-2 rounded-lg transition-colors"
                                >
                                    <User className="w-5 h-5" />
                                    <span className="font-medium text-sm hidden md:block">{user?.name}</span>
                                </button>

                                {showProfileMenu && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-2xl py-1 border border-gray-200 text-coffee-900 z-50">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-xs text-gray-500">Signed in as</p>
                                            <p className="text-sm font-bold truncate">{user?.email}</p>
                                        </div>
                                        <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-coffee-50">Profile</Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex gap-3">
                                <Link to="/login" className="px-4 py-2 rounded-lg font-bold hover:bg-coffee-800 transition-colors text-sm">
                                    Log in
                                </Link>
                                <Link to="/register" className="px-5 py-2 bg-gold-500 text-coffee-900 rounded-lg font-bold hover:bg-[#dacba9] transition-transform hover:scale-105 text-sm shadow-lg">
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
