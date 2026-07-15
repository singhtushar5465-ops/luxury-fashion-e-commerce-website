import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, MapPin, Package, LogOut, Edit, Plus } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Profile() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'settings'>('orders');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '', street: '', city: '', state: '', zipCode: '', country: 'United States', phone: ''
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Please sign in</h1>
          <button
            onClick={() => navigate('/login')}
            className="text-gold hover:underline"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const orders = [
    { id: 'ORD-001', date: '2026-01-15', total: 289, status: 'delivered', items: ['AURA Runner Pro', 'Oversized Essential Hoodie'] },
    { id: 'ORD-002', date: '2026-01-10', total: 159, status: 'shipped', items: ['Utility Cargo Pants'] },
    { id: 'ORD-003', date: '2026-01-05', total: 438, status: 'processing', items: ['Bomber Jacket', 'Classic Dad Cap'] },
  ];

  const statusColors: Record<string, string> = {
    processing: 'text-yellow-400',
    shipped: 'text-blue-400',
    delivered: 'text-green-400',
    cancelled: 'text-red-400',
  };

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="px-6 lg:px-12">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-gold/20 flex items-center justify-center text-gold text-2xl font-medium">
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-light tracking-wide">{user.name}</h1>
              <p className="text-white/40 text-sm">{user.email}</p>
            </div>
          </div>

          <div className="flex gap-1 border-b border-white/5">
            {[
              { id: 'orders' as const, label: 'Orders', icon: Package },
              { id: 'addresses' as const, label: 'Addresses', icon: MapPin },
              { id: 'settings' as const, label: 'Settings', icon: User },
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
                  <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Orders */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {orders.map(order => (
              <div key={order.id} className="p-6 bg-white/5 border border-white/5">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium">{order.id}</p>
                    <p className="text-xs text-white/40">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs tracking-widest uppercase ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                    <span className="text-sm font-medium">${order.total}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {order.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 text-xs text-white/60">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Addresses */}
        {activeTab === 'addresses' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {user.addresses.length > 0 ? user.addresses.map((addr, i) => (
                <div key={i} className="p-6 bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs tracking-widest uppercase text-white/40">Address {i + 1}</span>
                    <button className="text-white/30 hover:text-white">
                      <Edit size={14} />
                    </button>
                  </div>
                  <p className="text-sm font-medium">{addr.fullName}</p>
                  <p className="text-sm text-white/60">{addr.street}</p>
                  <p className="text-sm text-white/60">{addr.city}, {addr.state} {addr.zipCode}</p>
                  <p className="text-sm text-white/60">{addr.phone}</p>
                </div>
              )) : (
                <div className="sm:col-span-2 p-8 text-center bg-white/5 border border-white/5">
                  <MapPin size={32} className="mx-auto text-white/20 mb-3" />
                  <p className="text-white/40">No saved addresses</p>
                </div>
              )}
            </div>

            {!showAddAddress ? (
              <button
                onClick={() => setShowAddAddress(true)}
                className="flex items-center gap-2 px-6 py-3 border border-white/20 text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
              >
                <Plus size={14} />
                Add New Address
              </button>
            ) : (
              <div className="p-6 bg-white/5 border border-white/5">
                <h3 className="text-sm font-medium tracking-wide mb-4">New Address</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { key: 'fullName', label: 'Full Name' },
                    { key: 'phone', label: 'Phone' },
                    { key: 'street', label: 'Street Address', full: true },
                    { key: 'city', label: 'City' },
                    { key: 'state', label: 'State' },
                    { key: 'zipCode', label: 'ZIP Code' },
                  ].map(field => (
                    <div key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">{field.label}</label>
                      <input
                        type="text"
                        value={newAddress[field.key as keyof typeof newAddress]}
                        onChange={e => setNewAddress(prev => ({ ...prev, [field.key]: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowAddAddress(false)}
                    className="px-6 py-3 border border-white/20 text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowAddAddress(false)}
                    className="px-6 py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-gold transition-colors"
                  >
                    Save Address
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Display Name</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30"
                />
              </div>
              <button className="px-8 py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-gold transition-colors">
                Save Changes
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-white/5">
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
              >
                <LogOut size={16} />
                <span className="text-sm tracking-widest uppercase">Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
