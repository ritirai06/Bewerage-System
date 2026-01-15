import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Coffee, Droplets, Leaf, Star, Plus, ShieldCheck, Zap, Heart, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

interface Beverage {
    id: string;
    name: string;
    category: string;
    description: string;
    ingredients: string[];
    preparationSteps: string[];
    price: number;
    image: string;
    popularityScore: number;
    pairsWith?: string[];
}

export function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Beverage | null>(null);
    const [pairings, setPairings] = useState<Beverage[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdded, setIsAdded] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(res.data);

                if (res.data.pairsWith && res.data.pairsWith.length > 0) {
                    const productsRes = await axios.get('http://localhost:5000/api/products');
                    const matchedPairings = productsRes.data.filter((p: Beverage) => res.data.pairsWith.includes(p.id));
                    setPairings(matchedPairings);
                }
            } catch (err) {
                console.error('Error fetching product', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            setIsAdded(true);
            setTimeout(() => setIsAdded(false), 2000);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
            <div className="relative">
                <div className="w-20 h-20 border-4 border-coffee-100 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-20 h-20 border-t-4 border-gold-500 rounded-full animate-spin"></div>
            </div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center space-y-6">
            <h2 className="text-4xl font-serif font-black text-coffee-900">Product Not Found</h2>
            <button onClick={() => navigate('/menu')} className="px-8 py-3 bg-coffee-900 text-white rounded-2xl font-bold">Back to Menu</button>
        </div>
    );

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'Coffee': return <Coffee className="w-6 h-6" />;
            case 'Tea': return <Leaf className="w-6 h-6" />;
            case 'Juice': return <Droplets className="w-6 h-6" />;
            default: return null;
        }
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen">
            {/* Header / Back Action */}
            <div className="sticky top-20 z-40 px-4 md:px-8 py-4 bg-[#FAF9F6]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => navigate('/menu')}
                        className="group flex items-center gap-3 text-coffee-600 font-bold hover:text-coffee-900 transition-all px-4 py-2 rounded-xl hover:bg-white/50"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs uppercase tracking-widest font-black">Collection</span>
                    </button>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-coffee-300">
                        <span>Menu</span>
                        <ChevronRight className="w-3 h-3" />
                        <span>{product.category}</span>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-gold-600">{product.name}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-32">
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Visual Section */}
                    <div className="space-y-10 lg:sticky lg:top-40">
                        <motion.div
                            layoutId={`product-image-${product.id}`}
                            className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(42,24,16,0.25)] group"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110"
                            />

                            {/* Floating Badges */}
                            <div className="absolute top-8 left-8 p-6 bg-white/95 backdrop-blur-lg rounded-[2.5rem] shadow-2xl flex items-center gap-4 border border-white/50">
                                <div className="w-14 h-14 bg-coffee-900 text-gold-500 rounded-2xl flex items-center justify-center shadow-inner">
                                    {getCategoryIcon(product.category)}
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-coffee-400 tracking-[0.2em] leading-none mb-1">{product.category}</p>
                                    <p className="text-base font-bold text-coffee-900">Hand-Picked Selection</p>
                                </div>
                            </div>

                            <div className="absolute bottom-8 right-8">
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-coffee-900 hover:scale-110'}`}
                                >
                                    <Heart className={`w-8 h-8 ${isFavorite ? 'fill-current' : ''}`} />
                                </button>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { icon: ShieldCheck, label: "Purity", val: "100%", color: "text-green-600", bg: "bg-green-50" },
                                { icon: Clock, label: "Time", val: "6-8m", color: "text-blue-600", bg: "bg-blue-50" },
                                { icon: Star, label: "Score", val: product.popularityScore || "4.9", color: "text-gold-600", bg: "bg-gold-50" }
                            ].map((stat, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={i}
                                    className={`${stat.bg} p-6 rounded-[2.5rem] text-center shadow-sm border border-white/50 group hover:shadow-md transition-all`}
                                >
                                    <stat.icon className={`w-6 h-6 mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform`} />
                                    <p className="text-[10px] font-black text-coffee-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                    <p className="text-xl font-black text-coffee-900 font-mono tracking-tighter">{stat.val}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:pt-10">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold-500/10 text-gold-700 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-gold-500/20">
                                <Zap className="w-3.5 h-3.5 fill-current" /> Premium Artisan Craft
                            </div>

                            <h1 className="text-6xl md:text-7xl font-serif font-black text-coffee-900 mb-8 leading-[0.9] tracking-tight">{product.name}</h1>
                            <p className="text-2xl text-coffee-700/80 font-medium leading-relaxed mb-12 max-w-xl">{product.description}</p>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-8 mb-12">
                            <div className="p-10 bg-coffee-900 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(62,39,35,0.4)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-bl-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-coffee-300 mb-2 relative z-10">Investment</p>
                                <div className="flex items-baseline gap-1 relative z-10">
                                    <span className="text-gold-500 text-2xl font-black">₹</span>
                                    <span className="text-5xl font-serif font-black text-white">{product.price.toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="p-10 bg-white border border-coffee-100 rounded-[3rem] flex flex-col justify-center shadow-xl shadow-coffee-200/5">
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-coffee-400 mb-2">Availability</p>
                                <p className="text-2xl font-bold text-coffee-900 flex items-center gap-2">
                                    In Stock <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
                                </p>
                            </div>
                        </div>

                        {/* Ingredients */}
                        <div className="mb-14">
                            <h3 className="text-xs font-black text-coffee-300 uppercase tracking-[0.5em] mb-8 flex items-center gap-4">
                                Essence
                                <div className="h-px bg-coffee-100 flex-grow"></div>
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                {product.ingredients.length > 0 ? product.ingredients.map((ing, i) => (
                                    <motion.span
                                        whileHover={{ scale: 1.05, backgroundColor: '#3E2723', color: '#FFFFFF' }}
                                        key={i}
                                        className="px-8 py-4 bg-white border border-coffee-100 rounded-2xl text-sm font-bold text-coffee-900 shadow-sm transition-all cursor-default"
                                    >
                                        {ing}
                                    </motion.span>
                                )) : (
                                    <p className="text-coffee-300 italic font-medium">Ingredients are kept secret for this special blend.</p>
                                )}
                            </div>
                        </div>

                        {/* Order UI */}
                        <div className="flex flex-col sm:flex-row gap-6 lg:fixed lg:bottom-12 lg:right-12 lg:left-auto lg:z-50 items-center">
                            <button
                                onClick={handleAddToCart}
                                disabled={isAdded}
                                className={`min-w-[320px] px-12 py-8 rounded-[2.5rem] font-black text-xl shadow-[0_40px_80px_-20px_rgba(42,24,16,0.3)] transition-all duration-500 flex items-center justify-center gap-5 group
                                ${isAdded ? 'bg-green-600 text-white' : 'bg-coffee-900 text-white hover:bg-black hover:-translate-y-2 active:scale-95'}`}
                            >
                                {isAdded ? (
                                    <> <CheckCircle2 className="w-8 h-8" /> Success! </>
                                ) : (
                                    <>
                                        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform" />
                                        Add to My Order
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Crafting Process */}
                <div className="mt-40">
                    <div className="text-center mb-24 max-w-2xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-6xl font-serif font-black text-coffee-900 mb-6"
                        >
                            The Crafting <span className="text-gold-600 italic font-medium">Process</span>
                        </motion.h2>
                        <p className="text-coffee-500 font-medium text-lg leading-relaxed uppercase tracking-widest text-xs">A sympony of detail in every step</p>
                    </div>

                    {product.preparationSteps.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {product.preparationSteps.map((step, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.15 }}
                                    key={i}
                                    className="group bg-white p-10 rounded-[3.5rem] border border-coffee-50 shadow-2xl shadow-coffee-100/10 hover:shadow-gold-500/10 transition-all duration-500 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-[5rem] translate-x-12 -translate-y-12"></div>
                                    <div className="w-16 h-16 bg-coffee-900 text-gold-500 rounded-3xl flex items-center justify-center font-black text-2xl mb-10 shadow-xl group-hover:bg-gold-500 group-hover:text-coffee-900 transition-colors">
                                        {String(i + 1).padStart(2, '0')}
                                    </div>
                                    <p className="text-coffee-700 font-bold leading-relaxed text-xl tracking-tight">{step}</p>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-20 rounded-[4rem] text-center border-2 border-dashed border-coffee-100">
                            <p className="text-coffee-300 text-xl font-medium">The preparation of this masterpiece is a trade secret.</p>
                        </div>
                    )}
                </div>

                {/* Pairing Section */}
                {pairings.length > 0 && (
                    <div className="mt-48">
                        <div className="flex items-center justify-between mb-16 px-4">
                            <h2 className="text-4xl font-serif font-black text-coffee-900 tracking-tight">Pairs Well With</h2>
                            <Link to="/menu" className="text-xs font-black uppercase tracking-widest text-gold-600 hover:text-gold-700 underline underline-offset-8">Discover More</Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                            {pairings.map(pair => (
                                <Link
                                    key={pair.id}
                                    to={`/product/${pair.id}`}
                                    className="group bg-white p-6 rounded-[3.5rem] shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(42,24,16,0.15)] transition-all duration-700 border border-coffee-50"
                                >
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] mb-8">
                                        <img src={pair.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                                        <div className="absolute inset-0 bg-coffee-900/10 group-hover:bg-transparent transition-colors"></div>
                                    </div>
                                    <div className="px-4 text-center">
                                        <h4 className="font-serif font-black text-coffee-900 text-2xl mb-2 group-hover:text-gold-600 transition-colors tracking-tight">{pair.name}</h4>
                                        <p className="text-coffee-400 font-black text-lg font-mono">₹{pair.price.toFixed(2)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

