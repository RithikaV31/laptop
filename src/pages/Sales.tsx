import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DevicePhoneMobileIcon,
  CpuChipIcon,
  CurrencyDollarIcon,
  UserIcon,
  EnvelopeIcon,
  CheckBadgeIcon,
  StarIcon,
  SparklesIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";

interface SalesFormProps {
  darkMode?: boolean;
}

// Brand-specific processor configurations with features
const brandProcessors: { [key: string]: {
  processors: string[];
  features: string[];
  description: string;
} } = {
  Dell: {
    processors: ["Intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7"],
    features: ["Premium Build", "Business Security", "Long Battery", "Dell Support"],
    description: "Professional laptops with enterprise features"
  },
  HP: {
    processors: ["Intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7", "AMD Ryzen 9"],
    features: ["Sleek Design", "Fast Charge", "B&O Audio", "HP Privacy"],
    description: "Innovative laptops with premium features"
  },
  Lenovo: {
    processors: ["Intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7"],
    features: ["Durable Build", "Great Keyboard", "Versatile", "Rapid Charge"],
    description: "Durable laptops with excellent keyboards"
  },
  Asus: {
    processors: ["Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 7", "AMD Ryzen 9"],
    features: ["Gaming Design", "Good Cooling", "High Refresh", "RGB Lighting"],
    description: "High-performance gaming laptops"
  },
  Apple: {
    processors: ["Apple M1", "Apple M2", "Apple M3"],
    features: ["Premium Build", "Retina Display", "macOS Ecosystem", "Industry-leading Battery"],
    description: "Premium laptops with seamless ecosystem"
  },
  Acer: {
    processors: ["Intel Core i3", "Intel Core i5", "Intel Core i7", "AMD Ryzen 5", "AMD Ryzen 7"],
    features: ["Good Value", "Solid Performance", "Various Sizes", "Eye Care"],
    description: "Affordable laptops with great value"
  }
};

// Processor-specific features
const processorFeatures: { [key: string]: { features: string[]; performance: string } } = {
  "Intel Core i3": {
    features: ["Dual-core", "Basic Tasks", "Energy Efficient", "UHD Graphics"],
    performance: "Entry-level for everyday computing"
  },
  "Intel Core i5": {
    features: ["Quad-core", "Productivity", "Iris Xe Graphics", "Turbo Boost"],
    performance: "Balanced for productivity"
  },
  "Intel Core i7": {
    features: ["High Performance", "Gaming & Editing", "Iris Xe Graphics", "Turbo Boost"],
    performance: "High performance for demanding apps"
  },
  "Intel Core i9": {
    features: ["Extreme Performance", "Professional", "Best Graphics", "AI Optimization"],
    performance: "Professional for intensive workloads"
  },
  "AMD Ryzen 5": {
    features: ["6-core", "Multitasking", "Radeon Graphics", "Precision Boost"],
    performance: "Excellent multitasking"
  },
  "AMD Ryzen 7": {
    features: ["8-core", "Content Creation", "Radeon Graphics", "StoreMI"],
    performance: "Powerful for content creation"
  },
  "AMD Ryzen 9": {
    features: ["12-core", "Professional", "Premium Graphics", "Advanced Security"],
    performance: "Professional performance"
  },
  "Apple M1": {
    features: ["8-core CPU", "Unified Memory", "Neural Engine", "Power Efficient"],
    performance: "Revolutionary performance"
  },
  "Apple M2": {
    features: ["Enhanced CPU", "10-core GPU", "Neural Engine", "ProRes Acceleration"],
    performance: "Enhanced performance"
  },
  "Apple M3": {
    features: ["Advanced CPU", "16-core GPU", "Ray Tracing", "Dynamic Caching"],
    performance: "Cutting-edge performance"
  }
};

