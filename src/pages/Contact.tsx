import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  ChatBubbleLeftIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

interface ContactProps {
  darkMode: boolean;
}

// --- Animation Variants ---

// For sections/cards sliding in as they're scrolled into view
const cardSlideInVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      type: 'spring',
      stiffness: 100,
      damping: 20,
    },
  },
};

// For the top 4 info cards
const infoCardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, type: 'spring', stiffness: 100 } },
  // Enhanced hover effect for cards
  hover: {
    scale: 1.05,
    y: -5,
    boxShadow: '0 20px 30px rgba(0, 0, 0, 0.3)', // Stronger shadow lift
    transition: { type: 'spring', stiffness: 200, damping: 10 }
  }
};

// For the icon inside the info card
const iconVariants = {
  hover: {
    scale: 1.2,
    rotate: -15,
    transition: { type: 'spring', stiffness: 400, damping: 10 },
  },
  initial: {
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 400, damping: 10 },
  }
};

// For the "Before You Visit" tips
const tipVariants = {
  hover: {
    x: 5,
    transition: { type: 'spring', stiffness: 300, damping: 15 }
  },
  initial: {
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 15 }
  }
};

// Define variants for form animations
const formContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger animation for each child
    },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: { duration: 0.3 },
  },
};

const formItemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, type: 'spring', stiffness: 100 } },
};

