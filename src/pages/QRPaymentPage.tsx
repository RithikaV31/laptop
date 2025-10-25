
// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { QrCodeIcon, CheckIcon, ArrowLeftIcon, CameraIcon } from '@heroicons/react/24/outline';

// interface OrderItem {
//   id: string;
//   name: string;
//   price: number;
//   qty: number;
//   subtotal: number;
//   image: string;
// }

// interface Order {
//   items: OrderItem[];
//   totalItems: number;
//   totalPrice: number;
//   createdAt: number;
//   paymentMethod: string;
// }

// interface QRPaymentPageProps {
//   darkMode: boolean;
// }

// export const QRPaymentPage: React.FC<QRPaymentPageProps> = ({ darkMode }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(30);
//   const [showScanOption, setShowScanOption] = useState(true);
  
//   const order = location.state?.order as Order;

//   useEffect(() => {
//     if (!order) {
//       navigate('/payment');
//       return;
//     }
//   }, [order, navigate]);

//   const handleScanQR = () => {
//     setShowScanOption(false);
//     setIsProcessing(true);
    
//     // Simulate QR code scanning and payment processing
//     setTimeout(() => {
//       setIsProcessing(false);
//       setIsSuccess(true);
      
//       // Automatically navigate to success page after 3 seconds
//       setTimeout(() => {
//         completePayment();
//       }, 3000);
//     }, 4000);
//   };

//   const completePayment = () => {
//     localStorage.removeItem('pendingOrder');
//     navigate('/order-confirmation', {
//       state: {
//         order: {
//           ...order,
//           status: 'confirmed',
//           orderId: `ORD${Date.now()}`,
//           paymentDate: new Date().toISOString(),
//           paymentStatus: 'completed',
//           paymentMethod: 'qr_code'
//         }
//       }
//     });
//   };

//   const formatRupee = (amount: number) =>
//     new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

