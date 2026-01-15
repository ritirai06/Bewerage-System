import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { TrendingUp, Flame, ShoppingCart } from 'lucide-react';

interface Product {
    _id: string;
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
}

interface TrendingItem {
    product: Product;
    orderCount: number;
    rank: number;
    reason: string;
}

export function TrendingBeverages() {
    const [trending, setTrending] = useState<TrendingItem[]>([]);
    const [timeWindow, setTimeWindow] = useState<'24h' | '7d'>('24h');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTrending();
    }, [timeWindow]);

    const fetchTrending = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `http://localhost:5000/api/recommendations/trending?limit=6&timeWindow=${timeWindow}`
            );
            setTrending(response.data.trending);
        } catch (error) {
            console.error('Error fetching trending:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="py-8 text-center">
                <TrendingUp className="w-8 h-8 text-gold-500 animate-pulse mx-auto" />
            </div>
        );
    }

    if (trending.length === 0) return null;

    return (
        <section className="py-16 px-6 bg-coffee-900 text-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-gold-500/20 px-4 py-2 rounded-full mb-4">
                            <Flame className="w-4 h-4 text-gold-500" />
                            <span className="text-xs font-black uppercase tracking-widest text-gold-500">
                                Hot Right Now
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">
                            Trending Beverages
                        </h2>
                        <p className="text-coffee-300 font-medium">
                            What everyone's ordering
                        </p>
                    </div>

                    {/* Time Window Toggle */}
                    <div className="flex gap-2 bg-coffee-800 p-1.5 rounded-full mt-6 md:mt-0">
                        <button
                            onClick={() => setTimeWindow('24h')}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${timeWindow === '24h'
                                    ? 'bg-gold-500 text-coffee-900'
                                    : 'text-coffee-300 hover:text-white'
                                }`}
                        >
                            Last 24h
                        </button>
                        <button
                            onClick={() => setTimeWindow('7d')}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${timeWindow === '7d'
                                    ? 'bg-gold-500 text-coffee-900'
                                    : 'text-coffee-300 hover:text-white'
                                }`}
                        >
                            Last 7 days
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trending.map((item, index) => (
                        <Link
                            key={item.product._id}
                            to={`/product/${item.product.id}`}
                            className="group relative bg-coffee-800 rounded-2xl overflow-hidden hover:bg-coffee-700 transition-all hover:scale-105"
                        >
                            {/* Trending Badge */}
                            <div className="absolute top-4 left-4 z-10">
                                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                                    <TrendingUp className="w-4 h-4" />
                                    <span className="text-xs font-black">#{item.rank}</span>
                                </div>
                            </div>

                            {/* Order Count */}
                            <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm text-coffee-900 px-3 py-1.5 rounded-full">
                                <span className="text-xs font-black">{item.orderCount} orders</span>
                            </div>

                            <div className="flex items-center gap-4 p-4">
                                {/* Image */}
                                <div className="w-24 h-24 rounded-xl overflow-hidden bg-coffee-700 flex-shrink-0">
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-serif font-bold text-white mb-1 truncate group-hover:text-gold-500 transition-colors">
                                        {item.product.name}
                                    </h3>
                                    <p className="text-xs text-coffee-400 uppercase tracking-wide mb-2">
                                        {item.product.category}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xl font-black text-gold-500">
                                            ${item.product.price}
                                        </p>
                                        <ShoppingCart className="w-5 h-5 text-coffee-400 group-hover:text-gold-500 transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
