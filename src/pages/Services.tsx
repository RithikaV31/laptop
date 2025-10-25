// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   WrenchIcon,
//   ClockIcon,
//   ShieldCheckIcon,
//   CheckIcon,
//   XMarkIcon
// } from '@heroicons/react/24/outline';
// import { services } from '../data/mockData';

// interface ServicesProps {
//   darkMode: boolean;
// }

// const Services: React.FC<ServicesProps> = ({ darkMode }) => {
//   const [selectedCategory, setSelectedCategory] = useState<string>('');
//   const [selectedService, setSelectedService] = useState<string | null>(null);
//   const [showBookingModal, setShowBookingModal] = useState(false);
//   const [bookingStep, setBookingStep] = useState(1);

//   const categories = [...new Set(services.map(service => service.category))];

//   const filteredServices = selectedCategory 
//     ? services.filter(service => service.category === selectedCategory)
//     : services;

//   const BookingModal: React.FC = () => {
//     const service = services.find(s => s.id === selectedService);
//     if (!service) return null;

//     const handleNextStep = () => {
//       if (bookingStep < 3) {
//         setBookingStep(bookingStep + 1);
//       } else {
//         // Complete booking
//         setShowBookingModal(false);
//         setBookingStep(1);
//         setSelectedService(null);
//       }
//     };

//     const renderStep = () => {
//       switch (bookingStep) {
//         case 1:
//           return (
//             <div>
//               <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
//                 Service Details
//               </h3>
//               <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 mb-4`}>
//                 <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   {service.name}
//                 </h4>
//                 <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mt-2`}>
//                   {service.description}
//                 </p>
//                 <div className="flex justify-between items-center mt-4">
//                   <span className="text-2xl font-bold text-blue-600">${service.price}</span>
//                   <div className="flex items-center space-x-4 text-sm">
//                     <div className="flex items-center">
//                       <ClockIcon className="h-4 w-4 mr-1" />
//                       {service.estimatedTime}
//                     </div>
//                     <div className="flex items-center">
//                       <ShieldCheckIcon className="h-4 w-4 mr-1" />
//                       {service.warranty}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <button
//                 onClick={handleNextStep}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
//               >
//                 Continue to Details
//               </button>
//             </div>
//           );
        
//         case 2:
//           return (
//             <div>
//               <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
//                 Your Information
//               </h3>
//               <form className="space-y-4">
//                 <div>
//                   <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     className={`w-full px-3 py-2 border rounded-lg ${
//                       darkMode 
//                         ? 'bg-gray-700 border-gray-600 text-white' 
//                         : 'bg-white border-gray-300 text-gray-900'
//                     } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                     placeholder="Enter your full name"
//                   />
//                 </div>
//                 <div>
//                   <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
//                     Email
//                   </label>
//                   <input
//                     type="email"
//                     className={`w-full px-3 py-2 border rounded-lg ${
//                       darkMode 
//                         ? 'bg-gray-700 border-gray-600 text-white' 
//                         : 'bg-white border-gray-300 text-gray-900'
//                     } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                     placeholder="Enter your email"
//                   />
//                 </div>
//                 <div>
//                   <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     className={`w-full px-3 py-2 border rounded-lg ${
//                       darkMode 
//                         ? 'bg-gray-700 border-gray-600 text-white' 
//                         : 'bg-white border-gray-300 text-gray-900'
//                     } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                     placeholder="Enter your phone number"
//                   />
//                 </div>
//                 <div>
//                   <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
//                     Issue Description
//                   </label>
//                   <textarea
//                     rows={3}
//                     className={`w-full px-3 py-2 border rounded-lg ${
//                       darkMode 
//                         ? 'bg-gray-700 border-gray-600 text-white' 
//                         : 'bg-white border-gray-300 text-gray-900'
//                     } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                     placeholder="Describe your laptop issue..."
//                   />
//                 </div>
//               </form>
//               <div className="flex space-x-3 mt-6">
//                 <button
//                   onClick={() => setBookingStep(1)}
//                   className={`flex-1 py-3 px-4 rounded-lg border ${
//                     darkMode 
//                       ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
//                       : 'border-gray-300 text-gray-700 hover:bg-gray-50'
//                   } transition-colors`}
//                 >
//                   Back
//                 </button>
//                 <button
//                   onClick={handleNextStep}
//                   className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Confirm Booking
//                 </button>
//               </div>
//             </div>
//           );
        
