import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ShoppingBag, Heart, User, Menu, X, 
  ChevronRight, Minus, Plus, Trash2, LogOut
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';

export default function Navbar() {
  const { 
    cart, cartCount, cartTotal, wishlist, isLoggedIn,
    isCartOpen, toggleCart, updateQuantity, removeFromCart,
    searchQuery, setSearchQuery, isSearchOpen, toggleSearch, logout
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (isCartOpen) toggleCart();
    if (isSearchOpen) toggleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const searchResults = searchQuery.length > 1 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Sneakers', path: '/shop?sneakers' },
    { name: 'Fashion', path: '/shop?fashion' },
    { name: 'Skincare', path: '/shop?skincare' },
    { name: 'Perfume', path: '/shop?perfume' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -110 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
      <nav
        className={`transition-all duration-500 ${
          scrolled 
            ? 'glass py-3' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              className="text-2xl font-bold tracking-[0.3em] text-white"
              whileHover={{ scale: 1.02 }}
            >
              AURA
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleSearch}
              className="p-2 text-white/70 hover:text-white transition-colors"
            >
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="p-2 text-white/70 hover:text-white transition-colors relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button 
              onClick={toggleCart}
              className="p-2 text-white/70 hover:text-white transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            {isLoggedIn ? (
              <Link to="/profile" className="p-2 text-white/70 hover:text-white transition-colors">
                <User size={20} />
              </Link>
            ) : (
              <Link to="/login" className="hidden sm:block text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors">
                Sign In
              </Link>
            )}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-white/70 hover:text-white transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>
      </motion.header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center pt-24 px-6"
          >
            <button onClick={toggleSearch} className="absolute top-6 right-6 text-white/50 hover:text-white">
              <X size={28} />
            </button>
            <div className="w-full max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-none px-12 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 text-lg"
                />
              </div>
              {searchResults.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 space-y-2"
                >
                  {searchResults.map(product => (
                    <button
                      key={product.id}
                      onClick={() => {
                        navigate(`/product/${product.id}`);
                        toggleSearch();
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-4 p-3 hover:bg-white/5 transition-colors text-left"
                    >
                      <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover" />
                      <div>
                        <p className="text-white text-sm">{product.name}</p>
                        <p className="text-white/40 text-xs">${product.price}</p>
                      </div>
                      <ChevronRight className="ml-auto text-white/30" size={16} />
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleCart}
              className="fixed inset-0 z-[60] bg-black/60"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-charcoal border-l border-white/5 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h2 className="text-lg font-medium tracking-widest uppercase">Your Bag</h2>
                <button onClick={toggleCart} className="text-white/50 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag size={48} className="mx-auto text-white/20 mb-4" />
                    <p className="text-white/40">Your bag is empty</p>
                    <button 
                      onClick={() => { toggleCart(); navigate('/shop'); }}
                      className="mt-4 text-gold text-sm tracking-widest uppercase hover:underline"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <motion.div 
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      layout
                      className="flex gap-4 p-3 bg-white/5 border border-white/5"
                    >
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name}
                        className="w-20 h-24 object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">{item.product.name}</h3>
                        <p className="text-white/40 text-xs mt-1">
                          {item.size && `Size: ${item.size}`} {item.color && `Color: ${item.color}`}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center border border-white/20 hover:border-white/40"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm w-6 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center border border-white/20 hover:border-white/40"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm">${item.product.price * item.quantity}</span>
                            <button 
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-white/30 hover:text-red-400"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-white/5 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Subtotal</span>
                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Shipping</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-medium pt-2 border-t border-white/5">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => { toggleCart(); navigate('/checkout'); }}
                    className="w-full py-4 bg-white text-black font-medium tracking-widest uppercase text-sm hover:bg-gold transition-colors"
                  >
                    Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black"
          >
            <div className="flex items-center justify-between p-6">
              <span className="text-2xl font-bold tracking-[0.3em]">AURA</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center h-[70vh] gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-3xl font-light tracking-widest uppercase text-white/80 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              {!isLoggedIn && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl tracking-widest uppercase text-white/60 hover:text-white transition-colors"
                  >
                    Sign In
                  </Link>
                </motion.div>
              )}
              {isLoggedIn && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                >
                  <LogOut size={18} />
                  <span className="tracking-widest uppercase">Sign Out</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
