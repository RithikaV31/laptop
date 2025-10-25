import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCardIcon, LockClosedIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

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

interface CardPaymentPageProps {
  darkMode: boolean;
}

export const CardPaymentPage: React.FC<CardPaymentPageProps> = ({ darkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    saveCard: false
  });

  const order = location.state?.order as Order;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
    }
    return value;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      localStorage.removeItem('pendingOrder');
      navigate('/order-confirmation', {
        state: {
          order: {
            ...order,
            status: 'confirmed',
            orderId: `ORD${Date.now()}`,
            paymentDate: new Date().toISOString(),
            paymentStatus: 'completed'
          }
        }
      });
    }, 3000);
  };

  const formatRupee = (amount: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  if (!order) {
    navigate('/payment');
    return null;
  }

  const isFormValid = cardDetails.number.replace(/\s/g, '').length === 16 &&
                     cardDetails.name.length > 3 &&
                     cardDetails.expiry.length === 5 &&
                     cardDetails.cvv.length === 3;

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
          className={`rounded-3xl p-8 mb-8 backdrop-blur-sm border ${
            darkMode 
              ? 'bg-gray-800/70 border-gray-700 shadow-2xl' 
              : 'bg-white/80 border-white/20 shadow-xl'
          }`}
        >
          <div className="flex items-center gap-4 mb-4">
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
            <div>
              <h1 className={`text-3xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Credit/Debit Card Payment
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Enter your card details to complete the payment
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card Form */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`rounded-3xl p-8 backdrop-blur-sm border ${
              darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Card Number */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Card Number
                </label>
                <div className="relative">
                  <CreditCardIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  <input
                    type="text"
                    name="number"
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails(prev => ({
                      ...prev,
                      number: formatCardNumber(e.target.value)
                    }))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Cardholder Name */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={cardDetails.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Expiry Date */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiry"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails(prev => ({
                      ...prev,
                      expiry: formatExpiry(e.target.value)
                    }))}
                    placeholder="MM/YY"
                    maxLength={5}
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    required
                  />
                </div>

                {/* CVV */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    CVV
                  </label>
                  <div className="relative">
                    <LockClosedIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <input
                      type="text"
                      name="cvv"
                      value={cardDetails.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength={3}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Save Card */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="saveCard"
                  checked={cardDetails.saveCard}
                  onChange={handleInputChange}
                  className={`w-4 h-4 rounded focus:ring-blue-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-blue-500' 
                      : 'bg-white border-gray-300 text-blue-600'
                  }`}
                />
                <label className={`ml-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Save card for future payments
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={!isFormValid || isProcessing}
                whileHover={isFormValid && !isProcessing ? { scale: 1.02 } : {}}
                whileTap={isFormValid && !isProcessing ? { scale: 0.98 } : {}}
                className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all ${
                  !isFormValid || isProcessing
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing Payment...
                  </div>
                ) : (
                  `Pay ${formatRupee(order.totalPrice)}`
                )}
              </motion.button>
            </form>

            {/* Security Notice */}
            <div className="text-center mt-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
              <div className="text-green-600 dark:text-green-400 text-sm font-medium">
                🔒 Your card details are secure and encrypted
              </div>
            </div>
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
                <div className={darkMode ? 'text-white' : 'text-gray-900'}>Total Amount</div>
                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                  {formatRupee(order.totalPrice)}
                </div>
              </div>
            </div>

            {/* Accepted Cards */}
            <div className="mt-6 p-4 rounded-2xl bg-gray-500/10 border border-gray-500/20">
              <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Accepted Cards
              </p>
              <div className="flex gap-2">
                <div className="px-3 py-1 bg-white rounded-lg text-xs font-medium shadow-sm">Visa</div>
                <div className="px-3 py-1 bg-white rounded-lg text-xs font-medium shadow-sm">MasterCard</div>
                <div className="px-3 py-1 bg-white rounded-lg text-xs font-medium shadow-sm">RuPay</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};