//   if (!order) {
//     return null;
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className={`min-h-screen pt-14 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
//     >
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <motion.div
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className={`rounded-3xl p-8 mb-8 backdrop-blur-sm border ${
//             darkMode 
//               ? 'bg-gray-800/70 border-gray-700 shadow-2xl' 
//               : 'bg-white/80 border-white/20 shadow-xl'
//           }`}
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <motion.button
//               onClick={() => navigate('/payment')}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`p-2 rounded-lg ${
//                 darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
//               }`}
//             >
//               <ArrowLeftIcon className={`h-6 w-6 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
//             </motion.button>
//             <div>
//               <h1 className={`text-3xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 QR Code Payment
//               </h1>
//               <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                 {isSuccess ? 'Payment Successful!' : 'Scan the QR code to complete your payment'}
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* QR Code Section */}
//           <motion.div
//             initial={{ x: -20, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             className={`rounded-3xl p-8 backdrop-blur-sm border text-center ${
//               darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
//             }`}
//           >
//             {showScanOption && !isProcessing && !isSuccess ? (
//               <>
//                 {/* QR Code Display */}
//                 <div className="bg-white p-6 rounded-2xl shadow-2xl inline-block mb-6">
//                   <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center relative">
//                     <QrCodeIcon className="h-20 w-20 text-white opacity-80" />
//                     <div className="absolute inset-0 border-4 border-dashed border-white/30 rounded-lg animate-pulse"></div>
//                   </div>
//                 </div>

//                 <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Scan QR Code
//                 </h3>
                
//                 <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   Scan this QR code with your UPI app to pay {formatRupee(order.totalPrice)}
//                 </p>

//                 {/* Scan Button */}
//                 <motion.button
//                   onClick={handleScanQR}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl"
//                 >
//                   <CameraIcon className="h-6 w-6" />
//                   I've Scanned & Paid
//                 </motion.button>

//                 <div className={`p-4 rounded-2xl mt-6 ${darkMode ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
//                   <p className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
//                     💡 Use any UPI app like Google Pay, PhonePe, or Paytm to scan
//                   </p>
//                 </div>
//               </>
//             ) : isProcessing ? (
//               /* Processing State */
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 className="py-12"
//               >
//                 <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
//                 <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Processing Payment...
//                 </h3>
//                 <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   Verifying your payment details
//                 </p>
//                 <div className={`p-4 rounded-2xl mt-6 ${darkMode ? 'bg-yellow-500/20' : 'bg-yellow-50'}`}>
//                   <p className={`text-sm ${darkMode ? 'text-yellow-300' : 'text-yellow-700'}`}>
//                     ⏳ Please wait while we confirm your payment
//                   </p>
//                 </div>
//               </motion.div>
//             ) : isSuccess ? (
//               /* Success State */
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 className="py-12"
//               >
//                 <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
//                   <CheckIcon className="h-12 w-12 text-white" />
//                 </div>
//                 <h3 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Payment Submitted Successfully!
//                 </h3>
//                 <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   Your payment of {formatRupee(order.totalPrice)} has been processed successfully
//                 </p>
                
//                 <div className={`p-4 rounded-2xl mb-6 ${darkMode ? 'bg-green-500/20' : 'bg-green-50'}`}>
//                   <p className={`text-sm font-medium ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
//                     ✅ Transaction ID: TXN{Date.now().toString().slice(-8)}
//                   </p>
//                   <p className={`text-sm mt-2 ${darkMode ? 'text-green-200' : 'text-green-600'}`}>
//                     Payment completed via QR Code
//                   </p>
//                 </div>

//                 <div className={`p-4 rounded-2xl ${darkMode ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
//                   <p className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
//                     🔄 Redirecting to order confirmation...
//                   </p>
//                 </div>
//               </motion.div>
//             ) : null}
//           </motion.div>

//           {/* Order Summary */}
//           <motion.div
//             initial={{ x: 20, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             className={`rounded-3xl p-6 backdrop-blur-sm border ${
//               darkMode ? 'bg-gray-800/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
//             }`}
//           >
//             <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//               Order Summary
//             </h2>

//             <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
//               {order.items.map((item: OrderItem) => (
//                 <div
//                   key={item.id}
//                   className="flex items-center justify-between p-3 rounded-xl border dark:border-gray-600 border-gray-200"
//                 >
//                   <div className="flex items-center gap-3">
//                     <img 
//                       src={item.image} 
//                       alt={item.name} 
//                       className="w-12 h-12 object-cover rounded-lg"
//                     />
//                     <div>
//                       <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                         {item.name}
//                       </div>
//                       <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                         Qty: {item.qty}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <div className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                       {formatRupee(item.subtotal)}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="border-t dark:border-gray-600 border-gray-200 pt-4 space-y-2">
//               <div className="flex justify-between items-center">
//                 <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Subtotal</div>
//                 <div className={darkMode ? 'text-white' : 'text-gray-900'}>{formatRupee(order.totalPrice)}</div>
//               </div>
//               <div className="flex justify-between items-center">
//                 <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Shipping</div>
//                 <div className="text-green-500">FREE</div>
//               </div>
//               <div className="flex justify-between items-center text-lg font-bold pt-2 border-t dark:border-gray-600 border-gray-200">
//                 <div className={darkMode ? 'text-white' : 'text-gray-900'}>Total Amount</div>
//                 <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
//                   {formatRupee(order.totalPrice)}
//                 </div>
//               </div>
//             </div>

//             {/* Payment Status */}
//             <div className={`mt-6 p-4 rounded-2xl ${
//               isSuccess 
//                 ? 'bg-green-500/20 border border-green-500/30'
//                 : isProcessing
//                 ? 'bg-yellow-500/20 border border-yellow-500/30'
//                 : 'bg-blue-500/20 border border-blue-500/30'
//             }`}>
//               <div className={`text-sm font-medium ${
//                 isSuccess 
//                   ? darkMode ? 'text-green-300' : 'text-green-700'
//                   : isProcessing
//                   ? darkMode ? 'text-yellow-300' : 'text-yellow-700'
//                   : darkMode ? 'text-blue-300' : 'text-blue-700'
//               }`}>
//                 {isSuccess 
//                   ? '✅ Payment Submitted Successfully'
//                   : isProcessing
//                   ? '🔄 Processing Your Payment...'
//                   : '📱 Ready to Scan QR Code'
//                 }
//               </div>
//               <p className={`text-xs mt-1 ${
//                 isSuccess 
//                   ? darkMode ? 'text-green-200' : 'text-green-600'
//                   : isProcessing
//                   ? darkMode ? 'text-yellow-200' : 'text-yellow-600'
//                   : darkMode ? 'text-blue-200' : 'text-blue-600'
//               }`}>
//                 {isSuccess 
//                   ? 'Your payment has been verified and processed'
//                   : isProcessing
//                   ? 'Please wait while we confirm your transaction'
//                   : 'Scan the QR code with any UPI app'
//                 }
//               </p>
//             </div>

//             {/* Instructions */}
//             {!isSuccess && !isProcessing && (
//               <div className="mt-4 p-4 rounded-2xl bg-gray-500/10 border border-gray-500/20">
//                 <h4 className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                   How to Pay:
//                 </h4>
//                 <ol className={`text-xs space-y-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                   <li>1. Open your UPI app (Google Pay, PhonePe, Paytm)</li>
//                   <li>2. Tap on "Scan QR Code"</li>
//                   <li>3. Point your camera at the QR code</li>
//                   <li>4. Enter UPI PIN to complete payment</li>
//                   <li>5. Click "I've Scanned & Paid" button</li>
//                 </ol>
//               </div>
//             )}
//           </motion.div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };