import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Coffee } from 'lucide-react';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            login(res.data.token, res.data.user);
            navigate('/menu');
        } catch (err: any) {
            setError(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen grid md:grid-cols-2 bg-coffee-50">
            <div className="hidden md:block relative">
                <img src="/images/Coffee.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Login" />
                <div className="absolute inset-0 bg-coffee-900/60 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                        <h2 className="text-4xl font-serif font-bold mb-4">Welcome Back</h2>
                        <p className="text-lg text-coffee-100">Your daily dose of perfection awaits.</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <Coffee className="w-12 h-12 mx-auto text-coffee-600 mb-4" />
                        <h2 className="text-3xl font-bold text-coffee-900">Sign in to your account</h2>
                    </div>

                    {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-bold">{error}</div>}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-bold text-coffee-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-coffee-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-coffee-700 mb-2">Password</label>
                            <input
                                type="password"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-coffee-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 bg-coffee-900 text-white rounded-lg font-bold shadow-lg hover:bg-coffee-800 transition-transform active:scale-95"
                        >
                            Sign In
                        </button>
                    </form>

                    <p className="text-center text-sm text-coffee-600">
                        Don't have an account? <Link to="/register" className="text-gold-600 font-bold hover:underline">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