//         case 3:
//           return (
//             <div className="text-center">
//               <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <CheckIcon className="h-8 w-8 text-green-600" />
//               </div>
//               <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
//                 Booking Confirmed!
//               </h3>
//               <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
//                 Your service booking has been confirmed. We'll contact you within 24 hours to schedule your appointment.
//               </p>
//               <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 mb-6`}>
//                 <div className="text-left space-y-2">
//                   <div className="flex justify-between">
//                     <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Service:</span>
//                     <span className={darkMode ? 'text-white' : 'text-gray-900'}>{service.name}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Price:</span>
//                     <span className="text-blue-600 font-bold">${service.price}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Estimated Time:</span>
//                     <span className={darkMode ? 'text-white' : 'text-gray-900'}>{service.estimatedTime}</span>
//                   </div>
//                 </div>
//               </div>
//               <button
//                 onClick={handleNextStep}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
//               >
//                 Close
//               </button>
//             </div>
//           );
        
//         default:
//           return null;
//       }
//     };

//     return (
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
//         onClick={() => setShowBookingModal(false)}
//       >
//         <motion.div
//           initial={{ scale: 0.9, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           exit={{ scale: 0.9, opacity: 0 }}
//           className={`max-w-md w-full ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-6`}
//           onClick={(e) => e.stopPropagation()}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <div className="flex space-x-2">
//               {[1, 2, 3].map(step => (
//                 <div
//                   key={step}
//                   className={`w-8 h-2 rounded-full ${
//                     step <= bookingStep ? 'bg-blue-500' : darkMode ? 'bg-gray-600' : 'bg-gray-300'
//                   }`}
//                 />
//               ))}
//             </div>
//             <button
//               onClick={() => {
//                 setShowBookingModal(false);
//                 setBookingStep(1);
//               }}
//               className={`p-1 rounded-full ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
//             >
//               <XMarkIcon className="h-6 w-6" />
//             </button>
//           </div>
//           {renderStep()}
//         </motion.div>
//       </motion.div>
//     );
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.5 }}
//       className={`min-h-screen pt-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
//             Professional Services
//           </h1>
//           <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//             Expert laptop repair and maintenance services by certified technicians
//           </p>
//         </motion.div>

//         {/* Categories */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.1 }}
//           className="flex flex-wrap justify-center gap-4 mb-12"
//         >
//           <button
//             onClick={() => setSelectedCategory('')}
//             className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
//               selectedCategory === ''
//                 ? 'bg-blue-600 text-white shadow-lg'
//                 : darkMode
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                 : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
//             }`}
//           >
//             All Services
//           </button>
//           {categories.map(category => (
//             <button
//               key={category}
//               onClick={() => setSelectedCategory(category)}
//               className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
//                 selectedCategory === category
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : darkMode
//                   ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                   : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </motion.div>

//         {/* Services Grid */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {filteredServices.map((service, index) => (
//             <motion.div
//               key={service.id}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               whileHover={{ y: -5, rotateY: 5 }}
//               className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg overflow-hidden group cursor-pointer`}
//               style={{ perspective: '1000px' }}
//             >
//               <div className="relative">
//                 <img
//                   src={service.image}
//                   alt={service.name}
//                   className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
//                 <div className="absolute top-4 right-4">
//                   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                     service.category === 'Repairs' ? 'bg-red-100 text-red-800' :
//                     service.category === 'Upgrades' ? 'bg-green-100 text-green-800' :
//                     service.category === 'Cleaning' ? 'bg-blue-100 text-blue-800' :
//                     'bg-purple-100 text-purple-800'
//                   }`}>
//                     {service.category}
//                   </span>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
//                   {service.name}
//                 </h3>
//                 <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4 text-sm leading-relaxed`}>
//                   {service.description}
//                 </p>

