import { useState } from 'react';
import { CartItem } from '../App';
import { ArrowLeft, CreditCard, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface BillingProps {
  cart: CartItem[];
  onComplete: () => void;
  onBack: () => void;
}

export function Billing({ cart, onComplete, onBack }: BillingProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    address: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const subtotal = cart.reduce((total, item) => total + (item.beverage.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isComplete) {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-xl shadow-2xl p-12 text-center border-4 border-green-500"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2 className="w-24 h-24 text-green-600 mx-auto mb-6" />
          </motion.div>
          <h2 className="text-3xl font-bold text-[#3E2723] mb-4 tracking-tight">Order Confirmed!</h2>
          <p className="text-[#5D4037] text-lg mb-2 font-semibold">Thank you for your order</p>
          <p className="text-[#6D4C41] mb-6 font-medium">Your beverages will be ready shortly</p>
          <div className="bg-[#F5F1EB] rounded-lg p-6 border-4 border-[#8D6E63] shadow-xl">
            <p className="text-sm text-[#6D4C41] mb-1 uppercase tracking-wider font-bold">Order Total</p>
            <p className="text-4xl font-bold text-[#3E2723]">${total.toFixed(2)}</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-[#3E2723] hover:text-[#6D4C41] transition-colors bg-white px-5 py-3 rounded-lg shadow-xl border-3 border-[#8D6E63] hover:border-[#6D4C41] font-bold"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Cart</span>
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Billing Form */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-[#8D6E63]">
            <div className="bg-[#3E2723] p-6 border-b-4 border-[#2C1810]">
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-[#F5F1EB]" />
                <h2 className="text-2xl font-bold text-[#F5F1EB] tracking-tight">Payment Details</h2>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-[#F5F1EB]">
              {/* Personal Information */}
              <div>
                <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>

              {/* Card Information */}
              <div>
                <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                  maxLength={16}
                  className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                  placeholder="1234 5678 9012 3456"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Expiry Date *</label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">CVV *</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    required
                    maxLength={3}
                    className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                    placeholder="123"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-bold text-[#3E2723] mb-2 uppercase tracking-wide">Billing Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 border-3 border-[#8D6E63] rounded-lg focus:ring-4 focus:ring-[#8D6E63] focus:border-[#3E2723] bg-white font-medium shadow-md"
                  placeholder="123 Main St, City, State, ZIP"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#3E2723] text-[#F5F1EB] py-4 rounded-lg font-bold text-lg hover:bg-[#4E342E] transition-all shadow-2xl hover:shadow-[0_15px_40px_rgba(62,39,35,0.5)] disabled:opacity-50 disabled:cursor-not-allowed border-3 border-[#2C1810]"
              >
                {isProcessing ? 'Processing Payment...' : `Pay $${total.toFixed(2)}`}
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-[#8D6E63] sticky top-24">
            <div className="bg-[#3E2723] p-6 border-b-4 border-[#2C1810]">
              <h3 className="text-xl font-bold text-[#F5F1EB] tracking-tight">Order Summary</h3>
            </div>

            <div className="p-6 bg-[#F5F1EB]">
              {/* Items */}
              <div className="space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.beverage.id} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <p className="font-bold text-[#3E2723]">{item.beverage.name}</p>
                      <p className="text-[#6D4C41] font-semibold">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-[#3E2723]">
                      ${(item.beverage.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t-3 border-[#8D6E63] pt-4 space-y-2">
                <div className="flex justify-between text-[#5D4037] font-semibold">
                  <span>Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#5D4037] font-semibold">
                  <span>Tax (10%)</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[#3E2723] pt-3 border-t-4 border-[#3E2723]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-6 p-4 bg-white rounded-lg border-3 border-[#8D6E63] text-center shadow-lg">
                <p className="text-sm font-bold text-[#6D4C41]">🔒 Secure Payment</p>
                <p className="text-xs text-[#8D6E63] mt-1 font-medium">Your payment information is encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}