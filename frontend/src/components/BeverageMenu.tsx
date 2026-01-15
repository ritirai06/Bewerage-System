import { useState, useEffect } from 'react';
import { Beverage } from '../App';
import { beverages } from '../data/beverages';
import { Coffee, Droplets, Leaf, Search } from 'lucide-react';
import { api } from '../services/api';

interface BeverageMenuProps {
  onSelectBeverage: (beverage: Beverage) => void;
}

export function BeverageMenu({ onSelectBeverage }: BeverageMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [recommendations, setRecommendations] = useState<Beverage[]>([]);

  const fetchRecommendations = (period: 'morning' | 'afternoon' | 'evening') => {
    setTimeOfDay(period);
    // Fetch AI recommendations
    api.getRecommendations(period).then(data => {
      if (data && data.length > 0) {
        // Map backend IDs to local beverage objects
        const recs = data.map((item: any) => beverages.find(b => b.id === item.id)).filter(Boolean) as Beverage[];
        setRecommendations(recs);
      } else {
        // Fallback to local logic
        setRecommendations(beverages.filter(b => b.timeOfDay?.includes(period)).slice(0, 3));
      }
    });
  };

  useEffect(() => {
    const hour = new Date().getHours();
    let currentPeriod: 'morning' | 'afternoon' | 'evening' = 'morning';
    if (hour < 12) currentPeriod = 'morning';
    else if (hour < 17) currentPeriod = 'afternoon';
    else currentPeriod = 'evening';

    fetchRecommendations(currentPeriod);
  }, []);

  const categories = ['All', 'Coffee', 'Tea', 'Juice'];

  const filteredBeverages = beverages.filter(beverage => {
    const matchesCategory = selectedCategory === 'All' || beverage.category === selectedCategory;
    const matchesSearch = beverage.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      beverage.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      case 'Tea': return <Leaf className="w-5 h-5" />;
      case 'Juice': return <Droplets className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Smart Recommendation Hero Section */}

      {/* Smart Recommendation Hero Section */}
      <div className="relative rounded-2xl shadow-2xl overflow-hidden min-h-[400px] border-4 border-[#2C1810] flex flex-col md:flex-row">
        {/* Background Image with Overlay */}
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={recommendations[0]?.image || "/images/Coffee.jpg"}
            alt="Hero"
            className="w-full h-full object-cover object-center brightness-[0.5]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C1810]/95 via-[#2C1810]/70 to-[#2C1810]/20"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-8 md:p-12 flex-1 flex flex-col justify-center">
          <div className="inline-block bg-[#8D6E63]/30 backdrop-blur-md border border-[#8D6E63]/50 rounded-full px-4 py-1 text-[#F5F1EB] text-sm font-bold mb-4 w-fit shadow-lg animate-pulse">
            ✨ Smart Recommendations for {timeOfDay === 'morning' ? 'Morning Kickstart' : timeOfDay === 'afternoon' ? 'Afternoon Boost' : 'Evening Relaxation'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F5F1EB] mb-6 tracking-tight drop-shadow-xl font-serif leading-tight">
            {timeOfDay === 'morning' ? 'Start Your Day Right' : timeOfDay === 'afternoon' ? 'Power Through the Day' : 'Unwind & Relax'}
          </h2>
          <p className="text-[#EFEBE9] text-xl font-medium drop-shadow-lg max-w-xl mb-8 leading-relaxed">
            Based on the time of day, we've curated the perfect selection for you.
          </p>
        </div>

        {/* Recommended Items Cards */}
        <div className="relative z-10 p-6 md:p-8 flex flex-col justify-center gap-4 md:w-[450px] bg-white/5 backdrop-blur-md border-l border-white/10">
          <h3 className="text-[#F5F1EB] font-bold text-lg mb-2 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#8D6E63] rounded-full"></span>
            Top Picks Now
          </h3>
          <div className="space-y-3">
            {recommendations.map(beverage => (
              <div
                key={beverage.id}
                onClick={() => onSelectBeverage(beverage)}
                className="bg-white/90 hover:bg-white transition-all p-3 rounded-xl flex items-center gap-4 cursor-pointer shadow-lg hover:shadow-xl hover:translate-x-1 group"
              >
                <img src={beverage.image} alt={beverage.name} className="w-16 h-16 rounded-lg object-cover shadow-md border border-[#8D6E63]/20" />
                <div className="flex-1">
                  <h4 className="font-bold text-[#3E2723] group-hover:text-[#6D4C41] transition-colors">{beverage.name}</h4>
                  <p className="text-[#5D4037] text-xs font-medium line-clamp-1">{beverage.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#8D6E63] text-sm font-bold bg-[#8D6E63]/10 px-2 py-1 rounded-lg">${beverage.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-2xl p-6 border-3 border-[#8D6E63]">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8D6E63] w-5 h-5" />
            <input
              type="text"
              placeholder="Search beverages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-[#F5F1EB] font-medium shadow-md"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-lg font-bold transition-all shadow-lg border-3 ${selectedCategory === category
                  ? 'bg-[#3E2723] text-[#F5F1EB] border-[#2C1810] shadow-2xl scale-105'
                  : 'bg-[#F5F1EB] text-[#3E2723] border-[#8D6E63] hover:bg-[#D7CCC8] hover:border-[#6D4C41]'
                  }`}
              >
                <div className="flex items-center gap-2">
                  {category !== 'All' && getCategoryIcon(category)}
                  <span>{category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Beverages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBeverages.map(beverage => (
          <div
            key={beverage.id}
            onClick={() => onSelectBeverage(beverage)}
            className="bg-white rounded-xl shadow-2xl overflow-hidden cursor-pointer transform transition-all hover:scale-105 hover:shadow-[0_20px_50px_rgba(62,39,35,0.4)] border-3 border-[#8D6E63]"
          >
            {/* Image */}
            {/* Image */}
            <div className="h-48 relative overflow-hidden border-b-3 border-[#8D6E63]">
              <img
                src={beverage.image}
                alt={beverage.name}
                className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors duration-300"></div>
              <div className="absolute top-3 right-3 bg-[#3E2723] text-[#F5F1EB] px-4 py-2 rounded-lg shadow-xl border-2 border-[#2C1810] z-10">
                <span className="font-bold text-base">${beverage.price.toFixed(2)}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="text-[#6D4C41]">
                  {getCategoryIcon(beverage.category)}
                </div>
                <span className="text-sm text-[#6D4C41] font-bold uppercase tracking-wider">{beverage.category}</span>
              </div>
              <h3 className="text-xl font-bold text-[#3E2723] mb-2 tracking-tight">{beverage.name}</h3>
              <p className="text-[#5D4037] text-sm line-clamp-2 leading-relaxed">{beverage.description}</p>
              <button className="mt-4 w-full bg-[#3E2723] text-[#F5F1EB] py-3 rounded-lg font-bold hover:bg-[#4E342E] transition-all shadow-xl border-2 border-[#2C1810] hover:shadow-2xl">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredBeverages.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-2xl border-3 border-[#8D6E63]">
          <p className="text-[#6D4C41] text-lg font-semibold">No beverages found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}