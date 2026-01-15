import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Clock, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { AIRecommendations } from '../components/AIRecommendations';
import { TrendingBeverages } from '../components/TrendingBeverages';

export function Landing() {
    const navigate = useNavigate();

    return (
        <div className="bg-coffee-50 min-h-screen font-sans">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center overflow-hidden bg-coffee-900">
                <div className="absolute inset-0">
                    <img
                        src="/images/Coffee.jpg"
                        alt="Coffee Background"
                        className="w-full h-full object-cover opacity-30 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-coffee-900 via-coffee-900/80 to-transparent"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <div className="inline-block px-4 py-1 bg-gold-500/20 text-gold-500 rounded-full text-sm font-bold border border-gold-500/30 backdrop-blur-sm">
                            ✨ Elevate Your Daily Ritual
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-coffee-50 leading-tight">
                            Taste the <span className="text-gold-500">Extraordinary</span>
                        </h1>
                        <p className="text-lg text-coffee-200 max-w-lg leading-relaxed">
                            Hand-crafted beverages made with organic ingredients and passion. From robust espressos to calming teas.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => navigate('/menu')}
                                className="px-8 py-4 bg-gold-500 text-coffee-900 font-bold rounded-xl shadow-xl hover:bg-[#D4B070] transition-all hover:scale-105 flex items-center gap-2"
                            >
                                Order Now <ArrowRight className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-8 py-4 bg-transparent border-2 border-coffee-200 text-coffee-50 font-bold rounded-xl hover:bg-coffee-800 transition-colors"
                            >
                                Sign In
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Clock, title: "Lighting Fast", desc: "Order ahead and skip the line. Your drink is ready when you are." },
                        { icon: Leaf, title: "100% Organic", desc: "Sourced from sustainable farms. Good for you, good for the planet." },
                        { icon: Star, title: "Premium Quality", desc: "Award-winning baristas crafting every cup to perfection." }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="p-8 bg-white rounded-2xl shadow-lg border border-coffee-100 hover:border-gold-500/50 transition-all hover:-translate-y-1"
                        >
                            <div className="w-12 h-12 bg-coffee-50 rounded-xl flex items-center justify-center text-coffee-600 mb-6">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-coffee-900 mb-2">{feature.title}</h3>
                            <p className="text-coffee-600 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* AI Recommendations Section */}
            <AIRecommendations limit={6} showTitle={true} />

            {/* Trending Beverages Section */}
            <TrendingBeverages />
        </div>
    );
}
