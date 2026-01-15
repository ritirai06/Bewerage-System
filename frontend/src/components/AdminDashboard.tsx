import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { ArrowLeft, BarChart3, TrendingUp, MessageSquare, AlertTriangle, Package } from 'lucide-react';

interface AdminDashboardProps {
    onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
    const [demandPrediction, setDemandPrediction] = useState<any>(null);
    const [stockPrediction, setStockPrediction] = useState<any[]>([]);
    const [sentiment, setSentiment] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // 1. Demand Prediction (for Monday 12PM example)
                const demand = await api.predictDemand(0, 12);
                setDemandPrediction(demand);

                // 2. Stock Prediction
                const stock = await api.getStockPrediction();
                setStockPrediction(stock);

                // 3. Simulated Sentiment (since we don't have a real feedback loop yet)
                // In a real app, we'd fetch recent feedback. Here we simulate a response.
                const sentimentResponse = await fetch('http://localhost:8000/api/sentiment', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text: "The coffee was amazing but the service was a bit slow." })
                }).then(res => res.json()).catch(() => null);
                setSentiment(sentimentResponse);

            } catch (e) {
                console.error("Failed to fetch admin stats", e);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header with Back Button */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition">
                        <ArrowLeft className="w-6 h-6 text-[#3E2723]" />
                    </button>
                    <h1 className="text-3xl font-bold text-[#3E2723] flex items-center gap-3">
                        <BarChart3 className="w-8 h-8" />
                        AI Operations Dashboard
                    </h1>
                </div>
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    System Online
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3E2723] mx-auto"></div>
                    <p className="mt-4 text-[#6D4C41] font-medium">Analyzing Data...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Demand Forecasting Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-blue-500">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#3E2723]">Demand Forecast</h2>
                                <p className="text-sm text-gray-500">Predicted Orders (Mon 12PM)</p>
                            </div>
                        </div>

                        <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-5xl font-bold text-blue-600">{demandPrediction?.predicted_orders || '--'}</span>
                            <span className="text-gray-500 font-medium">orders/hr</span>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold text-blue-800">Confidence Level</span>
                                <span className="text-xs font-bold bg-blue-200 text-blue-800 px-2 py-1 rounded">{demandPrediction?.confidence || 'N/A'}</span>
                            </div>
                            <div className="w-full bg-blue-200 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Stock Prediction Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-orange-500">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-orange-100 rounded-lg text-orange-600">
                                <Package className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#3E2723]">Smart Inventory</h2>
                                <p className="text-sm text-gray-500">Stock Depletion Prediction</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {stockPrediction.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        {item.status === 'Critical' ? (
                                            <AlertTriangle className="w-5 h-5 text-red-500" />
                                        ) : (
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        )}
                                        <span className="font-bold text-[#3E2723]">{item.ingredient}</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-[#3E2723]">{item.days_remaining} Days</p>
                                        <p className={`text-xs font-bold ${item.status === 'Critical' ? 'text-red-500' : 'text-green-500'}`}>
                                            {item.status}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sentiment Analysis Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-purple-500 md:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#3E2723]">Live Feedback Analysis</h2>
                                <p className="text-sm text-gray-500">Latest Review Sentiment (NLP)</p>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1 bg-purple-50 p-6 rounded-xl border border-purple-100 flex flex-col justify-center items-center text-center">
                                <span className="text-4xl mb-2">🤔</span>
                                <p className="text-lg font-medium text-purple-900 italic">"The coffee was amazing but the service was a bit slow."</p>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm font-bold text-gray-600 mb-1">
                                        <span>Sentiment Score</span>
                                        <span>{sentiment?.score?.toFixed(2) || 0}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                                        <div
                                            className={`h-4 rounded-full transition-all duration-1000 ${(sentiment?.score || 0) > 0 ? 'bg-green-500' : 'bg-red-500'
                                                }`}
                                            style={{ width: `${Math.abs((sentiment?.score || 0) * 100)}%`, marginLeft: (sentiment?.score || 0) < 0 ? 'auto' : '0' }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                        <span>Negative</span>
                                        <span>Neutral</span>
                                        <span>Positive</span>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <span className="text-sm font-bold text-gray-500">Keywords:</span>
                                    {sentiment?.keywords?.map((k: string, i: number) => (
                                        <span key={i} className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-bold text-gray-600">
                                            {k}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}
