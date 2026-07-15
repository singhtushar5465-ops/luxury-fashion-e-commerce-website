import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, MapPin, Check, ChevronRight, Tag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [deliveryMethod, setDeliveryMethod] = useState('standard');

  const deliveryCost = deliveryMethod === 'express' ? 15 : 0;
  const finalTotal = cartTotal + deliveryCost - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === 'aura20') {
      setCouponApplied(true);
      setDiscount(cartTotal * 0.2);
    }
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Your bag is empty</h1>
          <button
            onClick={() => navigate('/shop')}
            className="text-gold hover:underline"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check size={40} className="text-green-500" />
          </motion.div>
          <h1 className="text-3xl font-light tracking-wide mb-4">Order Confirmed</h1>
          <p className="text-white/60 mb-2">Thank you for your purchase!</p>
          <p className="text-white/40 text-sm mb-8">Your order has been placed successfully. You will receive a confirmation email shortly.</p>
          <p className="text-xs text-white/30">Redirecting to home...</p>
        </motion.div>
      </div>
    );
  }

  const steps = ['Shipping', 'Payment', 'Review'];

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl lg:text-4xl font-light tracking-wide mb-2">Checkout</h1>
          <p className="text-white/40 mb-8">Complete your purchase</p>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center gap-4 mb-12">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className={`flex items-center gap-2 ${i + 1 <= step ? 'text-white' : 'text-white/30'}`}>
                <div className={`w-8 h-8 flex items-center justify-center text-sm font-medium border ${
                  i + 1 <= step ? 'border-gold bg-gold/10 text-gold' : 'border-white/20'
                }`}>
                  {i + 1 < step ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-sm hidden sm:inline">{s}</span>
              </div>
              {i < steps.length - 1 && (
                <ChevronRight size={14} className={i + 1 < step ? 'text-gold' : 'text-white/20'} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-lg font-medium tracking-wide mb-6">Shipping Address</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { key: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
                      { key: 'phone', label: 'Phone Number', placeholder: '+1 234 567 8900' },
                      { key: 'street', label: 'Street Address', placeholder: '123 Main St', full: true },
                      { key: 'city', label: 'City', placeholder: 'New York' },
                      { key: 'state', label: 'State', placeholder: 'NY' },
                      { key: 'zipCode', label: 'ZIP Code', placeholder: '10001' },
                    ].map(field => (
                      <div key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
                        <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">{field.label}</label>
                        <input
                          type="text"
                          value={address[field.key as keyof typeof address]}
                          onChange={e => setAddress(prev => ({ ...prev, [field.key]: e.target.value }))}
                          placeholder={field.placeholder}
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h3 className="text-sm font-medium tracking-wide mb-4">Delivery Method</h3>
                    <div className="space-y-3">
                      {[
                        { id: 'standard', label: 'Standard Shipping', time: '5-7 business days', price: 'Free' },
                        { id: 'express', label: 'Express Shipping', time: '2-3 business days', price: '$15.00' },
                      ].map(method => (
                        <button
                          key={method.id}
                          onClick={() => setDeliveryMethod(method.id)}
                          className={`w-full flex items-center justify-between p-4 border transition-all ${
                            deliveryMethod === method.id 
                              ? 'border-gold bg-gold/5' 
                              : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Truck size={18} className={deliveryMethod === method.id ? 'text-gold' : 'text-white/40'} />
                            <div className="text-left">
                              <p className="text-sm font-medium">{method.label}</p>
                              <p className="text-xs text-white/40">{method.time}</p>
                            </div>
                          </div>
                          <span className="text-sm">{method.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full py-4 bg-white text-black text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors mt-8"
                  >
                    Continue to Payment
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-lg font-medium tracking-wide mb-6">Payment Method</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI / Google Pay', icon: MapPin },
                      { id: 'paypal', label: 'PayPal', icon: CreditCard },
                      { id: 'cod', label: 'Cash on Delivery', icon: Truck },
                    ].map(method => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center gap-3 p-4 border transition-all ${
                          paymentMethod === method.id 
                            ? 'border-gold bg-gold/5' 
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <method.icon size={18} className={paymentMethod === method.id ? 'text-gold' : 'text-white/40'} />
                        <span className="text-sm">{method.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4 mt-6 p-6 bg-white/5 border border-white/5">
                      <div>
                        <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                          />
                        </div>
                        <div>
                          <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 py-4 border border-white/20 text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/5 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 py-4 bg-white text-black text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors"
                    >
                      Review Order
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-lg font-medium tracking-wide mb-6">Review Your Order</h2>
                  
                  <div className="p-6 bg-white/5 border border-white/5">
                    <h3 className="text-sm font-medium tracking-wide mb-4">Shipping Address</h3>
                    <p className="text-sm text-white/60">{address.fullName}</p>
                    <p className="text-sm text-white/60">{address.street}</p>
                    <p className="text-sm text-white/60">{address.city}, {address.state} {address.zipCode}</p>
                    <p className="text-sm text-white/60">{address.phone}</p>
                  </div>

                  <div className="p-6 bg-white/5 border border-white/5">
                    <h3 className="text-sm font-medium tracking-wide mb-4">Items</h3>
                    {cart.map(item => (
                      <div key={item.product.id} className="flex gap-4 py-3 border-b border-white/5 last:border-0">
                        <img src={item.product.images[0]} alt="" className="w-16 h-20 object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.product.name}</p>
                          <p className="text-xs text-white/40">
                            Qty: {item.quantity} {item.size && `| Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                          </p>
                        </div>
                        <p className="text-sm">${item.product.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 py-4 border border-white/20 text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/5 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 py-4 bg-white text-black text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors"
                    >
                      Place Order
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 bg-white/5 border border-white/5">
              <h3 className="text-sm font-medium tracking-wide mb-6">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-white/60">{item.product.name} x{item.quantity}</span>
                    <span>${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                  />
                </div>
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 border border-white/20 text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="text-xs text-green-400 mb-4">Coupon applied! 20% off</p>
              )}

              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Shipping</span>
                  <span>{deliveryCost === 0 ? 'Free' : `$${deliveryCost.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Discount</span>
                    <span className="text-green-400">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-medium pt-3 border-t border-white/5">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
