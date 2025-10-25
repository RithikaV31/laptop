import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { TruckIcon, CheckIcon, ArrowLeftIcon, GiftIcon, HomeIcon } from '@heroicons/react/24/outline';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  subtotal: number;
  image: string;
}

interface Order {
  items: OrderItem[];
  totalItems: number;
  totalPrice: number;
  createdAt: number;
  paymentMethod: string;
}

interface CODConfirmationPageProps {
  darkMode: boolean;
}

export const CODConfirmationPage: React.FC<CODConfirmationPageProps> = ({ darkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId] = useState(`ORD${Date.now()}`);
  
  const order = location.state?.order as Order;

  const confirmOrder = () => {
    localStorage.removeItem('pendingOrder');
    setOrderConfirmed(true);
  };

  const continueShopping = () => {
    navigate('/accessories');
  };

  const goHome = () => {
    navigate('/');
  };

  const formatRupee = (amount: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  if (!order) {
    navigate('/payment');
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`min-h-screen pt-14 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`rounded-3xl p-8 mb-8 backdrop-blur-sm border text-center ${
            darkMode 
              ? 'bg-gray-800/70 border-gray-700 shadow-2xl' 
              : 'bg-white/80 border-white/20 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            {!orderConfirmed && (
              <motion.button
                onClick={() => navigate('/payment')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-lg ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <ArrowLeftIcon className={`h-6 w-6 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
              </motion.button>
            )}
            <div>
              <h1 className={`text-3xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {orderConfirmed ? 'Order Confirmed! 🎉' : 'Cash on Delivery'}
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {orderConfirmed ? 'Thank you for your order!' : 'Pay when your order is delivered'}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Content Section */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`rounded-3xl p-8 backdrop-blur-sm border text-center ${
              darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            {!orderConfirmed ? (
              /* Order Confirmation Section */
              <>
                <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TruckIcon className="h-10 w-10 text-white" />
                </div>

                <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Order Confirmation
                </h3>

                <div className="space-y-4 mb-6 text-left">
                  <div className={`p-4 rounded-2xl ${darkMode ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    <h4 className={`font-semibold mb-2 ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                      💰 Payment at Delivery
                    </h4>
                    <p className={`text-sm ${darkMode ? 'text-blue-200' : 'text-blue-600'}`}>
                      You will pay {formatRupee(order.totalPrice)} when your order is delivered to your doorstep.
                    </p>
                  </div>

                  <div className={`p-4 rounded-2xl ${darkMode ? 'bg-green-500/20' : 'bg-green-50'}`}>
                    <h4 className={`font-semibold mb-2 ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
                      ✅ No Online Payment Required
                    </h4>
                    <p className={`text-sm ${darkMode ? 'text-green-200' : 'text-green-600'}`}>
                      No need to enter any payment details now. Complete the payment when you receive your order.
                    </p>
                  </div>

                  <div className={`p-4 rounded-2xl ${darkMode ? 'bg-yellow-500/20' : 'bg-yellow-50'}`}>
                    <h4 className={`font-semibold mb-2 ${darkMode ? 'text-yellow-300' : 'text-yellow-700'}`}>
                      📦 Delivery Information
                    </h4>
                    <p className={`text-sm ${darkMode ? 'text-yellow-200' : 'text-yellow-600'}`}>
                      Standard delivery: 3-5 business days
                      <br />
                      Free shipping on all orders
                    </p>
                  </div>
                </div>

                <motion.button
                  onClick={confirmOrder}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl"
                >
                  Confirm Order
                </motion.button>

                <p className={`text-sm mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  By confirming, you agree to pay {formatRupee(order.totalPrice)} upon delivery
                </p>
              </>
            ) : (
              /* Success Confirmation Section */
              <>
                {/* Animated Gift Box */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="relative mb-8"
                >
                  <motion.div
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, -5, 5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto relative shadow-2xl"
                  >
                    {/* Gift Box Lid */}
                    <motion.div
                      initial={{ y: 0 }}
                      animate={{ y: -40 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="w-32 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-2xl absolute -top-8"
                    >
                      <div className="w-4 h-4 bg-white/30 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2"></div>
                    </motion.div>
                    
                    {/* Gift Box Bow */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-8 h-8 bg-red-500 rounded-full relative">
                        <div className="absolute w-16 h-4 bg-red-500 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute w-4 h-16 bg-red-500 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                      </div>
                    </div>

                    {/* Sparkles */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="absolute inset-0"
                    >
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 1 + i * 0.1 }}
                          className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                          style={{
                            top: `${20 + i * 15}%`,
                            left: `${10 + i * 20}%`,
                          }}
                        />
                      ))}
                    </motion.div>
                  </motion.div>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className={`text-3xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}
                >
                  Order Submitted Successfully!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                >
                  Your order has been confirmed and will be delivered soon.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="flex items-center justify-center gap-2 text-green-500 font-semibold mb-8"
                >
                  <CheckIcon className="h-6 w-6" />
                  Order ID: {orderId}
                </motion.div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.button
                    onClick={goHome}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 py-3 px-6 rounded-xl font-semibold border flex items-center justify-center gap-2 ${
                      darkMode 
                        ? 'border-gray-600 text-white hover:bg-gray-700' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <HomeIcon className="h-5 w-5" />
                    Go Home
                  </motion.button>

                  <motion.button
                    onClick={continueShopping}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl"
                  >
                    Continue Shopping
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`rounded-3xl p-6 backdrop-blur-sm border ${
              darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {order.items.map((item: OrderItem) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-xl border dark:border-gray-600 border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.name}
                      </div>
                      <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Qty: {item.qty}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {formatRupee(item.subtotal)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t dark:border-gray-600 border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between items-center">
                <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Subtotal</div>
                <div className={darkMode ? 'text-white' : 'text-gray-900'}>{formatRupee(order.totalPrice)}</div>
              </div>
              <div className="flex justify-between items-center">
                <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Shipping</div>
                <div className="text-green-500">FREE</div>
              </div>
              <div className="flex justify-between items-center text-lg font-bold pt-2 border-t dark:border-gray-600 border-gray-200">
                <div className={darkMode ? 'text-white' : 'text-gray-900'}>
                  {orderConfirmed ? 'Amount to Pay' : 'Pay on Delivery'}
                </div>
                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600">
                  {formatRupee(order.totalPrice)}
                </div>
              </div>
            </div>

            {/* COD Notice */}
            <div className="mt-6 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
              <p className={`text-sm font-medium ${darkMode ? 'text-orange-300' : 'text-orange-700'}`}>
                {orderConfirmed 
                  ? '🎁 Your order will be delivered within 3-5 business days'
                  : '💡 Please keep exact change ready for the delivery executive'
                }
              </p>
            </div>

            {orderConfirmed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/20"
              >
                <p className={`text-sm font-medium ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
                  ✅ Order confirmed on {new Date().toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};