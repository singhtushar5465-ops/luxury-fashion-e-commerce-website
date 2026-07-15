import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Saved Items</p>
          <h1 className="text-3xl lg:text-4xl font-light tracking-wide mb-2">Your Wishlist</h1>
          <p className="text-white/40">{wishlistProducts.length} items saved</p>
        </motion.div>

        {wishlistProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <Heart size={48} className="mx-auto text-white/20 mb-4" />
            <h2 className="text-xl mb-2">Your wishlist is empty</h2>
            <p className="text-white/40 mb-6">Save items you love to your wishlist</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors"
            >
              Start Shopping <ArrowRight size={14} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {wishlistProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i % 4} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
