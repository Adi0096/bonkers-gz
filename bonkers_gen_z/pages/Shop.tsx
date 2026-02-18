import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Button, Badge } from '../components/UI';
import { Plus, Filter } from 'lucide-react';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');

  const handleAdd = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
    } else {
      alert("SELECT SIZE FIRST");
    }
  };

  return (
    <div className="group relative bg-surface border-2 border-white/10 hover:border-acid transition-colors flex flex-col h-full animate-in fade-in zoom-in duration-500">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-900 border-b-2 border-white/10">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-2 right-2">
          <Badge color="acid">${product.price.toFixed(2)}</Badge>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-2 bg-black/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-center">
          <span className="text-acid text-xs font-bold uppercase tracking-wider">Stock: {product.stock}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold uppercase text-white truncate pr-2 leading-tight">{product.name}</h3>
            <p className="text-xs text-gray-400 uppercase border border-white/20 inline-block px-1 mt-1">{product.category}</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10">{product.description}</p>
        
        <div className="mt-auto">
          {/* Size Selector */}
          <div className="mb-4">
             <span className="text-xs font-bold text-gray-500 uppercase mb-2 block">Select Size</span>
             <div className="flex flex-wrap gap-2">
               {product.sizes.map(size => (
                 <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 text-xs font-bold border ${
                      selectedSize === size 
                      ? 'bg-acid text-black border-acid' 
                      : 'bg-transparent text-white border-white/30 hover:border-white'
                    } transition-all`}
                 >
                   {size}
                 </button>
               ))}
             </div>
          </div>

          <Button 
            fullWidth 
            variant="outline" 
            onClick={handleAdd}
            disabled={!selectedSize}
            className={`flex items-center justify-center gap-2 ${selectedSize ? 'group-hover:bg-acid group-hover:text-black' : 'opacity-50 cursor-not-allowed'}`}
          >
            <Plus size={18} /> {selectedSize ? `ADD SIZE ${selectedSize}` : 'SELECT SIZE'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export const ShopPage: React.FC = () => {
  const { products } = useStore();
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Extract unique categories
  const categories = useMemo(() => {
    return ['ALL', ...Array.from(new Set(products.map(p => p.category))).sort()];
  }, [products]);

  const filteredProducts = activeCategory === 'ALL'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b-4 border-acid pb-4">
        <div>
           <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-acid to-electric leading-tight">
            THE DROP
          </h1>
          <p className="text-xl text-white font-mono">LATEST COLLECTION // 2026</p>
        </div>
        <div className="mt-4 md:mt-0 animate-pulse text-hotpink font-bold text-xl">
          /// NEW ARRIVALS DETECTED
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 min-w-max">
           <div className="text-acid mr-2 font-bold uppercase flex items-center gap-2">
             <Filter size={18} /> Filter:
           </div>
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`px-4 py-2 font-bold uppercase text-sm border-2 transition-all ${
                 activeCategory === cat
                   ? 'bg-acid text-black border-acid shadow-neo-acid'
                   : 'bg-transparent text-white border-white/20 hover:border-white'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-gray-500 border-2 border-dashed border-white/10">
            NO_ITEMS_FOUND_IN_CATEGORY
          </div>
        )}
      </div>
    </div>
  );
};