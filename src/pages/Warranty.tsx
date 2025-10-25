import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  UserIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

// Mock Data
const warranties = [
  { id: 'w1', productName: 'ShineBook Pro 16"', customerName: 'Alice Johnson', purchaseDate: '2024-11-01', expiryDate: '2025-10-31', status: 'active' },
  { id: 'w2', productName: 'ShineBook Air 13"', customerName: 'Bob Smith', purchaseDate: '2024-01-15', expiryDate: '2025-01-14', status: 'active' },
  { id: 'w3', productName: 'ShineBook Pro 14"', customerName: 'Charlie Brown', purchaseDate: '2023-03-20', expiryDate: '2024-03-19', status: 'expired' },
  { id: 'w4', productName: 'ShineHub Max', customerName: 'David Lee', purchaseDate: '2025-05-10', expiryDate: '2026-05-09', status: 'active' },
  { id: 'w5', productName: 'ShineBook Pro 16"', customerName: 'Eve Davis', purchaseDate: '2023-08-01', expiryDate: '2024-07-31', status: 'claimed' },
];

const complaints = [
  { id: 'c1', customer: 'Alice Johnson', issueArea: 'Screen Flickering', description: 'Screen randomly flickers, especially on battery power.', status: 'Pending', assignedTechnician: 'N/A', createdAt: '2025-10-22' },
  { id: 'c2', customer: 'Bob Smith', issueArea: 'Battery Life', description: 'Battery drains in 2 hours, not 10 as advertised.', status: 'Assigned', assignedTechnician: 'Jane Doe', createdAt: '2025-10-20' },
  { id: 'c3', customer: 'Charlie Brown', issueArea: 'Won\'t Turn On', description: 'Laptop is completely dead, no lights, no fans.', status: 'Resolved', assignedTechnician: 'John Matrix', createdAt: '2025-09-15' },
  { id: 'c4', customer: 'David Lee', issueArea: 'Wi-Fi Drops', description: 'Keeps disconnecting from my home Wi-Fi network.', status: 'Pending', assignedTechnician: 'N/A', createdAt: '2025-10-23' },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } },
};