const SalesForm: React.FC<SalesFormProps> = ({ darkMode = false }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    processor: "",
    ram: "",
    Category: "",
    color: "",
    minBudget: "",
    maxBudget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [filteredProcessors, setFilteredProcessors] = useState<string[]>([]);
  const [brandFeatures, setBrandFeatures] = useState<string[]>([]);
  const [processorSpecificFeatures, setProcessorSpecificFeatures] = useState<string[]>([]);
  const [brandDescription, setBrandDescription] = useState("");
  const [processorPerformance, setProcessorPerformance] = useState("");

  // Update processors and features when brand changes
  useEffect(() => {
    if (formData.brand && brandProcessors[formData.brand]) {
      const brandConfig = brandProcessors[formData.brand];
      setFilteredProcessors(brandConfig.processors);
      setBrandFeatures(brandConfig.features);
      setBrandDescription(brandConfig.description);
      setFormData(prev => ({ ...prev, processor: "" }));
      setProcessorSpecificFeatures([]);
      setProcessorPerformance("");
    } else {
      setFilteredProcessors([]);
      setBrandFeatures([]);
      setBrandDescription("");
      setProcessorSpecificFeatures([]);
      setProcessorPerformance("");
    }
  }, [formData.brand]);

  // Update processor-specific features when processor changes
  useEffect(() => {
    if (formData.processor && processorFeatures[formData.processor]) {
      const processorConfig = processorFeatures[formData.processor];
      setProcessorSpecificFeatures(processorConfig.features);
      setProcessorPerformance(processorConfig.performance);
    } else {
      setProcessorSpecificFeatures([]);
      setProcessorPerformance("");
    }
  }, [formData.processor]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Clear the specific error when the user starts typing/selecting
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    if (name === "brand") {
      setFormData(prev => ({ ...prev, [name]: value, processor: "" }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (step === 1) {
      if (!formData.name.trim()) { newErrors.name = "Full Name is required."; isValid = false; }
      if (!formData.email.trim()) {
        newErrors.email = "Email is required."; isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Invalid email format."; isValid = false;
      }
    } else if (step === 2) {
      if (!formData.brand) { newErrors.brand = "Brand is required."; isValid = false; }
      if (!formData.processor) { newErrors.processor = "Processor is required."; isValid = false; }
      if (!formData.ram) { newErrors.ram = "RAM is required."; isValid = false; }
      if (!formData.Category) { newErrors.Category = "Category is required."; isValid = false; }
      if (!formData.color) { newErrors.color = "Color is required."; isValid = false; }
    } else if (step === 3) {
      const min = parseFloat(formData.minBudget);
      const max = parseFloat(formData.maxBudget);

      if (!formData.minBudget || isNaN(min) || min < 0) { newErrors.minBudget = "Valid minimum budget (₹) is required."; isValid = false; }
      if (!formData.maxBudget || isNaN(max) || max < 0) { newErrors.maxBudget = "Valid maximum budget (₹) is required."; isValid = false; }
      if (isValid && min > max) {
        newErrors.minBudget = "Min budget must be less than Max budget.";
        newErrors.maxBudget = "Max budget must be greater than Min budget.";
        isValid = false;
      }
    }

    // Merge new errors with existing ones, overwriting or adding as needed.
    setErrors(prev => ({ ...prev, ...newErrors }));
    return isValid;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      // Clear errors from previous steps before moving on
      setErrors({});
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      // Final submission logic
      console.log("Submitting form data:", formData);
      setSubmitted(true);
    }
  };

  const steps = [
    { number: 1, title: "Personal Info", icon: UserIcon },
    { number: 2, title: "Configuration", icon: CpuChipIcon },
    { number: 3, title: "Budget", icon: CurrencyDollarIcon },
  ];

  const resetForm = () => {
    setSubmitted(false);
    setCurrentStep(1);
    setFormData({
      name: "",
      email: "",
      brand: "",
      processor: "",
      ram: "",
      Category: "",
      color: "",
      minBudget: "",
      maxBudget: "",
    });
    setErrors({});
  };

  // Framer Motion variants for step transition
  const stepVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
  };
  
  // Custom Input Field Component for DRYness and consistent styling
  const FormInput: React.FC<{
      name: keyof typeof formData;
      placeholder: string;
      icon: React.ElementType;
      type?: string;
      required?: boolean;
      options?: string[];
      disabled?: boolean;
    }> = ({ name, placeholder, icon: Icon, type = "text", required = true, options, disabled = false }) => (
    <div className="relative">
      <Icon className={`absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors ${
        darkMode ? "text-gray-400" : "text-gray-500"
      }`} />
      
      {options ? (
        <select
          name={name}
          value={formData[name]}
          onChange={handleChange}
          required={required}
          disabled={disabled}
          className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 shadow-sm appearance-none cursor-pointer focus:ring-4 focus:ring-opacity-40 focus:outline-none transition-all duration-300 ${
            darkMode 
              ? `bg-gray-700 border-gray-600 text-white focus:ring-purple-500 ${errors[name] ? 'border-red-500' : 'focus:border-purple-500'}` 
              : `bg-white border-gray-300 text-gray-900 focus:ring-blue-500 ${errors[name] ? 'border-red-500' : 'focus:border-blue-500'}`
          } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          <option value="">{placeholder}</option>
          {options.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          value={formData[name]}
          onChange={handleChange}
          min={type === 'number' ? "0" : undefined}
          className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 shadow-sm focus:ring-4 focus:ring-opacity-40 focus:outline-none transition-all duration-300 ${
            darkMode 
              ? `bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-purple-500 ${errors[name] ? 'border-red-500' : 'focus:border-purple-500'}` 
              : `bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 ${errors[name] ? 'border-red-500' : 'focus:border-blue-500'}`
          }`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1 ml-4 font-medium flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 inline" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          {errors[name]}
        </p>
      )}
    </div>
  );


  return (
    <div className={`min-h-screen flex items-start lg:items-center justify-center px-4 py-4 relative overflow-hidden ${
  darkMode 
    ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" 
    : "bg-gradient-to-br from-gray-100 via-blue-50 to-gray-100"
}`}>     
      {/* Background Shapes */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <motion.div
          className="absolute top-1/4 left-1/4 h-48 w-48 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-48 w-48 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`relative backdrop-blur-md ${
  darkMode ? "bg-gray-800/95" : "bg-white/95"
} rounded-3xl shadow-2xl w-full max-w-5xl border ${
  darkMode ? "border-purple-500/30" : "border-blue-200/50"
} overflow-hidden mt-8 lg:mt-0 mb-0`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">
              
              {/* Form Section - 3/5 width on large screens */}
              <div className="lg:col-span-3 p-6 sm:p-8">
                {/* Header */}
                <div className="text-center space-y-1 mb-6">
                
                </div>

                {/* Progress Steps */}
                <div className="flex justify-between items-center mb-8 max-w-md mx-auto">
                  {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center w-full">
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className={`flex items-center justify-center w-10 h-10 rounded-full border-4 ${
                            currentStep >= step.number
                              ? "bg-blue-500 border-white/50 text-white shadow-md"
                              : `${darkMode ? "border-gray-600 bg-gray-700" : "border-gray-300 bg-gray-100"} text-gray-400`
                          } transition-all duration-500`}
                        >
                          <step.icon className="h-5 w-5" />
                        </motion.div>
                        <span className={`text-xs mt-1 font-semibold ${
                          currentStep >= step.number ? "text-blue-500" : darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>{step.title}</span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`flex-1 h-1 mx-2 transition-all duration-500 ${
                          currentStep > step.number
                            ? darkMode ? "bg-purple-600" : "bg-blue-500"
                            : darkMode ? "bg-gray-700" : "bg-gray-300"
                        }`} />
                      )}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <AnimatePresence mode="wait">
                    {/* STEP 1: Personal Info */}
                    {currentStep === 1 && (
                      <motion.div key="step1" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                        <FormInput name="name" placeholder="Your Full Name" icon={UserIcon} />
                        <FormInput name="email" placeholder="Email Address" icon={EnvelopeIcon} type="email" />
                      </motion.div>
                    )}

                    {/* STEP 2: Specifications */}
                    {currentStep === 2 && (
                      <motion.div key="step2" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <FormInput 
                            name="brand" 
                            placeholder="Select Brand *" 
                            icon={ComputerDesktopIcon} 
                            options={Object.keys(brandProcessors)} 
                          />
                          <FormInput 
                            name="processor" 
                            placeholder={formData.brand ? `Select ${formData.brand} Processor *` : 'Select Brand First *'}
                            icon={CpuChipIcon} 
                            options={filteredProcessors} 
                            disabled={!formData.brand}
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          <FormInput 
                            name="ram" 
                            placeholder="Select RAM *" 
                            icon={CpuChipIcon} 
                            options={["8GB", "16GB", "32GB", "64GB"]}
                          />
                          <FormInput 
                            name="Category" 
                            placeholder="Select Category *" 
                            icon={StarIcon} 
                            options={["Gaming", "Student", "Business", "Editing", "Everyday", "Touchscreen"]}
                          />
                          <FormInput 
                            name="color" 
                            placeholder="Select Color *" 
                            icon={SparklesIcon} 
                            options={["Black", "Silver", "Space Gray", "White", "Blue", "Red", "Custom"]}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Budget */}
                    {currentStep === 3 && (
                      <motion.div key="step3" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <FormInput 
                            name="minBudget" 
                            placeholder="Min Budget (₹) *" 
                            icon={CurrencyDollarIcon} 
                            type="number"
                          />
                          <FormInput 
                            name="maxBudget" 
                            placeholder="Max Budget (₹) *" 
                            icon={CurrencyDollarIcon} 
                            type="number"
                          />
                        </div>
                        <div className={`p-4 rounded-xl text-sm ${
                          darkMode ? 'bg-gray-700 text-gray-300 border border-purple-500/20' : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}>
                          💡 Please provide your budget range in **Indian Rupees (₹)**.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6">
                    <motion.button
                      type="button"
                      onClick={handlePrevStep}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                        currentStep === 1
                          ? "invisible"
                          : darkMode
                          ? "bg-gray-700 text-white hover:bg-gray-600 shadow-md"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300 shadow-md"
                      }`}
                    >
                      Back
                    </motion.button>

                    {currentStep < 3 ? (
                      <motion.button
                        type="button"
                        onClick={handleNextStep}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/50 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-green-500/50 hover:from-green-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={Object.keys(errors).length > 0}
                      >
                        Submit Requirements
                      </motion.button>
                    )}
                  </div>
                </form>
              </div>

              {/* Summary/Features Section - 2/5 width on large screens */}
              <div className={`lg:col-span-2 p-6 sm:p-10 ${
                darkMode ? "bg-gray-900/50" : "bg-blue-100/50"
              } border-l ${darkMode ? "border-gray-700" : "border-blue-100"} hidden lg:block`}>
                <div className="sticky top-10 space-y-6">
                  <h3 className={`text-2xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  } mb-4`}>
                    Configuration Overview
                  </h3>
                  
                  {/* Brand Summary */}
                  <motion.div
                    key={formData.brand || 'no-brand'}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`p-4 rounded-xl ${
                      darkMode ? "bg-gray-700/50 border border-purple-500/30" : "bg-purple-50 border border-purple-200"
                    } shadow-inner`}
                  >
                    <h4 className={`font-bold text-xl mb-2 ${
                      darkMode ? "text-purple-300" : "text-purple-700"
                    }`}>
                      {formData.brand || "Select Brand"}
                    </h4>
                    <p className={`text-sm mb-4 ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>
                      {brandDescription || "Choose a laptop brand to see their primary selling points and processor options."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {brandFeatures.map((feature, index) => (
                        <span key={index} className={`px-3 py-1 text-xs rounded-full font-semibold ${
                          darkMode ? "bg-purple-900 text-purple-200" : "bg-purple-200 text-purple-800"
                        }`}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Processor Summary */}
                  {formData.processor && (
                    <motion.div
                      key={formData.processor}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className={`p-4 rounded-xl ${
                        darkMode ? "bg-gray-700/50 border border-blue-500/30" : "bg-blue-50 border border-blue-200"
                      } shadow-inner`}
                    >
                      <h4 className={`font-bold text-xl mb-2 ${
                        darkMode ? "text-blue-300" : "text-blue-700"
                      }`}>
                        {formData.processor}
                      </h4>
                      <p className={`text-sm mb-4 ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}>
                        {processorPerformance}
                      </p>
                      <div className="space-y-1">
                        {processorSpecificFeatures.map((feature, index) => (
                          <div key={index} className="flex items-center">
                            <CheckBadgeIcon className={`h-4 w-4 mr-2 flex-shrink-0 ${
                              darkMode ? "text-blue-400" : "text-blue-500"
                            }`} />
                            <span className={`text-sm ${
                              darkMode ? "text-gray-300" : "text-gray-700"
                            }`}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          // Simple Success Page
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`p-8 rounded-3xl shadow-2xl max-w-lg w-full ${
              darkMode ? "bg-gray-800" : "bg-white"
            } border-4 ${darkMode ? "border-green-600/50" : "border-green-300"}`}
          >
            <div className="space-y-8">
              {/* Header */}
              <div className="text-center">
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
                >
                    <CheckBadgeIcon className="h-10 w-10 text-white" />
                </motion.div>
                <h2 className={`text-3xl font-extrabold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}>
                  Success! Requirements Submitted
                </h2 >
                <p className={`text-lg mt-2 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                  Thank you, **{formData.name || 'User'}**! We are now curating potential matches.
                </p>
              </div>

              {/* Requirements Summary */}
              <div className={`p-6 rounded-xl ${
                darkMode ? "bg-gray-700/70" : "bg-blue-50"
              } border border-dashed ${darkMode ? "border-gray-600" : "border-blue-200"}`}>
                <h3 className={`font-bold text-xl mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}>
                  Summary
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className={darkMode ? "text-gray-400" : "text-gray-600"}>Category / Brand</span>
                    <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{formData.Category || 'N/A'} - {formData.brand || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={darkMode ? "text-gray-400" : "text-gray-600"}>Processor / RAM</span>
                    <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{formData.processor || 'N/A'} / {formData.ram || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={darkMode ? "text-gray-400" : "text-gray-600"}>Budget Range</span>
                    <span className={`font-bold text-lg ${darkMode ? "text-purple-300" : "text-purple-700"}`}>
                      ₹{formData.minBudget || '0'} - ₹{formData.maxBudget || '0'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="text-center pt-4">
                <motion.button
                  onClick={resetForm}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-500/50 hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
                >
                  Start New Request
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SalesForm;
