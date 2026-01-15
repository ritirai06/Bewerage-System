import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Search, Filter, Coffee, Leaf, Droplets, Star, Eye, Sparkles, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface Beverage {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    image: string;
    popularityScore: number;
}

export function Menu() {
    const [beverages, setBeverages] = useState<Beverage[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const { addToCart, cart } = useCart();
    const [addedId, setAddedId] = useState<string | null>(null);

    useEffect(() => {
        const fetchBeverages = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                setBeverages(res.data);
            } catch (err) {
                console.error('Failed to fetch beverages', err);
            } finally {
                setLoading(false);
            }
        };
        fetchBeverages();
    }, []);

    const categories = ['All', 'Coffee', 'Tea', 'Juice'];

    // AI Time-based Recommendation Logic
    const timeSuggestion = useMemo(() => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 11) return { category: 'Coffee', label: 'Morning Kickstart', text: 'Nothing beats a fresh artisan brew to start your day.' };
        if (hour >= 11 && hour < 15) return { category: 'Juice', label: 'Midday Refresh', text: 'Hydrate and revitalize with our cold-pressed juices.' };
        if (hour >= 15 && hour < 19) return { category: 'Tea', label: 'Afternoon Zen', text: 'Unwind with our curated selection of premium floral teas.' };
        return { category: 'Coffee', label: 'Evening Indulgence', text: 'Relax with a smooth decaf or a rich velvet cocoa.' };
    }, []);

    const suggestedProduct = beverages.find(b => b.category === timeSuggestion.category && b.popularityScore > 4.8) || beverages.find(b => b.category === timeSuggestion.category);

    const filteredBeverages = beverages.filter(bev => {
        const matchesCategory = selectedCategory === 'All' || bev.category === selectedCategory;
        const matchesSearch = bev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bev.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleAddToCart = (bev: Beverage) => {
        addToCart(bev);
        setAddedId(bev.id);
        setTimeout(() => setAddedId(null), 2000);
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'Coffee': return <Coffee className="w-4 h-4" />;
            case 'Tea': return <Leaf className="w-4 h-4" />;
            case 'Juice': return <Droplets className="w-4 h-4" />;
            default: return null;
        }
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen pb-20 relative overflow-hidden">
            {/* Soft Warm Ambient Glows */}
            <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-gold-500/10 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-coffee-800/5 blur-[120px] rounded-full pointer-events-none"></div>

            {/* AI Recommendation Banner */}
            <AnimatePresence>
                {!loading && suggestedProduct && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-7xl mx-auto px-4 md:px-8 pt-10"
                    >
                        <div className="bg-coffee-900 rounded-[3rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="relative z-10 hidden lg:block">
                                <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden border-4 border-white/10 rotate-3 group overflow-hidden">
                                    <img src={suggestedProduct.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                </div>
                            </div>
                            <div className="flex-1 space-y-4 text-center md:text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500 text-coffee-900 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    <Sparkles className="w-3.5 h-3.5 fill-current" /> AI Smart Recommendation
                                </div>
                                <h2 className="text-4xl font-serif font-black text-white">{timeSuggestion.label}: <span className="text-gold-500">{suggestedProduct.name}</span></h2>
                                <p className="text-coffee-200 text-lg font-medium max-w-xl">{timeSuggestion.text}</p>
                            </div>
                            <div className="flex gap-4">
                                <Link to={`/product/${suggestedProduct.id}`} className="px-8 py-5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all">Details</Link>
                                <button
                                    onClick={() => handleAddToCart(suggestedProduct)}
                                    className="px-8 py-5 bg-gold-500 hover:bg-gold-400 text-coffee-900 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl"
                                >
                                    Add Now
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Menu Hero Section */}
            <div className="relative pt-24 pb-20 px-4 md:px-8 text-center max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block px-4 py-1.5 bg-gold-500/10 text-gold-700 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 border border-gold-500/20"
                >
                    Premium Beverage Collection
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl md:text-8xl font-serif font-black text-coffee-900 mb-8 tracking-tight"
                >
                    Crafted with <span className="text-gold-600 italic font-medium">Passion</span>
                </motion.h1>
            </div>

            {/* Search & Filter Header */}
            <div className="sticky top-24 z-40 px-4 md:px-8 mb-20">
                <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur-2xl border border-white rounded-[2.5rem] p-4 shadow-2xl shadow-coffee-200/20">
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                        <div className="relative w-full md:flex-1">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-coffee-400 w-6 h-6" />
                            <input
                                type="text"
                                placeholder="What are you craving today?"
                                className="w-full pl-16 pr-8 py-5 bg-coffee-50/50 border border-transparent focus:bg-white focus:ring-4 ring-gold-500/10 rounded-2xl outline-none transition-all text-lg font-medium placeholder:text-coffee-300"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-2 p-1 overflow-x-auto no-scrollbar w-full md:w-auto">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-[10px] transition-all whitespace-nowrap uppercase tracking-[0.15em]
                    ${selectedCategory === category
                                            ? 'bg-coffee-900 text-gold-500 shadow-xl scale-105'
                                            : 'bg-transparent text-coffee-400 hover:text-coffee-900 hover:bg-coffee-50'}`}
                                >
                                    {getCategoryIcon(category)}
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="flex justify-between items-center mb-12 px-4">
                    <h2 className="text-xs font-black text-coffee-300 uppercase tracking-[0.4em]">Selection / {filteredBeverages.length} Items</h2>
                    <div className="h-[2px] bg-coffee-100 flex-grow mx-10 hidden md:block opacity-50"></div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="bg-white rounded-[3.5rem] p-6 h-[500px] animate-pulse shadow-sm">
                                <div className="bg-coffee-50 h-[320px] rounded-[3rem] mb-6"></div>
                                <div className="bg-coffee-50 h-6 w-3/4 rounded-lg mb-2"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                        <AnimatePresence mode="popLayout">
                            {filteredBeverages.map((bev) => (
                                <motion.div
                                    key={bev.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -15 }}
                                    className="group relative bg-white rounded-[4rem] p-5 pb-10 shadow-xl shadow-coffee-100/30 hover:shadow-[0_40px_80px_-20px_rgba(44,24,16,0.15)] transition-all duration-700 border border-white"
                                >
                                    {/* Elevated Image Container */}
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-[3.5rem] mb-8 group-hover:shadow-2xl transition-all duration-700">
                                        <img
                                            src={bev.image}
                                            alt={bev.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                                        />

                                        {/* Status Badge */}
                                        <div className="absolute top-6 left-6">
                                            {bev.popularityScore > 4.7 ? (
                                                <div className="px-5 py-2.5 bg-gold-500 text-coffee-900 rounded-full text-[10px] font-black uppercase shadow-xl flex items-center gap-2">
                                                    <Star className="w-3.5 h-3.5 fill-current" /> Top Rated
                                                </div>
                                            ) : (
                                                <div className="px-5 py-2.5 bg-white/95 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-coffee-900 shadow-md border border-coffee-50">
                                                    {bev.category}
                                                </div>
                                            )}
                                        </div>

                                        {/* Eye Hover Button (Previous Functionality Style) */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                                            <Link
                                                to={`/product/${bev.id}`}
                                                className="w-16 h-16 bg-white text-coffee-900 rounded-full flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500 hover:bg-gold-500 hover:scale-110"
                                            >
                                                <Eye className="w-7 h-7" />
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="px-6 text-center">
                                        <h3 className="text-3xl font-serif font-black text-coffee-900 mb-3 group-hover:text-gold-600 transition-all duration-300 tracking-tight leading-none truncate">{bev.name}</h3>
                                        <p className="text-2xl font-black text-coffee-900 font-mono mb-8">₹{bev.price.toFixed(2)}</p>

                                        <button
                                            onClick={() => handleAddToCart(bev)}
                                            className={`w-full py-6 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-500 shadow-sm active:scale-95 flex items-center justify-center gap-3
                                            ${addedId === bev.id
                                                    ? 'bg-green-500 text-white shadow-green-200 shadow-lg'
                                                    : 'bg-coffee-50 group-hover:bg-coffee-900 text-coffee-900 group-hover:text-gold-500 group-hover:shadow-2xl'}`}
                                        >
                                            {addedId === bev.id ? (
                                                <> <Check className="w-4 h-4" /> Added </>
                                            ) : (
                                                <> <Plus className="w-4 h-4" /> Add to Order </>
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>
        </div>
    );
}
