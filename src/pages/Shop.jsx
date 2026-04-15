import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { laptops } from '../data/laptops';

export default function Shop() {
  const [filter, setFilter] = useState('All');
  
  // Fake filtering logic for future expansion
  const filteredLaptops = filter === 'All' 
    ? laptops 
    : laptops.filter(laptop => laptop.brand === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-4">All Laptops</h1>
        <p className="text-lg text-slate-400 max-w-3xl">
          Browse our complete collection of Decyper laptops. Whether you need a workstation, a gaming rig, or an ultra-portable creator canvas—we have you covered.
        </p>
      </div>

      {/* Grid of Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLaptops.map(laptop => (
          <ProductCard key={laptop.id} product={laptop} />
        ))}
      </div>
      
      {filteredLaptops.length === 0 && (
        <div className="text-center py-20 bg-surface/30 rounded-3xl border border-white/5">
          <h2 className="text-2xl font-bold text-white mb-2">No laptops found</h2>
          <p className="text-slate-400">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
}
