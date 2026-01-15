import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export function Cart() {
    const navigate = useNavigate();
    const { cart, removeFromCart, addToCart, decreaseQuantity, totalPrice, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    const handleQuantityChange = (item: { id: string }, delta: number) => {
        if (delta > 0) {
            addToCart(item as any);
        } else {
            decreaseQuantity(item.id);
        }
    };

    const handleCheckout = async () => {
        if (cart.length === 0) return;

        setIsCheckingOut(true);
        try {
            const orderData = {
                items: cart.map(item => ({
                    product: item.id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalPrice: totalPrice * 1.05 // Including estimated tax
            };

            await axios.post('http://localhost:5000/api/orders', orderData);

            setOrderSuccess(true);
            clearCart();
            toast.success('Order placed successfully!');
        } catch (err) {
            console.error('Checkout failed', err);
            toast.error('Failed to place order. Please try again.');
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="bg-coffee-50 min-h-screen flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[4rem] p-16 text-center shadow-2xl border border-coffee-100 max-w-2xl w-full"
                >
                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                    <h2 className="text-4xl font-serif font-black text-coffee-900 mb-4">Order Received!</h2>
                    <p className="text-coffee-500 font-medium mb-10 text-lg">Your artisan beverages are being prepared with care. We'll notify you when they're ready for pickup.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/menu')}
                            className="px-10 py-5 bg-coffee-900 text-white rounded-[2rem] font-black text-lg shadow-2xl hover:bg-black transition-all flex items-center justify-center gap-3"
                        >
                            <ArrowLeft className="w-5 h-5" /> Back to Menu
                        </button>
                        <button
                            onClick={() => navigate('/profile')}
                            className="px-10 py-5 border-2 border-coffee-900 text-coffee-900 rounded-[2rem] font-black text-lg hover:bg-coffee-50 transition-all"
                        >
                            View Order
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="bg-coffee-50 min-h-screen py-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <h1 className="text-5xl font-serif font-black text-coffee-900 leading-tight">Your <span className="text-gold-600 italic">Beverage</span> Bag</h1>
                    {cart.length > 0 && (
                        <button
                            onClick={clearCart}
                            className="text-xs font-black uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors mb-2"
                        >
                            Clear All Items
                        </button>
                    )}
                </div>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-[4rem] p-20 text-center shadow-2xl border border-coffee-100 max-w-2xl mx-auto">
                        <div className="w-32 h-32 bg-coffee-50 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                            <ShoppingBag className="w-16 h-16 text-coffee-200" />
                        </div>
                        <h2 className="text-3xl font-serif font-black text-coffee-900 mb-4">Your bag is empty</h2>
                        <p className="text-coffee-500 font-medium mb-12 text-lg">It seems you haven't discovered your perfect blend yet.</p>
                        <button
                            onClick={() => navigate('/menu')}
                            className="px-12 py-5 bg-coffee-900 text-white rounded-[2rem] font-black text-lg shadow-2xl hover:bg-black transition-all hover:scale-105"
                        >
                            Discover Menu
                        </button>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-8">
                            <AnimatePresence>
                                {cart.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-coffee-100 flex flex-col md:flex-row items-center gap-10 group relative"
                                    >
                                        <div className="relative w-40 h-40 overflow-hidden rounded-[2.5rem] flex-shrink-0 shadow-lg">
                                            <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                                                <span className="px-3 py-1 bg-coffee-50 text-coffee-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-coffee-100">Premium Choice</span>
                                            </div>
                                            <h3 className="text-3xl font-serif font-black text-coffee-900 mb-2 truncate max-w-xs">{item.name}</h3>
                                            <p className="text-2xl font-black text-gold-600 font-mono">₹{item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="flex flex-col items-end gap-6 w-full md:w-auto">
                                            <div className="flex items-center gap-6 bg-coffee-50 px-6 py-4 rounded-[2rem] border border-coffee-100 shadow-inner">
                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    className="w-10 h-10 bg-white shadow-md hover:bg-red-500 hover:text-white rounded-full transition-all flex items-center justify-center text-coffee-400"
                                                >
                                                    <Minus className="w-5 h-5" />
                                                </button>
                                                <span className="font-black text-2xl text-coffee-900 w-8 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => addToCart(item)}
                                                    className="w-10 h-10 bg-white shadow-md hover:bg-coffee-900 hover:text-white rounded-full transition-all flex items-center justify-center text-coffee-400"
                                                >
                                                    <Plus className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <p className="text-3xl font-serif font-black text-coffee-900 md:hidden block">Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</p>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="absolute -top-3 -right-3 w-10 h-10 bg-white text-red-500 rounded-full shadow-xl border border-coffee-100 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all scale-0 group-hover:scale-100"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white p-10 rounded-[4rem] shadow-2xl border border-coffee-100 sticky top-32">
                                <h3 className="text-3xl font-serif font-black text-coffee-900 mb-10 pb-6 border-b-2 border-coffee-50">Order Summary</h3>

                                <div className="space-y-6 mb-10">
                                    <div className="flex justify-between font-bold text-coffee-400 text-lg">
                                        <span>Subtotal</span>
                                        <span className="text-coffee-900 font-black">₹{totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-coffee-400 text-lg">
                                        <span>Tax (Estimated)</span>
                                        <span className="text-coffee-900 font-black">₹{(totalPrice * 0.05).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-coffee-400 text-lg">
                                        <span>Delivery</span>
                                        <span className="text-green-500 font-black uppercase tracking-widest text-sm">Free</span>
                                    </div>
                                    <div className="flex justify-between text-4xl font-serif font-black text-coffee-900 pt-8 border-t-2 border-coffee-50">
                                        <span>Total</span>
                                        <span className="text-gold-600">₹{(totalPrice * 1.05).toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                    className={`w-full py-7 bg-coffee-900 text-white rounded-[2.5rem] font-black text-xl shadow-2xl transition-all hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-4 mb-6 ${isCheckingOut ? 'opacity-70 cursor-not-allowed' : 'hover:bg-black'}`}
                                >
                                    {isCheckingOut ? (
                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                    ) : (
                                        <><CreditCard className="w-7 h-7" /> Checkout Now</>
                                    )}
                                </button>

                                <div className="p-6 bg-coffee-50 rounded-[2rem] border border-coffee-100 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                        <ArrowRight className="w-6 h-6 text-gold-600" />
                                    </div>
                                    <p className="text-xs font-bold text-coffee-500 leading-tight">By proceeding, you agree to our artisan terms and quality standards.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
