import { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, Minus, Plus, ChevronRight, Check, Truck, RotateCcw, Shield } from 'lucide-react';
import { getProductById, products } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addToCart, toggleWishlist, wishlist } = useStore();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedSize(undefined);
    setSelectedColor(undefined);
    setQuantity(1);
    setAddedToCart(false);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-gold hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const reviews = [
    { name: 'Alex M.', rating: 5, date: '2 weeks ago', text: 'Absolutely love this piece. The quality is incredible and it fits perfectly. Will definitely be buying more.' },
    { name: 'Jordan K.', rating: 5, date: '1 month ago', text: 'Exceeded my expectations. The attention to detail is remarkable. Worth every penny.' },
    { name: 'Taylor R.', rating: 4, date: '1 month ago', text: 'Great product, fast shipping. Sizing runs slightly large but overall very happy.' },
    { name: 'Casey L.', rating: 5, date: '2 months ago', text: 'This is now my favorite item. The material feels premium and the design is timeless.' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-16">
      {/* Breadcrumb */}
      <div className="px-6 lg:px-12 mb-8">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop?${product.category}`} className="hover:text-white transition-colors capitalize">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-white/60">{product.name}</span>
        </div>
      </div>

      <div className="px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square bg-graphite overflow-hidden cursor-zoom-in"
              ref={imageRef}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <motion.img
                src={product.images[selectedImage]}
                alt={product.name}
                animate={{ scale: isZoomed ? 2 : 1 }}
                transition={{ duration: 0.3 }}
                style={isZoomed ? {
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                } : {}}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-black text-[10px] font-bold tracking-widest uppercase">
                  -{discount}%
                </span>
              )}
            </motion.div>

            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-gold' : 'border-transparent hover:border-white/20'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:py-8"
          >
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2">{product.brand}</p>
            <h1 className="text-3xl lg:text-4xl font-light tracking-wide mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-white/20'} 
                  />
                ))}
              </div>
              <span className="text-sm text-white/50">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl font-medium">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-white/40 line-through">${product.originalPrice}</span>
              )}
              {discount > 0 && (
                <span className="px-2 py-1 bg-gold/10 text-gold text-xs font-medium">
                  Save ${product.originalPrice! - product.price}
                </span>
              )}
            </div>

            <p className="text-white/60 leading-relaxed mb-8">{product.description}</p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-3">
                  Color {selectedColor && `- ${selectedColor}`}
                </p>
                <div className="flex gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm border transition-all ${
                        selectedColor === color 
                          ? 'border-gold bg-gold/10 text-gold' 
                          : 'border-white/10 hover:border-white/30 text-white/60'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-3">
                  Size {selectedSize && `- ${selectedSize}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center text-sm border transition-all ${
                        selectedSize === size 
                          ? 'border-gold bg-gold/10 text-gold' 
                          : 'border-white/10 hover:border-white/30 text-white/60'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-3">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-white/40 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-white/40 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`flex-1 py-4 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] uppercase transition-all ${
                  addedToCart 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-black hover:bg-gold'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    Add to Bag
                  </>
                )}
              </motion.button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-14 h-14 flex items-center justify-center border transition-all ${
                  isWishlisted 
                    ? 'border-red-500/50 bg-red-500/10' 
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <Heart size={18} className={isWishlisted ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-white/5">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Orders over $100' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30-day policy' },
                { icon: Shield, label: 'Secure Payment', sub: '100% protected' },
              ].map((feature, i) => (
                <div key={i} className="text-center">
                  <feature.icon size={20} className="mx-auto text-white/40 mb-2" />
                  <p className="text-xs font-medium">{feature.label}</p>
                  <p className="text-[10px] text-white/40">{feature.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-16 border-t border-white/5">
          <div className="flex gap-8 border-b border-white/5">
            {(['description', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 text-sm tracking-widest uppercase transition-colors relative ${
                  activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/60'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'description' ? (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-8"
              >
                <p className="text-white/60 leading-relaxed mb-6">{product.description}</p>
                <h3 className="text-sm font-medium tracking-widest uppercase mb-4">Features</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                      <Check size={14} className="text-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-8"
              >
                <div className="grid lg:grid-cols-3 gap-8 mb-8">
                  <div className="lg:col-span-1">
                    <div className="text-center p-8 bg-white/5 border border-white/5">
                      <div className="text-5xl font-light mb-2">{product.rating}</div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={16} 
                            className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-white/20'} 
                          />
                        ))}
                      </div>
                      <p className="text-sm text-white/40">Based on {product.reviews} reviews</p>
                    </div>
                  </div>
                  <div className="lg:col-span-2 space-y-4">
                    {reviews.map((review, i) => (
                      <div key={i} className="p-6 bg-white/5 border border-white/5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gold/20 flex items-center justify-center text-gold font-medium">
                              {review.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{review.name}</p>
                              <p className="text-xs text-white/40">{review.date}</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, j) => (
                              <Star 
                                key={j} 
                                size={12} 
                                className={j < review.rating ? 'fill-gold text-gold' : 'text-white/20'} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-white/60">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-light tracking-wide mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
