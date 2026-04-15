import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function Checkout() {
  const { cartItems, cartTotal, cartCount } = useCart();
  const [isPlaced, setIsPlaced] = useState(false);

  if (cartItems.length === 0 && !isPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Checkout</h1>
        <p className="text-slate-400 mb-8">Your cart is empty. Add some laptops to proceed.</p>
        <Link 
          to="/shop" 
          className="inline-flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors font-medium"
        >
          <span>Return to Shop</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  if (isPlaced) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <CheckCircle2 className="w-24 h-24 text-green-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">Order Confirmed!</h1>
        <p className="text-slate-400 text-lg">
          Thank you for choosing Decyper. Your highly-performant laptop is being prepared for dispatch.
        </p>
        <div className="pt-8">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl transition-colors font-semibold"
            onClick={() => window.location.href = '/'} // Reset state basically
          >
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form */}
        <div className="lg:col-span-7 space-y-8 border-t lg:border-t-0 pt-8 lg:pt-0">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl font-semibold text-white mb-6">Delivery Details</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsPlaced(true); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">First Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transiton-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Last Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transiton-all" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transiton-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Address in India</label>
                <textarea required rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transiton-all" placeholder="123 Sector, Your City..."></textarea>
              </div>
              
              <div className="pt-4 mt-6 border-t border-white/5">
                <button type="submit" className="w-full py-4 bg-primary hover:bg-primary-hover text-white flex items-center justify-center space-x-2 rounded-xl font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                  <span>Place Order</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl sticky top-28">
            <h2 className="text-xl font-semibold text-white mb-6">Order Summary ({cartCount})</h2>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-slate-200 font-medium line-clamp-1">{item.name}</p>
                      <p className="text-slate-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-white font-medium pl-2">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 pt-6 border-t border-white/5 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span>Free (Standard Delivery)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Tax (18% GST included)</span>
                <span>{formatINR(cartTotal * 0.18)}</span>
              </div>
              <div className="flex justify-between text-white text-lg font-bold pt-4 border-t border-white/5">
                <span>Total</span>
                <span className="text-primary">{formatINR(cartTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
