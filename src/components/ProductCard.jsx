import { ShoppingCart, Cpu, HardDrive } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden bg-black/20 shrink-0">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {product.featured && (
          <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            Bestseller
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="grid grid-cols-2 gap-2 mb-6 mt-auto">
          <div className="flex items-center text-xs text-slate-300 bg-white/5 p-2 rounded-lg">
            <Cpu className="w-3 h-3 mr-2 text-primary shrink-0" />
            <span className="truncate" title={product.specs[0]}>{product.specs[0]}</span>
          </div>
          <div className="flex items-center text-xs text-slate-300 bg-white/5 p-2 rounded-lg">
            <HardDrive className="w-3 h-3 mr-2 text-primary shrink-0" />
            <span className="truncate" title={product.specs[1]}>{product.specs[1]}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-white tracking-tight">{formatINR(product.price)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="p-3 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl transition-all transform hover:scale-105 active:scale-95 shrink-0"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
