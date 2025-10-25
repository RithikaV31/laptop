import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  QrCodeIcon,
  DevicePhoneMobileIcon,
  TruckIcon,
  CreditCardIcon,
  BanknotesIcon,
  ArrowLeftIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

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
}

interface PaymentPageProps {
  darkMode: boolean;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ darkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [isMobile, setIsMobile] = useState(false);
  
  // Get order from navigation state or localStorage
  const order = location.state?.order || (() => {
    try {
      const saved = localStorage.getItem('pendingOrder');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    // Detect if user is on mobile device
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Payment options based on device type
  const paymentOptions = isMobile 
    ? [
        // {
        //   id: 'upi',
        //   name: 'UPI Payment',
        //   icon: DevicePhoneMobileIcon,
        //   description: 'Pay using UPI apps like Google Pay, PhonePe, Paytm',
        //   color: 'from-blue-500 to-cyan-500'
        // },
        {
          id: 'cod',
          name: 'Cash on Delivery',
          icon: TruckIcon,
          description: 'Pay when your order is delivered',
          color: 'from-green-500 to-emerald-500'
        },
        // {
        //   id: 'card',
        //   name: 'Credit/Debit Card',
        //   icon: CreditCardIcon,
        //   description: 'Pay using your credit or debit card',
        //   color: 'from-purple-500 to-pink-500'
        // },
        // {
        //   id: 'netbanking',
        //   name: 'Net Banking',
        //   icon: BanknotesIcon,
        //   description: 'Pay using your bank account',
        //   color: 'from-orange-500 to-red-500'
        // }
      ]
    : [
        // {
        //   id: 'qr',
        //   name: 'QR Code Payment',
        //   icon: QrCodeIcon,
        //   description: 'Scan QR code to complete payment',
        //   color: 'from-indigo-500 to-purple-500'
        // },
        {
          id: 'cod',
          name: 'Cash on Delivery',
          icon: TruckIcon,
          description: 'Pay when your order is delivered',
          color: 'from-green-500 to-emerald-500'
        },
        // {
        //   id: 'card',
        //   name: 'Credit/Debit Card',
        //   icon: CreditCardIcon,
        //   description: 'Pay using your credit or debit card',
        //   color: 'from-purple-500 to-pink-500'
        // }
      ];

  const handlePaymentSelection = () => {
    if (!selectedPayment || !order) return;

    // Navigate to different pages based on payment method
    if (selectedPayment === 'qr') {
      navigate('/qr-payment', { 
        state: { 
          order: {
            ...order,
            paymentMethod: 'qr'
          }
        }
      });
    } else if (selectedPayment === 'cod') {
      navigate('/cod-confirmation', { 
        state: { 
          order: {
            ...order,
            paymentMethod: 'cod'
          }
        }
      });
    } else if (selectedPayment === 'card') {
      navigate('/card-payment', { 
        state: { 
          order: {
            ...order,
            paymentMethod: 'card'
          }
        }
      });
    } else if (selectedPayment === 'upi') {
      navigate('/upi-payment', { 
        state: { 
          order: {
            ...order,
            paymentMethod: 'upi'
          }
        }
      });
    } else if (selectedPayment === 'netbanking') {
      navigate('/netbanking-payment', { 
        state: { 
          order: {
            ...order,
            paymentMethod: 'netbanking'
          }
        }
      });
    }
  };

  const formatRupee = (amount: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  if (!order) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No Order Found
          </h2>
          <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Please add items to your cart first.
          </p>
          <button
            onClick={() => navigate('/accessories')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`min-h-screen pt-14 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`rounded-3xl p-8 mb-8 backdrop-blur-sm border ${
            darkMode 
              ? 'bg-gray-800/70 border-gray-700 shadow-2xl' 
              : 'bg-white/80 border-white/20 shadow-xl'
          }`}
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.button
              onClick={() => navigate(-1)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <ArrowLeftIcon className={`h-6 w-6 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
            </motion.button>
            <div>
              <h1 className={`text-3xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Complete Your Payment
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Choose your preferred payment method to complete the order
              </p>
            </div>
          </div>

          {/* Device Indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
            <DevicePhoneMobileIcon className="h-4 w-4" />
            {isMobile ? 'Mobile Payment Options' : 'Desktop Payment Options'}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`rounded-3xl p-6 backdrop-blur-sm border ${
              darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {order.items.map((item: OrderItem) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 rounded-2xl border dark:border-gray-600 border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.name}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Qty: {item.qty}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {formatRupee(item.subtotal)}
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {formatRupee(item.price)} each
                    </div>
                  </div>
                </motion.div>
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
                <div className={darkMode ? 'text-white' : 'text-gray-900'}>Total Amount</div>
                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                  {formatRupee(order.totalPrice)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Payment Methods */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`rounded-3xl p-6 backdrop-blur-sm border ${
              darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Payment Methods
            </h2>

            <div className="space-y-4 mb-6">
              {paymentOptions.map((option) => {
                const IconComponent = option.icon;
                return (
                  <motion.div
                    key={option.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedPayment === option.id
                        ? 'border-blue-500 bg-blue-500/10'
                        : darkMode
                          ? 'border-gray-600 hover:border-gray-500'
                          : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedPayment(option.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${option.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {option.name}
                        </div>
                        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {option.description}
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === option.id
                          ? 'bg-blue-500 border-blue-500'
                          : darkMode
                            ? 'border-gray-500'
                            : 'border-gray-300'
                      }`}>
                        {selectedPayment === option.id && (
                          <CheckIcon className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <motion.button
                onClick={() => navigate(-1)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold border ${
                  darkMode 
                    ? 'border-gray-600 text-white hover:bg-gray-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Back to Cart
              </motion.button>

              <motion.button
                onClick={handlePaymentSelection}
                disabled={!selectedPayment}
                whileHover={selectedPayment ? { scale: 1.05 } : {}}
                whileTap={selectedPayment ? { scale: 0.95 } : {}}
                className={`flex-1 py-3 px-6 rounded-xl font-bold shadow-lg transition-all ${
                  !selectedPayment
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-xl'
                }`}
              >
                Continue to Pay
              </motion.button>
            </div>

            {/* Security Notice */}
            <div className="text-center mt-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
              <div className="text-green-600 dark:text-green-400 text-sm font-medium">
                🔒 Secure Payment • Your data is protected with 256-bit encryption
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};