//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center space-x-4 text-sm">
//                     <div className="flex items-center">
//                       <ClockIcon className="h-4 w-4 mr-1 text-gray-400" />
//                       <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
//                         {service.estimatedTime}
//                       </span>
//                     </div>
//                     {service.warranty !== 'N/A' && (
//                       <div className="flex items-center">
//                         <ShieldCheckIcon className="h-4 w-4 mr-1 text-gray-400" />
//                         <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
//                           {service.warranty}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div className="text-2xl font-bold text-blue-600">
//                     ${service.price}
//                   </div>
//                   <button
//                     onClick={() => {
//                       setSelectedService(service.id);
//                       setShowBookingModal(true);
//                     }}
//                     className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors group-hover:scale-105"
//                   >
//                     <WrenchIcon className="h-4 w-4 mr-2" />
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Service Comparison Table */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//           className="mt-16"
//         >
//           <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 text-center`}>
//             Service Comparison
//           </h2>
//           <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
//                   <tr>
//                     <th className={`px-6 py-4 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
//                       Service
//                     </th>
//                     <th className={`px-6 py-4 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
//                       Price
//                     </th>
//                     <th className={`px-6 py-4 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
//                       Time
//                     </th>
//                     <th className={`px-6 py-4 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
//                       Warranty
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
//                   {services.map(service => (
//                     <tr key={service.id} className="hover:bg-opacity-50 hover:bg-blue-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <div>
//                             <div className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                               {service.name}
//                             </div>
//                             <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
//                               {service.category}
//                             </div>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
//                         ${service.price}
//                       </td>
//                       <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
//                         {service.estimatedTime}
//                       </td>
//                       <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
//                         {service.warranty}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Booking Modal */}
//       <AnimatePresence>
//         {showBookingModal && <BookingModal />}
//       </AnimatePresence>
//     </motion.div>
//   );
// };

// export default Services;
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  WrenchIcon,
  ClockIcon,
  ShieldCheckIcon,
  CheckIcon,
  XMarkIcon,
  ChevronLeftIcon,
} from '@heroicons/react/24/outline';
// Assuming the services type is defined in a separate file or inline for clarity
// interface Service {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   estimatedTime: string;
//   warranty: string;
//   category: string;
//   image: string;
// }
// declare const services: Service[]; // Assuming services comes from mockData

// Mock Data Structure (for completeness)
const services = [
  {
    id: '1',
    name: 'Standard Diagnosis & Repair',
    description: 'Full hardware and software checkup, including minor repairs.',
    price: 99,
    estimatedTime: '2-3 Hrs',
    warranty: '90 Days',
    category: 'Repairs',
    image: 'https://images.unsplash.com/photo-1542394595804-92750868f001?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '2',
    name: 'Performance Boost Upgrade',
    description: 'RAM/SSD upgrade consultation and installation for faster performance.',
    price: 149,
    estimatedTime: '45 Mins',
    warranty: '1 Year',
    category: 'Upgrades',
    image: 'https://images.unsplash.com/photo-1596765793444-245f782c5f10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '3',
    name: 'Virus/Malware Removal',
    description: 'Deep system scan and removal of all malicious software.',
    price: 79,
    estimatedTime: '1-2 Hrs',
    warranty: '30 Days',
    category: 'Repairs',
    image: 'https://images.unsplash.com/photo-1629904868037-14264663c0a4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '4',
    name: 'Proactive System Cleaning',
    description: 'Internal dust cleaning, thermal paste replacement, and fan lubrication.',
    price: 59,
    estimatedTime: '1 Hr',
    warranty: 'N/A',
    category: 'Cleaning',
    image: 'https://images.unsplash.com/photo-1518770660439-4636d933132e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
  }, {
    id: '5',
    name: 'Proactive System Cleaning',
    description: 'Internal dust cleaning, thermal paste replacement, and fan lubrication.',
    price: 59,
    estimatedTime: '1 Hr',
    warranty: 'N/A',
    category: 'Software',
    image: 'https://images.unsplash.com/photo-1518770660439-4636d933132e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
  },
];

interface ServicesProps {
  darkMode: boolean;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  issueDescription: string;
}

const formInitialState: FormData = {
  fullName: '',
  email: '',
  phone: '',
  issueDescription: '',
};

