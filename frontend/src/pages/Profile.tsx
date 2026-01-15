import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Shield, ShoppingBag, Settings, LogOut, ChevronRight, Star, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return (
            <div className="min-h-screen bg-coffee-50 flex items-center justify-center">
                <p className="text-coffee-900 font-bold">Please log in to view your profile.</p>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen py-20 px-4 md:px-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-coffee-800/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Sidebar / User Info Card */}
                    <div className="lg:col-span-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-coffee-200/20 border border-white text-center"
                        >
                            <div className="relative inline-block mb-6">
                                <div className="w-32 h-32 bg-coffee-900 rounded-[2.5rem] flex items-center justify-center text-gold-500 text-5xl font-serif font-black shadow-xl">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-gold-500 text-coffee-900 p-2.5 rounded-2xl shadow-lg border-2 border-white">
                                    <Shield className="w-5 h-5" />
                                </div>
                            </div>
                            <h2 className="text-3xl font-serif font-black text-coffee-900 mb-2">{user.name}</h2>
                            <p className="text-coffee-400 font-medium mb-8">{user.email}</p>

                            <div className="flex justify-center gap-4 mb-10">
                                <div className="px-4 py-2 bg-coffee-50 rounded-xl border border-coffee-100 italic font-medium text-coffee-600 text-sm">
                                    Premium Member
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="w-full py-5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3"
                            >
                                <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-coffee-900 rounded-[3.5rem] p-10 text-white shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
                            <h3 className="text-xl font-serif font-black mb-6">Loyalty Program</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-coffee-300 font-bold">Artisan Points</span>
                                    <span className="text-gold-500 font-black text-2xl">1,250</span>
                                </div>
                                <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                                    <div className="bg-gold-500 h-full w-[65%]" />
                                </div>
                                <p className="text-xs text-coffee-300 font-medium leading-relaxed">Only 750 points until your next free artisan blend!</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Main Content Areas */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Account Settings / Quick Links */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-coffee-200/20 border border-white"
                        >
                            <h3 className="text-2xl font-serif font-black text-coffee-900 mb-8 border-b border-coffee-50 pb-6">Account Settings</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {[
                                    { icon: User, title: "Personal Info", desc: "Update your details", color: "bg-blue-50 text-blue-500" },
                                    { icon: ShoppingBag, title: "Order History", desc: "Track your beverages", color: "bg-orange-50 text-orange-500" },
                                    { icon: Mail, title: "Notifications", desc: "Manage your alerts", color: "bg-purple-50 text-purple-500" },
                                    { icon: Settings, title: "Security", desc: "Password & privacy", color: "bg-teal-50 text-teal-500" }
                                ].map((item, i) => (
                                    <button key={i} className="group flex items-center gap-6 p-6 rounded-[2rem] hover:bg-coffee-50 transition-all border border-transparent hover:border-coffee-100 text-left">
                                        <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-black text-coffee-900 text-lg mb-1">{item.title}</h4>
                                            <p className="text-sm text-coffee-400 font-medium">{item.desc}</p>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-coffee-200 group-hover:text-coffee-900 group-hover:translate-x-1 transition-all" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Recent Activity */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-coffee-200/20 border border-white"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-serif font-black text-coffee-900 border-b border-coffee-50 pb-6 flex-grow">Recent Orders</h3>
                                <button className="text-xs font-black uppercase tracking-widest text-gold-600 hover:text-gold-700 transition-colors">View All</button>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { id: '#0921', item: 'Midnight Espresso', date: '2 hours ago', total: '$12.00', status: 'Delivered' },
                                    { id: '#0899', item: 'Golden Turmeric Latte', date: 'Yesterday', total: '$8.50', status: 'Delivered' }
                                ].map((order, i) => (
                                    <div key={i} className="flex items-center gap-6 p-6 bg-coffee-50/50 rounded-[2.5rem] border border-coffee-50 group hover:border-coffee-100 transition-all">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-coffee-900 font-black">
                                            <div className="p-2 bg-coffee-900 text-gold-500 rounded-xl">
                                                <Star className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between mb-1">
                                                <h4 className="font-black text-coffee-900">{order.item}</h4>
                                                <span className="font-black text-coffee-900">{order.total}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs font-bold text-coffee-400">
                                                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {order.date}</span>
                                                <span className="w-1.5 h-1.5 rounded-full bg-coffee-200" />
                                                <span>ID: {order.id}</span>
                                                <span className="ml-auto px-3 py-1 bg-green-100 text-green-600 rounded-full text-[9px] uppercase tracking-widest">{order.status}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
