import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Cpu } from 'lucide-react';
import { laptops } from '../data/laptops';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredLaptops = laptops.filter(laptop => laptop.featured).slice(0, 3);

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-16 md:pt-24 lg:pt-32 flex flex-col lg:flex-row items-center gap-12 overflow-hidden lg:overflow-visible">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-primary/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
        
        <div className="flex-1 text-center lg:text-left space-y-8 z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Transcend Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Digital Limits</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0">
            Experience unparalleled speed and extreme efficiency with the all-new Decyper series laptops. Engineered for the extraordinary.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link 
              to="/shop" 
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 shadow-lg shadow-primary/25"
            >
              <span>Explore Laptops</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/shop" 
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-semibold transition-colors flex items-center justify-center backdrop-blur-sm border border-white/10"
            >
              View Specs
            </Link>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-2xl z-10 mt-12 lg:mt-0">
          <div className="relative rounded-3xl overflow-hidden glass-panel aspect-video ring-1 ring-white/10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=2000" 
              alt="Hero Laptop" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface/50 border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="p-4 bg-primary/10 rounded-2xl text-primary transform transition-transform hover:-translate-y-2">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Ultra Fast</h3>
              <p className="text-slate-400">Powered by latest generation silicon for uncompromising speed.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="p-4 bg-accent/10 rounded-2xl text-accent transform transition-transform hover:-translate-y-2">
                <Cpu className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Smart Thermal</h3>
              <p className="text-slate-400">Advanced cooling mechanisms to maintain peak performance.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-400 transform transition-transform hover:-translate-y-2">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Secure Core</h3>
              <p className="text-slate-400">Hardware-level encryption keeping your data completely safe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Laptops */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Models</h2>
            <p className="text-slate-400">Discover our most popular performance machines.</p>
          </div>
          <Link to="/shop" className="hidden sm:flex text-primary hover:text-primary-hover font-medium items-center transition-colors">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredLaptops.map(laptop => (
            <ProductCard key={laptop.id} product={laptop} />
          ))}
        </div>
        <div className="mt-10 sm:hidden">
          <Link to="/shop" className="w-full flex justify-center text-primary hover:text-primary-hover font-medium items-center transition-colors p-4 glass-panel rounded-xl border border-white/5">
            View All Laptops <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