// Social Media Icons data
const socialLinks = [
  {
    name: 'Twitter',
    href: '#',
    color: 'bg-blue-600 hover:bg-blue-700',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    color: 'bg-blue-800 hover:bg-blue-900',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#',
    color: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:via-red-600 hover:to-yellow-600',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.148 3.227-1.667 4.771-4.919 4.919-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.667-4.771 4.919 4.919.058-1.265.07-1.646.07-4.85zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zM12 7.838c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm6.406-1.678c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" />
      </svg>
    ),
  },
];

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call or form processing
    console.log('Form data submitted:', formData);
    setIsSubmitted(true);
    
    // Clear form and reset submission state after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: 'Visit Our Store',
      details: ['123 Tech Street', 'Digital City, DC 12345', 'United States'],
      color: 'text-blue-500',
      bg: 'bg-blue-100 dark:bg-blue-900/80 border-blue-200 dark:border-blue-800'
    },
    {
      icon: PhoneIcon,
      title: 'Call Us',
      details: ['+1 (555) 123-SHINE', '+1 (555) 123-7463', '24/7 Support Available'],
      color: 'text-green-500',
      bg: 'bg-green-100 dark:bg-green-900/80 border-green-200 dark:border-green-800'
    },
    {
      icon: EnvelopeIcon,
      title: 'Email Us',
      details: ['info@shinelaptops.com', 'support@shinelaptops.com', 'Quick Response Guaranteed'],
      color: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/80 border-purple-200 dark:border-purple-800'
    },
    {
      icon: ClockIcon,
      title: 'Working Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
      color: 'text-orange-500',
      bg: 'bg-orange-100 dark:bg-orange-900/80 border-orange-200 dark:border-orange-800'
    },
  ];

  const focusAnimation = {
    // Corrected focus animation for better visibility
    y: -2,
    boxShadow: `0 4px 10px -2px ${
      darkMode ? 'rgba(109, 40, 217, 0.5)' : 'rgba(59, 130, 246, 0.5)' // Use indigo/blue shadow on focus
    }`,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  };

  // --- Reusable UI components for cleanliness ---

  const InputField: React.FC<{ label: string, name: string, type: string, required?: boolean, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, name, type, required = false, placeholder, value, onChange }) => (
    <div>
      <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
        {label} {required && '*'}
      </label>
      <motion.input
        type={type}
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        whileFocus={focusAnimation}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
          darkMode
            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
        } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
        placeholder={placeholder}
      />
    </div>
  );

  const SelectField: React.FC<{ label: string, name: string, required?: boolean, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }> = ({ label, name, required = false, value, onChange }) => (
    <div>
      <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
        {label} {required && '*'}
      </label>
      <motion.select
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        whileFocus={focusAnimation}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
          darkMode
            ? 'bg-gray-700 border-gray-600 text-white'
            : 'bg-white border-gray-300 text-gray-900'
        } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
      >
        <option value="">Select a subject</option>
        <option value="laptop-sales">Laptop Sales Inquiry</option>
        <option value="repair-service">Repair Service</option>
        <option value="warranty-claim">Warranty Claim</option>
        <option value="technical-support">Technical Support</option>
        <option value="general-inquiry">General Inquiry</option>
        <option value="other">Other</option>
      </motion.select>
    </div>
  );

  const TextAreaField: React.FC<{ label: string, name: string, required?: boolean, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }> = ({ label, name, required = false, placeholder, value, onChange }) => (
    <div>
      <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
        {label} {required && '*'}
      </label>
      <motion.textarea
        name={name}
        required={required}
        rows={4} // Reduced rows for compactness
        value={value}
        onChange={onChange}
        whileFocus={focusAnimation}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
          darkMode
            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
        } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
        placeholder={placeholder}
      />
    </div>
  );


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen py-16 ${
        darkMode
          ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-900/50 text-gray-100'
          : 'bg-gradient-to-br from-white via-gray-50 to-blue-50 text-gray-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={cardSlideInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className={`text-4xl sm:text-5xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Get <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">in Touch</span>
          </h1>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Have questions about our laptops or services? We're here to help!
            Contact us through any of the methods below or visit our store.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          variants={formContainerVariants} // Use this to stagger the cards
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={index}
                variants={infoCardVariants} // Animate each card in
                whileHover="hover" // Stronger hover effect
                className={`
                  ${info.bg} rounded-xl shadow-lg p-6 text-center border transition-all duration-300
                  ${darkMode ? 'hover:border-indigo-500' : 'hover:border-blue-500 hover:shadow-2xl'}
                `}
              >
                <motion.div
                  variants={iconVariants} // Use icon variants
                  className={`inline-flex p-3 rounded-full ${
                    darkMode ? 'bg-gray-700/50' : 'bg-white shadow-md'
                  } mb-4 border border-transparent`}
                >
                  <Icon className={`h-6 w-6 ${info.color}`} />
                </motion.div>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={cardSlideInVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className={`
              ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 border-t-4 border-blue-500
            `}
          >
            <div className="flex items-center mb-6">
              <ChatBubbleLeftIcon className="h-6 w-6 text-blue-500 mr-3" />
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Send us a Message
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-12"
                >
                  <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    Message Sent!
                  </h3>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  variants={formContainerVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  onSubmit={handleSubmit}
                  className="space-y-4" // Reduced spacing
                >
                  <motion.div variants={formItemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField 
                      label="Full Name" 
                      name="name" 
                      type="text" 
                      required 
                      placeholder="Enter your full name" 
                      value={formData.name} 
                      onChange={handleChange} 
                    />
                    <InputField 
                      label="Email Address" 
                      name="email" 
                      type="email" 
                      required 
                      placeholder="Enter your email" 
                      value={formData.email} 
                      onChange={handleChange} 
                    />
                  </motion.div>

                  <motion.div variants={formItemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField 
                      label="Phone Number" 
                      name="phone" 
                      type="tel" 
                      placeholder="Enter your phone number" 
                      value={formData.phone} 
                      onChange={handleChange} 
                    />
                    <SelectField 
                      label="Subject" 
                      name="subject" 
                      required 
                      value={formData.subject} 
                      onChange={handleChange} 
                    />
                  </motion.div>

                  <motion.div variants={formItemVariants}>
                    <TextAreaField
                      label="Message"
                      name="message"
                      required
                      placeholder="Please describe your inquiry or issue in detail..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </motion.div>

                  <motion.button
                    variants={formItemVariants}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.01] font-medium shadow-md hover:shadow-lg"
                  >
                    Send Message
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Map and Additional Info */}
          <div className="space-y-6 lg:space-y-8">
            {/* Map */}
            <motion.div
              variants={cardSlideInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className={`${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } rounded-2xl shadow-xl overflow-hidden border-b-4 border-gray-400 dark:border-gray-600`}
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Our Location
                </h3>
              </div>
              <div className="h-64 sm:h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142283990802!2d-73.987853084593!3d40.7580019793269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1678888888888!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={`w-full h-full ${darkMode ? 'filter grayscale(0.8) invert(1) brightness(0.8) contrast(1.2)' : ''} transition-all duration-300`}
                ></iframe>
              </div>
            </motion.div>

            {/* Quick Tips */}
            <motion.div
              variants={cardSlideInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className={`${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } rounded-2xl shadow-xl p-6 border-b-4 border-green-500`}
            >
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                Before You Visit
              </h3>
              <div className="space-y-3">
                <motion.div variants={tipVariants} whileHover="hover" className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Bring your laptop and any accessories for service appointments
                  </p>
                </motion.div>
                <motion.div variants={tipVariants} whileHover="hover" className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Have your warranty information ready for faster service
                  </p>
                </motion.div>
                <motion.div variants={tipVariants} whileHover="hover" className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Book appointments online or call ahead to avoid waiting
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Social Media */}
            <motion.div
              variants={cardSlideInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className={`${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } rounded-2xl shadow-xl p-6 border-b-4 border-pink-500`}
            >
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                Follow Us
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    whileHover={{ y: -3, scale: 1.1, boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)' }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center justify-center w-10 h-10 text-white rounded-full transition-colors ${link.color}`}
                    aria-label={`Follow us on ${link.name}`}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;