const Warranty = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState('warranties');

  const tabs = [
    { id: 'warranties', label: 'Warranties', count: warranties.length, icon: ShieldCheckIcon },
    { id: 'complaints', label: 'Complaints', count: complaints.length, icon: ExclamationTriangleIcon },
  ];

  const getStatusColor = (status) => ({
    active: 'bg-green-500 text-white',
    expired: 'bg-red-500 text-white',
    claimed: 'bg-blue-500 text-white',
  }[status] || 'bg-gray-500 text-white');

  const getComplaintStatusColor = (status) => ({
    Pending: 'bg-yellow-400 text-white',
    Assigned: 'bg-blue-400 text-white',
    Resolved: 'bg-green-400 text-white',
  }[status] || 'bg-gray-400 text-white');

  const getWarrantyMetrics = (purchaseDate, expiryDate) => {
    const purchase = new Date(purchaseDate).getTime();
    const expiry = new Date(expiryDate).getTime();
    const today = new Date().getTime();
    const totalDuration = expiry - purchase;
    const timeRemaining = Math.max(0, expiry - today);
    const daysLeft = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));
    const percentRemaining = (timeRemaining / totalDuration) * 100;
    const isExpiringSoon = daysLeft <= 30 && daysLeft > 0;
    const isExpired = timeRemaining === 0;
    return { daysLeft, percentRemaining, isExpiringSoon, isExpired };
  };

  const renderWarranties = () => (
    <motion.div
      key="warranties-content"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {warranties.map((warranty) => {
        const { daysLeft, percentRemaining, isExpiringSoon, isExpired } = getWarrantyMetrics(warranty.purchaseDate, warranty.expiryDate);
        const gradientBorder = isExpired
          ? 'from-red-500 via-red-400 to-red-300'
          : isExpiringSoon
          ? 'from-yellow-500 via-yellow-400 to-yellow-300'
          : 'from-green-500 via-green-400 to-green-300';

        return (
          <motion.div
            key={warranty.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className={`${darkMode ? 'bg-gray-900' : 'bg-white'} p-6 rounded-xl relative shadow-lg border-t-8 border-transparent overflow-hidden`}
          >
            <motion.div
              layoutId={`glow-${warranty.id}`}
              className={`absolute inset-0 rounded-xl bg-gradient-to-r ${gradientBorder} opacity-20 blur-3xl`}
            />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{warranty.productName}</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{warranty.customerName}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(warranty.status)}`}>
                  {warranty.status}
                </span>
              </div>
              <div className="text-sm space-y-1 mb-4">
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Purchase: <span className="font-medium">{new Date(warranty.purchaseDate).toLocaleDateString()}</span></p>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Expiry: <span className="font-medium">{new Date(warranty.expiryDate).toLocaleDateString()}</span></p>
              </div>
              {(warranty.status === 'active' || isExpiringSoon || isExpired) && (
                <div className="mt-4">
                  <div className="flex items-center mb-2 space-x-2">
                    {isExpired ? <XCircleIcon className="h-5 w-5 text-red-500" /> :
                     isExpiringSoon ? <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" /> :
                     <CheckCircleIcon className="h-5 w-5 text-green-500" />}
                    <span className="text-sm font-medium">
                      {isExpired ? 'Warranty Expired' : isExpiringSoon ? `Expires in ${daysLeft} days` : `${daysLeft} days left`}
                    </span>
                  </div>
                  {!isExpired && (
                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                      <motion.div
                        className={`h-2 rounded-full ${isExpiringSoon ? 'bg-yellow-400' : 'bg-green-400'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentRemaining}%` }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );

  // Enhanced Complaints UI
  const renderComplaints = () => (
    <motion.div key="complaints-content" variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {complaints.map((complaint) => (
        <motion.div
          key={complaint.id}
          variants={itemVariants}
          whileHover={{ scale: 1.03, rotate: 1 }}
          className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-xl shadow-2xl relative overflow-hidden p-6 border-t-4 border-transparent`}
        >
          <motion.div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 opacity-20 blur-2xl rounded-xl" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{complaint.issueArea}</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mt-1`}>{complaint.description}</p>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold animate-pulse ${getComplaintStatusColor(complaint.status)}`}>
                {complaint.status}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3 text-sm">
              <div className="flex items-center space-x-2"><UserIcon className="h-5 w-5 text-blue-400" /> <span>{complaint.customer}</span></div>
              <div className="flex items-center space-x-2"><WrenchScrewdriverIcon className="h-5 w-5 text-purple-400" /> <span>{complaint.assignedTechnician}</span></div>
              <div className="flex items-center space-x-2"><ClockIcon className="h-5 w-5 text-gray-400" /> <span>{new Date(complaint.createdAt).toLocaleDateString()}</span></div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`min-h-screen pt-16 pb-12 ${darkMode ? 'bg-gradient-to-b from-gray-900 to-indigo-900/40' : 'bg-gradient-to-b from-blue-50 to-white'}`}
    >
      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h1 className={`text-4xl font-extrabold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Warranty & <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Complaints</span>
          </h1>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>
            Track your warranty status and manage service complaints in style
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className={`flex space-x-1 p-1 rounded-full shadow-inner ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'text-white'
                      : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="bubble"
                      className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg`}
                      transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                    />
                  )}
                  <Icon className="h-5 w-5 mr-2 z-10" />
                  <span className="z-10">{tab.label}</span>
                  <span className="z-10 ml-2 px-2 py-0.5 rounded-full text-xs bg-white/30">{tab.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            {activeTab === 'warranties' ? renderWarranties() : renderComplaints()}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Warranty;
