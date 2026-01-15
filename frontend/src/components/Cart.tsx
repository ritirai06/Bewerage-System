import { CartItem } from '../App';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

interface CartProps {
  cart: CartItem[];
  onClose: () => void;
  onCheckout: () => void;
  onUpdateQuantity: (beverageId: string, quantity: number) => void;
  onRemove: (beverageId: string) => void;
}

export function Cart({ cart, onClose, onCheckout, onUpdateQuantity, onRemove }: CartProps) {
  const subtotal = cart.reduce((total, item) => total + (item.beverage.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-[#8D6E63]">
        {/* Header */}
        <div className="bg-[#3E2723] p-6 flex items-center justify-between border-b-4 border-[#2C1810]">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-[#F5F1EB]" />
            <h2 className="text-2xl font-bold text-[#F5F1EB] tracking-tight">Your Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#F5F1EB] hover:text-[#D7CCC8] transition-colors bg-[#6D4C41] p-2 rounded-lg border-2 border-[#2C1810] shadow-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="p-12 text-center bg-[#F5F1EB]">
            <ShoppingBag className="w-16 h-16 text-[#D7CCC8] mx-auto mb-4" />
            <p className="text-[#6D4C41] text-lg font-semibold">Your cart is empty</p>
            <button
              onClick={onClose}
              className="mt-4 bg-[#3E2723] text-[#F5F1EB] px-6 py-3 rounded-lg font-bold hover:bg-[#4E342E] transition-all shadow-xl border-2 border-[#2C1810]"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="p-6 space-y-4 bg-[#F5F1EB] max-h-96 overflow-y-auto">
              {cart.map(item => (
                <div
                  key={item.beverage.id}
                  className="bg-white rounded-lg p-4 flex items-center gap-4 shadow-xl border-3 border-[#8D6E63]"
                >
                  {/* Beverage Info */}
                  <div className="flex-1">
                    <h3 className="font-bold text-[#3E2723] text-lg tracking-tight">{item.beverage.name}</h3>
                    <p className="text-sm text-[#6D4C41] font-semibold">{item.beverage.category}</p>
                    <p className="text-[#3E2723] font-bold mt-1">${item.beverage.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdateQuantity(item.beverage.id, item.quantity - 1)}
                      className="w-9 h-9 bg-[#D7CCC8] text-[#3E2723] rounded-lg flex items-center justify-center hover:bg-[#BCAAA4] transition-all shadow-md border-2 border-[#8D6E63] font-bold"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-bold text-[#3E2723] text-lg">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.beverage.id, item.quantity + 1)}
                      className="w-9 h-9 bg-[#3E2723] text-[#F5F1EB] rounded-lg flex items-center justify-center hover:bg-[#4E342E] transition-all shadow-md border-2 border-[#2C1810] font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right min-w-20">
                    <p className="font-bold text-[#3E2723] text-lg">
                      ${(item.beverage.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemove(item.beverage.id)}
                    className="text-red-600 hover:text-red-800 transition-colors bg-red-50 p-2 rounded-lg border-2 border-red-300 hover:border-red-500 shadow-md"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="p-6 bg-white border-t-4 border-[#8D6E63]">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-[#5D4037] font-semibold">
                  <span>Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#5D4037] font-semibold">
                  <span>Tax (10%)</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[#3E2723] pt-3 border-t-4 border-[#8D6E63]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-[#3E2723] text-[#F5F1EB] py-4 rounded-lg font-bold text-lg hover:bg-[#4E342E] transition-all shadow-2xl hover:shadow-[0_15px_40px_rgba(62,39,35,0.5)] border-3 border-[#2C1810]"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}