import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, 
  DollarSign, Box, Plus, Trash2, Edit, Search
} from 'lucide-react';
import { products } from '@/data/products';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'customers'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);

  const stats = [
    { label: 'Total Revenue', value: '$48,290', change: '+12.5%', icon: DollarSign },
    { label: 'Total Orders', value: '1,284', change: '+8.2%', icon: ShoppingCart },
    { label: 'Products', value: '24', change: '+3', icon: Box },
    { label: 'Customers', value: '3,420', change: '+15.3%', icon: Users },
  ];

  const orders = [
    { id: 'ORD-001', customer: 'Marcus Chen', total: 289, status: 'delivered', date: '2026-01-15' },
    { id: 'ORD-002', customer: 'Sofia Martinez', total: 159, status: 'shipped', date: '2026-01-14' },
    { id: 'ORD-003', customer: 'James Wilson', total: 438, status: 'processing', date: '2026-01-14' },
    { id: 'ORD-004', customer: 'Emma Thompson', total: 189, status: 'delivered', date: '2026-01-13' },
    { id: 'ORD-005', customer: 'Alex Kim', total: 567, status: 'shipped', date: '2026-01-12' },
  ];

  const customers = [
    { name: 'Marcus Chen', email: 'marcus@email.com', orders: 12, spent: 2840 },
    { name: 'Sofia Martinez', email: 'sofia@email.com', orders: 8, spent: 1920 },
    { name: 'James Wilson', email: 'james@email.com', orders: 15, spent: 3560 },
    { name: 'Emma Thompson', email: 'emma@email.com', orders: 6, spent: 1280 },
    { name: 'Alex Kim', email: 'alex@email.com', orders: 20, spent: 4890 },
  ];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusColors: Record<string, string> = {
    processing: 'bg-yellow-500/20 text-yellow-400',
    shipped: 'bg-blue-500/20 text-blue-400',
    delivered: 'bg-green-500/20 text-green-400',
    cancelled: 'bg-red-500/20 text-red-400',
  };

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-light tracking-wide mb-2">Admin Dashboard</h1>
          <p className="text-white/40">Manage your store</p>
        </motion.div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-white/5 border border-white/5"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon size={20} className="text-white/40" />
                <span className="text-xs text-green-400">{stat.change}</span>
              </div>
              <p className="text-2xl font-light mb-1">{stat.value}</p>
              <p className="text-xs text-white/40 tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/5 mb-8">
          {[
            { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
            { id: 'products' as const, label: 'Products', icon: Package },
            { id: 'orders' as const, label: 'Orders', icon: ShoppingCart },
            { id: 'customers' as const, label: 'Customers', icon: Users },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm tracking-widest uppercase transition-colors relative ${
                activeTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/60'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="adminTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <div className="p-6 bg-white/5 border border-white/5">
              <h3 className="text-sm font-medium tracking-wide mb-6">Recent Orders</h3>
              <div className="space-y-3">
                {orders.slice(0, 5).map(order => (
                  <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{order.id}</p>
                      <p className="text-xs text-white/40">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">${order.total}</p>
                      <span className={`text-[10px] px-2 py-0.5 ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/5">
              <h3 className="text-sm font-medium tracking-wide mb-6">Top Products</h3>
              <div className="space-y-3">
                {products.slice(0, 5).map((product, i) => (
                  <div key={product.id} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                    <span className="text-xs text-white/30 w-4">{i + 1}</span>
                    <img src={product.images[0]} alt="" className="w-10 h-10 object-cover" />
                    <div className="flex-1">
                      <p className="text-sm">{product.name}</p>
                      <p className="text-xs text-white/40">{product.category}</p>
                    </div>
                    <p className="text-sm">${product.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Products */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                />
              </div>
              <button
                onClick={() => setShowAddProduct(!showAddProduct)}
                className="ml-4 flex items-center gap-2 px-6 py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-gold transition-colors"
              >
                <Plus size={14} />
                Add Product
              </button>
            </div>

            {showAddProduct && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-6 bg-white/5 border border-white/5 mb-6"
              >
                <h3 className="text-sm font-medium tracking-wide mb-4">Add New Product</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Product Name" className="bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30" />
                  <input type="text" placeholder="Category" className="bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30" />
                  <input type="number" placeholder="Price" className="bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30" />
                  <input type="text" placeholder="Image URL" className="bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30" />
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setShowAddProduct(false)} className="px-6 py-3 border border-white/20 text-xs tracking-widest uppercase hover:bg-white/5 transition-colors">Cancel</button>
                  <button onClick={() => setShowAddProduct(false)} className="px-6 py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-gold transition-colors">Save Product</button>
                </div>
              </motion.div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Product</th>
                    <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Category</th>
                    <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Price</th>
                    <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Stock</th>
                    <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(product => (
                    <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} alt="" className="w-10 h-10 object-cover" />
                          <span className="text-sm">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-white/60 capitalize">{product.category}</td>
                      <td className="py-4 px-4 text-sm">${product.price}</td>
                      <td className="py-4 px-4">
                        <span className={`text-xs px-2 py-1 ${product.inStock ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-white/5 transition-colors"><Edit size={14} /></button>
                          <button className="p-2 hover:bg-white/5 transition-colors text-red-400"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Order ID</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Customer</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Total</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Status</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium">{order.id}</td>
                    <td className="py-4 px-4 text-sm">{order.customer}</td>
                    <td className="py-4 px-4 text-sm">${order.total}</td>
                    <td className="py-4 px-4">
                      <span className={`text-xs px-2 py-1 ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-white/60">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Customer</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Email</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Orders</th>
                  <th className="text-left text-xs tracking-widest uppercase text-white/40 py-4 px-4">Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gold/20 flex items-center justify-center text-gold text-xs font-medium">
                          {customer.name[0]}
                        </div>
                        <span className="text-sm">{customer.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-white/60">{customer.email}</td>
                    <td className="py-4 px-4 text-sm">{customer.orders}</td>
                    <td className="py-4 px-4 text-sm">${customer.spent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </div>
  );
}
