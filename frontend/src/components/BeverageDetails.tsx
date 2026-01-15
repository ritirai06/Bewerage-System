import { Beverage } from '../App';
import { ArrowLeft, Coffee, Droplets, Leaf, Play, Star } from 'lucide-react';
import { beverages } from '../data/beverages';

interface BeverageDetailsProps {
  beverage: Beverage;
  onOrder: (beverage: Beverage) => void;
  onBack: () => void;
  onSelect: (beverage: Beverage) => void;
}

export function BeverageDetails({ beverage, onOrder, onBack, onSelect }: BeverageDetailsProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Coffee': return <Coffee className="w-6 h-6" />;
      case 'Tea': return <Leaf className="w-6 h-6" />;
      case 'Juice': return <Droplets className="w-6 h-6" />;
      default: return null;
    }
  };

  const pairedBeverages = beverage.pairsWith
    ? beverage.pairsWith.map(id => beverages.find(b => b.id === id)).filter(Boolean) as Beverage[]
    : [];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[#3E2723] hover:text-[#6D4C41] transition-colors bg-white px-5 py-3 rounded-lg shadow-xl border-3 border-[#8D6E63] hover:border-[#6D4C41] font-bold"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Menu</span>
      </button>

      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-[#8D6E63]">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="h-96 md:h-auto relative overflow-hidden border-r-4 border-[#8D6E63]">
            <img
              src={beverage.image}
              alt={beverage.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="p-8 bg-[#F5F1EB]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#3E2723] p-3 rounded-lg text-[#F5F1EB] shadow-lg border-2 border-[#2C1810]">
                {getCategoryIcon(beverage.category)}
              </div>
              <div>
                <p className="text-sm text-[#6D4C41] font-bold uppercase tracking-wider">{beverage.category}</p>
                <h2 className="text-3xl font-bold text-[#3E2723] tracking-tight">{beverage.name}</h2>
              </div>
            </div>

            <p className="text-[#5D4037] mb-6 leading-relaxed font-medium">{beverage.description}</p>

            {/* Price */}
            <div className="mb-6 p-4 bg-white rounded-lg border-4 border-[#8D6E63] shadow-lg">
              <p className="text-sm text-[#6D4C41] mb-1 uppercase tracking-wider font-bold">Price</p>
              <p className="text-3xl font-bold text-[#3E2723]">${beverage.price.toFixed(2)}</p>
            </div>

            {/* Ingredients */}
            <div className="mb-6">
              <h3 className="font-bold text-[#3E2723] mb-3 text-lg tracking-tight">Ingredients</h3>
              <ul className="space-y-2">
                {beverage.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2.5 h-2.5 bg-[#6D4C41] rounded-full mt-2 shadow-md"></div>
                    <span className="text-[#5D4037] font-medium">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order Button */}
            <button
              onClick={() => onOrder(beverage)}
              className="w-full bg-[#3E2723] text-[#F5F1EB] py-4 rounded-lg font-bold text-lg hover:bg-[#4E342E] transition-all shadow-2xl hover:shadow-[0_15px_40px_rgba(62,39,35,0.5)] flex items-center justify-center gap-3 border-3 border-[#2C1810]"
            >
              <Play className="w-6 h-6" />
              Order & Watch Preparation
            </button>
          </div>
        </div>

        {/* Pairs Well With Section */}
        {pairedBeverages.length > 0 && (
          <div className="p-8 bg-white border-t-4 border-[#8D6E63]">
            <h3 className="font-bold text-[#3E2723] mb-4 text-xl flex items-center gap-2">
              <Star className="w-5 h-5 fill-[#8D6E63] text-[#8D6E63]" />
              Perfect Pairings & Upsells
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {pairedBeverages.map(pair => (
                <div
                  key={pair.id}
                  onClick={() => onSelect(pair)}
                  className="flex items-center gap-3 p-3 rounded-lg border-2 border-[#D7CCC8] hover:border-[#8D6E63] hover:shadow-md cursor-pointer transition-all bg-[#F5F1EB]"
                >
                  <img src={pair.image} alt={pair.name} className="w-12 h-12 rounded-full object-cover border border-[#8D6E63]" />
                  <div>
                    <h4 className="font-bold text-[#3E2723] text-sm">{pair.name}</h4>
                    <p className="text-[#6D4C41] text-xs font-bold">+${pair.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Video Section */}
        <div className="p-8 bg-[#3E2723] border-t-4 border-[#2C1810]">
          <h3 className="font-bold text-[#F5F1EB] mb-4 text-xl text-center tracking-tight">How We Make It</h3>
          <div className="aspect-video rounded-lg overflow-hidden shadow-2xl border-4 border-[#2C1810]">
            <iframe
              width="100%"
              height="100%"
              src={beverage.videoUrl}
              title={`How to make ${beverage.name}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* Preparation Steps Preview */}
        <div className="p-8 bg-[#F5F1EB] border-t-4 border-[#8D6E63]">
          <h3 className="font-bold text-[#3E2723] mb-4 text-xl tracking-tight">Preparation Process</h3>
          <div className="grid md:grid-cols-5 gap-4">
            {beverage.preparationSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-[#3E2723] text-[#F5F1EB] rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-2 shadow-xl border-3 border-[#2C1810]">
                  {index + 1}
                </div>
                <p className="text-sm text-[#5D4037] font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}