
import React, { useState } from 'react';
import { Search, SlidersHorizontal, Plus } from 'lucide-react';
import { Product } from '../types';

const Shop: React.FC = () => {
  const [category, setCategory] = useState('All');
  
  const products: Product[] = [
    { id: 1, name: "MNFP Black Edition Hoodie", price: 129, image: "https://picsum.photos/seed/hoodie/400/400", category: "Apparel" },
    { id: 2, name: "Neural Link Bracelet", price: 89, image: "https://picsum.photos/seed/bracelet/400/400", category: "Accessories" },
    { id: 3, name: "Stealth Cargo Pants", price: 199, image: "https://picsum.photos/seed/pants/400/400", category: "Apparel" },
    { id: 4, name: "MNFP Cyber Sneakers", price: 250, image: "https://picsum.photos/seed/shoes/400/400", category: "Footwear" },
    { id: 5, name: "Titanium EDC Card", price: 45, image: "https://picsum.photos/seed/card/400/400", category: "Accessories" },
    { id: 6, name: "MNFP Pro Drone", price: 899, image: "https://picsum.photos/seed/drone/400/400", category: "Tech" },
  ];

  const categories = ["All", "Apparel", "Footwear", "Accessories", "Tech"];

  const filteredProducts = category === 'All' ? products : products.filter(p => p.category === category);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom duration-500 pb-10">
      <div className="space-y-4">
        <h2 className="text-4xl font-black italic tracking-tighter">MNFP SHOP</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
          {categories.map(c => (
            <button 
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                category === c ? 'bg-white text-black border-white' : 'bg-zinc-900 text-zinc-500 border-white/5 hover:border-white/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-white transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search MNFP Ecosystem..." 
          className="w-full bg-zinc-900 border border-white/5 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all text-sm placeholder:text-zinc-600"
        />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-zinc-900/40 rounded-[2rem] p-3 border border-white/5 hover:border-white/10 transition-all group">
            <div className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-zinc-800 mb-4 shadow-lg">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <button className="absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-all active:scale-90">
                <Plus size={16} />
              </button>
            </div>
            <div className="px-1 space-y-1">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{product.category}</p>
              <h4 className="font-black text-xs leading-tight h-8 line-clamp-2 uppercase italic">{product.name}</h4>
              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-black text-white">${product.price}</span>
                <button className="bg-white text-black text-[9px] px-4 py-1.5 rounded-full font-black uppercase tracking-tighter hover:bg-zinc-200 transition-colors">
                  Buy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-8 rounded-[3rem] bg-gradient-to-br from-zinc-900 to-black border border-white/5 text-center space-y-4">
        <h3 className="text-xl font-black italic uppercase">The AI Experience</h3>
        <p className="text-xs text-zinc-400 font-medium">Use our MNFP Assistant for custom garment generation powered by Gemini Generative Intelligence.</p>
        <button className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">
          Launch AI Design
        </button>
      </div>
    </div>
  );
};

export default Shop;
