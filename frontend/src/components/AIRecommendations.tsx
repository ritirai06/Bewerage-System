import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Coffee, TrendingUp, Clock, Sparkles, ChevronRight } from 'lucide-react';

interface Product {
    _id: string;
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    description: string;
}

interface Recommendation {
    product: Product;
    score: number;
    rank: number;
    reason?: string;
    type?: string;
}

interface AIRecommendationsProps {
    userId?: string;
    limit?: number;
    showTitle?: boolean;
}

export function AIRecommendations({ userId, limit = 6, showTitle = true }: AIRecommendationsProps) {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [timeOfDay, setTimeOfDay] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRecommendations();
    }, [userId]);

    const fetchRecommendations = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            if (!token) {
                // Fetch time-based recommendations for non-logged-in users
                const response = await axios.get(
                    `http://localhost:5000/api/recommendations/time-based?limit=${limit}`
                );
                setRecommendations(response.data.recommendations);
                setTimeOfDay(response.data.timeOfDay);
            } else {
                // Fetch personalized recommendations for logged-in users
                const response = await axios.get(
                    `http://localhost:5000/api/recommendations/personalized?limit=${limit}`,
                    {
                        headers: { 'x-auth-token': token }
                    }
                );
                setRecommendations(response.data.recommendations);
                setTimeOfDay(response.data.timeOfDay);
            }

            setError('');
        } catch (err: any) {
            console.error('Error fetching recommendations:', err);
            setError('Failed to load recommendations');
            // Fallback to trending
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/recommendations/trending?limit=${limit}`
                );
                setRecommendations(response.data.trending);
            } catch (fallbackErr) {
                console.error('Fallback error:', fallbackErr);
            }
        } finally {
            setLoading(false);
        }
    };

    const getTimeIcon = () => {
        switch (timeOfDay) {
            case 'morning':
                return '🌅';
            case 'afternoon':
                return '☀️';
            case 'evening':
                return '🌆';
            case 'night':
                return '🌙';
            default:
                return '⭐';
        }
    };

    const getTimeGreeting = () => {
        switch (timeOfDay) {
            case 'morning':
                return 'Good Morning! Start your day right';
            case 'afternoon':
                return 'Afternoon Boost! Beat the slump';
            case 'evening':
                return 'Evening Refresh! Wind down perfectly';
            case 'night':
                return 'Night Vibes! Relax and unwind';
            default:
                return 'Recommended for You';
        }
    };

    if (loading) {
        return (
            <div className="py-16">
                <div className="flex items-center justify-center gap-3">
                    <Sparkles className="w-6 h-6 text-gold-500 animate-pulse" />
                    <p className="text-coffee-600 font-medium">Finding perfect beverages for you...</p>
                </div>
            </div>
        );
    }

    if (error && recommendations.length === 0) {
        return null;
    }

    return (
        <section className="py-16 px-6 bg-gradient-to-br from-coffee-50 via-white to-coffee-100">
            <div className="max-w-7xl mx-auto">
                {showTitle && (
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-3 bg-gold-500/10 px-6 py-3 rounded-full mb-4">
                            <Sparkles className="w-5 h-5 text-gold-500" />
                            <span className="text-sm font-black uppercase tracking-widest text-coffee-800">
                                AI Powered Recommendations
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4">
                            <span className="text-3xl mr-2">{getTimeIcon()}</span>
                            {getTimeGreeting()}
                        </h2>
                        <p className="text-coffee-600 font-medium max-w-2xl mx-auto">
                            Personalized selections based on your preferences and the perfect time of day
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recommendations.map((rec, index) => (
                        <Link
                            key={rec.product._id}
                            to={`/product/${rec.product.id}`}
                            className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Rank Badge */}
                            {index < 3 && (
                                <div className="absolute top-4 left-4 z-10 bg-gold-500 text-coffee-900 w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shadow-lg">
                                    {index + 1}
                                </div>
                            )}

                            {/* AI Badge */}
                            <div className="absolute top-4 right-4 z-10 bg-coffee-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span className="text-xs font-bold">AI Pick</span>
                            </div>

                            {/* Image */}
                            <div className="relative h-64 overflow-hidden bg-gradient-to-br from-coffee-100 to-coffee-200">
                                <img
                                    src={rec.product.image}
                                    alt={rec.product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-serif font-bold text-coffee-900 mb-1 group-hover:text-gold-500 transition-colors">
                                            {rec.product.name}
                                        </h3>
                                        <p className="text-sm text-coffee-500 font-medium uppercase tracking-wide">
                                            {rec.product.category}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-coffee-900">
                                            ₹{rec.product.price}
                                        </p>
                                    </div>
                                </div>

                                {/* Reason */}
                                {rec.reason && (
                                    <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-3 mb-4">
                                        <div className="flex items-start gap-2">
                                            <Clock className="w-4 h-4 text-gold-600 mt-0.5 flex-shrink-0" />
                                            <p className="text-xs font-bold text-coffee-800 leading-relaxed">
                                                {rec.reason}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Description */}
                                <p className="text-sm text-coffee-600 mb-4 line-clamp-2">
                                    {rec.product.description}
                                </p>

                                {/* CTA */}
                                <div className="flex items-center justify-between pt-4 border-t border-coffee-100">
                                    <span className="text-sm font-bold text-coffee-600 group-hover:text-gold-500 transition-colors">
                                        View Details
                                    </span>
                                    <ChevronRight className="w-5 h-5 text-coffee-400 group-hover:text-gold-500 group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Link */}
                <div className="text-center mt-12">
                    <Link
                        to="/menu"
                        className="inline-flex items-center gap-2 bg-coffee-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-coffee-800 transition-all hover:scale-105 shadow-xl"
                    >
                        <Coffee className="w-5 h-5" />
                        Explore Full Menu
                        <ChevronRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