const Services: React.FC<ServicesProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);

  const categories = [...new Set(services.map(service => service.category))];

  const filteredServices = selectedCategory
    ? services.filter(service => service.category === selectedCategory)
    : services;

  // --- Booking Modal Component with Validation ---
  const BookingModal: React.FC = () => {
    const service = services.find(s => s.id === selectedService);
    const [formData, setFormData] = useState<FormData>(formInitialState);
    const [formErrors, setFormErrors] = useState<Partial<FormData>>({});

    if (!service) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
      // Clear error as the user types
      if (formErrors[e.target.name as keyof FormData]) {
        setFormErrors({ ...formErrors, [e.target.name]: '' });
      }
    };

    const validateForm = (): boolean => {
      const errors: Partial<FormData> = {};
      if (!formData.fullName.trim()) errors.fullName = 'Full Name is required.';
      if (!formData.email.trim()) {
        errors.email = 'Email is required.';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'Email address is invalid.';
      }
      if (!formData.phone.trim()) errors.phone = 'Phone number is required.';
      if (!formData.issueDescription.trim()) errors.issueDescription = 'Please describe the issue.';

      setFormErrors(errors);
      return Object.keys(errors).length === 0;
    };

    const handleNextStep = () => {
      if (bookingStep === 1) {
        setBookingStep(2);
      } else if (bookingStep === 2) {
        if (validateForm()) {
          // In a real app, here you would send the data to the server
          console.log('Booking Data:', { ...formData, serviceId: selectedService });
          setBookingStep(3);
        }
      } else if (bookingStep === 3) {
        // Complete booking and close modal
        closeModal();
      }
    };

    const closeModal = useCallback(() => {
      setShowBookingModal(false);
      setBookingStep(1);
      setSelectedService(null);
      setFormData(formInitialState);
      setFormErrors({});
    }, []);

    const stepVariants = {
      initial: (direction: number) => ({
        x: direction > 0 ? '100%' : '-100%',
        opacity: 0,
      }),
      in: {
        x: 0,
        opacity: 1,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 30,
        },
      },
      out: (direction: number) => ({
        x: direction < 0 ? '100%' : '-100%',
        opacity: 0,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 30,
        },
      }),
    };

    const renderStep = () => {
      switch (bookingStep) {
        case 1:
          return (
            <motion.div
              key="step1"
              custom={1}
              initial="initial"
              animate="in"
              exit="out"
              variants={stepVariants}
            >
              <h3 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                1. Service Details
              </h3>
              <div className={`${darkMode ? 'bg-gray-700/50 border border-gray-700' : 'bg-blue-50/50 border border-blue-100'} rounded-xl p-5 mb-6 transition-all`}>
                <h4 className={`text-xl font-semibold text-blue-500`}>
                  {service.name}
                </h4>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mt-2 leading-relaxed`}>
                  {service.description}
                </p>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-dashed border-current/20">
                  <span className="text-3xl font-extrabold text-blue-600">${service.price}</span>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <ClockIcon className="h-5 w-5 mr-1 text-gray-400" />
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{service.estimatedTime}</span>
                    </div>
                    <div className="flex items-center">
                      <ShieldCheckIcon className="h-5 w-5 mr-1 text-gray-400" />
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{service.warranty}</span>
                    </div>
                  </div>
                </div>
              </div>
              <motion.button
                onClick={handleNextStep}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-600 text-white py-3.5 px-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/50"
              >
                Continue to Details
              </motion.button>
            </motion.div>
          );

        case 2:
          return (
            <motion.div
              key="step2"
              custom={1}
              initial="initial"
              animate="in"
              exit="out"
              variants={stepVariants}
            >
              <h3 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                2. Your Information
              </h3>
              <form className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
                    placeholder="e.g., Jane Doe"
                  />
                  {formErrors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.fullName}</p>
                  )}
                </div>
                {/* Email */}
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
                    placeholder="e.g., name@example.com"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                  )}
                </div>
                {/* Phone Number */}
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
                    placeholder="e.g., (555) 123-4567"
                  />
                  {formErrors.phone && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                  )}
                </div>
                {/* Issue Description */}
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                    Issue Description
                  </label>
                  <textarea
                    rows={3}
                    name="issueDescription"
                    value={formData.issueDescription}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
                    placeholder="Describe your laptop issue briefly..."
                  />
                  {formErrors.issueDescription && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.issueDescription}</p>
                  )}
                </div>
              </form>
              <div className="flex space-x-3 mt-8">
                <motion.button
                  onClick={() => setBookingStep(1)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center flex-1 py-3 px-4 rounded-xl border font-semibold ${
                    darkMode
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  } transition-colors`}
                >
                  <ChevronLeftIcon className="h-5 w-5 mr-1" /> Back
                </motion.button>
                <motion.button
                  onClick={handleNextStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-blue-600 text-white py-3.5 px-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/50"
                >
                  Confirm Booking
                </motion.button>
              </div>
            </motion.div>
          );

        case 3:
          return (
            <motion.div
              key="step3"
              custom={1}
              initial="initial"
              animate="in"
              exit="out"
              variants={stepVariants}
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-200"
                >
                  <CheckIcon className="h-8 w-8 text-green-600" />
                </motion.div>
                <h3 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
                  Booking Confirmed!
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                  Your service booking has been confirmed. A receipt has been sent to **{formData.email}**. We'll contact you shortly to finalize the appointment.
                </p>
                <div className={`${darkMode ? 'bg-gray-700/70' : 'bg-gray-50'} rounded-xl p-5 mb-6 shadow-inner`}>
                  <div className="text-left space-y-3">
                    <div className="flex justify-between items-start">
                      <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Service:</span>
                      <span className={`font-semibold text-right ${darkMode ? 'text-white' : 'text-gray-900'}`}>{service.name}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Contact:</span>
                      <span className={`text-right ${darkMode ? 'text-white' : 'text-gray-900'} text-sm`}>{formData.phone}</span>
                    </div>
                    <div className="flex justify-between items-start pt-3 border-t border-dashed border-current/20">
                      <span className={`font-bold text-lg ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Total Price:</span>
                      <span className="text-blue-600 font-extrabold text-2xl">${service.price}</span>
                    </div>
                  </div>
                </div>
                <motion.button
                  onClick={handleNextStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-blue-600 text-white py-3.5 px-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          );

        default:
          return null;
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={closeModal}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.8, y: 50, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`max-w-md w-full ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-2xl p-6 sm:p-8`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex space-x-2 w-3/5">
              {[1, 2, 3].map(step => (
                <div
                  key={step}
                  className={`flex-1 h-2 rounded-full transition-colors duration-300 ${
                    step <= bookingStep ? 'bg-blue-500' : darkMode ? 'bg-gray-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={closeModal}
              className={`p-2 rounded-full ${darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'} transition-all`}
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    );
  };
  // --- End Booking Modal Component ---

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen pt-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className={`text-5xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Our Expert Services
          </h1>
          <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Fast, reliable laptop repair, upgrade, and maintenance services backed by certified professionals.
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md ${
              selectedCategory === ''
                ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2 ring-offset-transparent'
                : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400'
                : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
            }`}
          >
            All Services
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2 ring-offset-transparent'
                  : darkMode
                  ? 'bg-gray-700 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400'
                  : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="wait">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)' }}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-xl overflow-hidden group transition-all duration-300 cursor-pointer border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
              >
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-md ${
                      service.category === 'Repairs' ? 'bg-red-500 text-white' :
                        service.category === 'Upgrades' ? 'bg-green-500 text-white' :
                          service.category === 'Cleaning' ? 'bg-blue-500 text-white' :
                            'bg-purple-500 text-white'
                      }`}
                    >
                      {service.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
                    {service.name}
                  </h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-5 text-base leading-snug`}>
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between mb-6 border-t pt-4 border-dashed border-current/20">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <ClockIcon className="h-5 w-5 mr-1 text-blue-400" />
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                          {service.estimatedTime}
                        </span>
                      </div>
                      {service.warranty !== 'N/A' && (
                        <div className="flex items-center">
                          <ShieldCheckIcon className="h-5 w-5 mr-1 text-blue-400" />
                          <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                            {service.warranty}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-extrabold text-blue-600">
                      ${service.price}
                    </div>
                    <motion.button
                      onClick={() => {
                        setSelectedService(service.id);
                        setShowBookingModal(true);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
                    >
                      <WrenchIcon className="h-5 w-5 mr-2" />
                      Book Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Service Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center`}>
            Quick Comparison
          </h2>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl overflow-hidden border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <tr>
                    <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-gray-200' : 'text-gray-600'} uppercase tracking-wider`}>
                      Service
                    </th>
                    <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-gray-200' : 'text-gray-600'} uppercase tracking-wider`}>
                      Price
                    </th>
                    <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-gray-200' : 'text-gray-600'} uppercase tracking-wider`}>
                      Time
                    </th>
                    <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-gray-200' : 'text-gray-600'} uppercase tracking-wider`}>
                      Warranty
                    </th>
                  </tr>
                </thead>
                <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                  {services.map(service => (
                    <tr key={service.id} className={`${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-blue-50/70'} transition-colors`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div>
                            <div className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {service.name}
                            </div>
                            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {service.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-lg font-extrabold text-blue-600">
                        ${service.price}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {service.estimatedTime}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {service.warranty}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && <BookingModal />}
      </AnimatePresence>
    </motion.div>
  );
};

export default Services; 