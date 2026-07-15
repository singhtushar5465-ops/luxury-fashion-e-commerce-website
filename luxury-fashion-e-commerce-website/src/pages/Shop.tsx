import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Grid3X3, LayoutList } from 'lucide-react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.toString().replace('=', '') || 'all';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);

  const allSubcategories = useMemo(() => {
    const subs = new Set<string>();
    products.forEach(p => subs.add(p.subcategory));
    return Array.from(subs);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    if (selectedSubcategories.length > 0) {
      result = result.filter(p => selectedSubcategories.includes(p.subcategory));
    }
    
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    
    return result;
  }, [selectedCategory, selectedSubcategories, priceRange, sortBy]);

  const toggleSubcategory = (sub: string) => {
    setSelectedSubcategories(prev => 
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategories([]);
    setPriceRange([0, 500]);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen pt-32 pb-16">
      {/* Header */}
      <div className="px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Collection</p>
          <h1 className="text-4xl lg:text-6xl font-light tracking-wide mb-4">
            {selectedCategory === 'all' ? 'ALL PRODUCTS' : selectedCategory.toUpperCase()}
          </h1>
          <p className="text-white/40">{filteredProducts.length} products</p>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="px-6 lg:px-12 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/30 transition-colors text-sm"
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
            
            {(selectedCategory !== 'all' || selectedSubcategories.length > 0 || priceRange[0] > 0 || priceRange[1] < 500) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-white/40 hover:text-white transition-colors"
              >
                <X size={12} />
                Clear All
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-transparent border border-white/10 px-4 py-2 text-sm focus:outline-none focus:border-white/30"
            >
              <option value="featured" className="bg-black">Featured</option>
              <option value="newest" className="bg-black">Newest</option>
              <option value="price-low" className="bg-black">Price: Low to High</option>
              <option value="price-high" className="bg-black">Price: High to Low</option>
              <option value="rating" className="bg-black">Top Rated</option>
            </select>

            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'text-white' : 'text-white/30'} hover:text-white transition-colors`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'text-white' : 'text-white/30'} hover:text-white transition-colors`}
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 lg:px-12">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {filterOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 280, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="hidden lg:block flex-shrink-0 overflow-hidden"
              >
                <div className="w-[280px] pr-6 space-y-8">
                  {/* Categories */}
                  <div>
                    <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Categories</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory('all')}
                        className={`block text-sm transition-colors ${selectedCategory === 'all' ? 'text-gold' : 'text-white/50 hover:text-white'}`}
                      >
                        All Products
                      </button>
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`block text-sm transition-colors ${selectedCategory === cat.id ? 'text-gold' : 'text-white/50 hover:text-white'}`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subcategories */}
                  <div>
                    <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Type</h3>
                    <div className="space-y-2">
                      {allSubcategories.map(sub => (
                        <label key={sub} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-4 h-4 border ${selectedSubcategories.includes(sub) ? 'border-gold bg-gold/20' : 'border-white/20'} flex items-center justify-center transition-colors`}>
                            {selectedSubcategories.includes(sub) && <div className="w-2 h-2 bg-gold" />}
                          </div>
                          <input
                            type="checkbox"
                            checked={selectedSubcategories.includes(sub)}
                            onChange={() => toggleSubcategory(sub)}
                            className="hidden"
                          />
                          <span className="text-sm text-white/50 group-hover:text-white transition-colors capitalize">{sub}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Price Range</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={priceRange[0]}
                          onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                          className="w-20 bg-white/5 border border-white/10 px-2 py-1 text-sm text-center focus:outline-none focus:border-white/30"
                        />
                        <span className="text-white/30">-</span>
                        <input
                          type="number"
                          value={priceRange[1]}
                          onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                          className="w-20 bg-white/5 border border-white/10 px-2 py-1 text-sm text-center focus:outline-none focus:border-white/30"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="500"
                        value={priceRange[1]}
                        onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full accent-gold"
                      />
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-white/40 text-lg">No products found</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-gold text-sm tracking-widest uppercase hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={`grid gap-4 lg:gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}>
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i % 4} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/80" onClick={() => setFilterOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-charcoal border-r border-white/5 overflow-y-auto"
            >
              <div className="p-6 space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium tracking-widest uppercase">Filters</h2>
                  <button onClick={() => setFilterOpen(false)}>
                    <X size={20} />
                  </button>
                </div>

                <div>
                  <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Categories</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`block text-sm transition-colors ${selectedCategory === 'all' ? 'text-gold' : 'text-white/50'}`}
                    >
                      All Products
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`block text-sm transition-colors ${selectedCategory === cat.id ? 'text-gold' : 'text-white/50'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Type</h3>
                  <div className="space-y-2">
                    {allSubcategories.map(sub => (
                      <label key={sub} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedSubcategories.includes(sub)}
                          onChange={() => toggleSubcategory(sub)}
                          className="accent-gold"
                        />
                        <span className="text-sm text-white/50 capitalize">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">Price Range</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-20 bg-white/5 border border-white/10 px-2 py-1 text-sm text-center"
                    />
                    <span className="text-white/30">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-20 bg-white/5 border border-white/10 px-2 py-1 text-sm text-center"
                    />
                  </div>
                </div>

                <button
                  onClick={() => { clearFilters(); setFilterOpen(false); }}
                  className="w-full py-3 border border-white/10 text-sm tracking-widest uppercase hover:bg-white/5 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
