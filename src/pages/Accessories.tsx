import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  CheckIcon,
  PlusIcon,
  MinusIcon,
  XMarkIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

// Mock data (UNCHANGED as requested)
const accessories = [
  {
    id: '1',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 1299,
    category: 'Peripherals',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
    inStock: true,
    quantity: 45
  },
  {
    id: '2',
    name: 'Laptop Charger',
    description: 'Universal 65W laptop charger with multiple tips',
    price: 2499,
    category: 'Chargers',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2SYyh6CFo3CRsd0xQ8zBrhwted7tOZjlNLQ&s',
    inStock: true,
    quantity: 32
  },
  {
    id: '3',
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    price: 3299,
    category: 'Adapters',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsRNHa00qL-Mwct-pFnVzftLCVouGhcRseFA&s',
    inStock: true,
    quantity: 28
  },
  {
    id: '4',
    name: 'Laptop Cooling Pad',
    description: 'RGB cooling pad with 5 fans and adjustable height',
    price: 1899,
    category: 'Cooling',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop',
    inStock: true,
    quantity: 19
  },
  {
    id: '5',
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches',
    price: 4599,
    category: 'Peripherals',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJcpSpK4OQ7W5IT-QttR6j0ATSzjgrUysjFg&s',
    inStock: true,
    quantity: 15
  },
  {
    id: '6',
    name: 'Laptop Stand',
    description: 'Aluminum adjustable laptop stand with cable management',
    price: 2199,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=400&h=300&fit=crop',
    inStock: true,
    quantity: 38
  },
  {
    id: '7',
    name: 'Webcam HD',
    description: '1080p HD webcam with auto-focus and noise cancellation',
    price: 3799,
    category: 'Peripherals',
    image: 'https://m.media-amazon.com/images/I/71Lcx3Y2HdL.jpg',
    inStock: false,
    quantity: 0
  },
  {
    id: '8',
    name: 'Laptop Bag',
    description: 'Water-resistant laptop bag with multiple compartments',
    price: 1599,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    inStock: true,
    quantity: 52
  },
  {
    id: '9',
    name: 'Headphones',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 1499,
    category: 'Peripherals',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShjTOuxKQ805mMlY2DHqKMFzhbU8mYL5jVOA&s',
    inStock: true,
    quantity: 45
  },
  {
    id: '10',
    name: 'Laptop Ram',
    description: 'Genuine replacement battery for various laptop models',
    price: 3499,
    category: 'Spare parts',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYVpIl3bUI4SOOa0UCvpWlI64mBxQbQQgrRw&s',
    inStock: true,
    quantity: 25
  },
  {
    id: '11',
    name: 'laptop Processor (CPU)',
    description: 'HD LCD screen replacement for 15.6" laptops',
    price: 8999,
    category: 'Spare parts',
    image: ' https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsH7qivNllOqSIeGuYBSQu-SzoTsQBiy2A2g&s',
    inStock: true,
    quantity: 12
  },
  {
    id: '12',
    name: 'Laptop SIM Card Slot (Some Models)',
    description: 'Cellular data support',
    price: 2199,
    category: 'Spare parts',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNY_6r6rViFLrR_MJ2qvxlJ9P6_r5-YhPFhQ&s',
    inStock: true,
    quantity: 18
  },
  {
    id: '13',
    name: 'Laptop HDD (Hard Disk Drive)',
    description: 'Laptop storage device',
    price: 2899,
    category: 'Spare parts',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTju0Ano0iaa8h3sYidW-qnuH6vnp9hPqvWPQ&s',
    inStock: true,
    quantity: 30
  },
  {
    id: '14',
    name: 'Laptop SSD',
    description: '512GB SSD for faster storage and improved performance',
    price: 5499,
    category: 'Spare parts',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop',
    inStock: true,
    quantity: 22
  },
  {
    id: '15',
    name: 'Laptop Hinges',
    description: 'Replacement hinges for smooth screen movement',
    price: 899,
    category: 'Spare parts',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjU09ZBBM0SoAdj7KiP2Qyvj_7uc803Jt2DQ&s',
    inStock: true,
    quantity: 40
  },
  {
    id: '16',
    name: 'Laptop Fan',
    description: 'Cooling fan replacement to prevent overheating',
    price: 1299,
    category: 'Spare parts',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDs6jqdxcwfooFNPDKDPG9WO6IbrTfI_RDQA&s',
    inStock: true,
    quantity: 35
  },
  {
    id: '17',
    name: 'Laptop Motherboard',
    description: 'Original motherboard for various laptop models',
    price: 12999,
    category: 'Spare parts',
    image: 'https://img-c.udemycdn.com/course/750x422/3418354_4e25_7.jpg',
    inStock: true,
    quantity: 8
  }
];

interface AccessoriesProps {
  darkMode: boolean;
}

// NEW: Subtle Aurora Background
const AuroraBackground: React.FC<{ darkMode: boolean }> = ({ darkMode }) => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-80">
    <motion.div
      animate={{
        x: ['-20%', '0%', '-20%'],
        y: ['-50%', '-30%', '-50%'],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="absolute top-0 left-0 w-1/2 h-full"
      style={{
        background: darkMode
          ? 'radial-gradient(circle at center, rgba(20, 184, 166, 0.2), transparent 60%)'
          : 'radial-gradient(circle at center, rgba(45, 212, 191, 0.2), transparent 70%)',
        filter: 'blur(100px)',
      }}
    />
    <motion.div
      animate={{
        x: ['30%', '50%', '30%'],
        y: ['20%', '40%', '20%'],
        scale: [1.1, 1, 1.1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 5,
      }}
      className="absolute bottom-0 right-0 w-1/2 h-full"
      style={{
        background: darkMode
          ? 'radial-gradient(circle at center, rgba(22, 163, 74, 0.15), transparent 60%)'
          : 'radial-gradient(circle at center, rgba(52, 211, 153, 0.15), transparent 70%)',
        filter: 'blur(100px)',
      }}
    />
  </div>
);

// UPDATED: 3D Geometric Shapes Background (New colors)
const GeometricShapesBackground: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute top-1/4 left-1/6 w-20 h-20 opacity-10"
        animate={{
          y: [0, -30, 0],
          rotateZ: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: `linear-gradient(45deg, ${darkMode ? '#0d9488' : '#14b8a6'}, ${darkMode ? '#0f766e' : '#2dd4bf'})`,
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', // Triangle
        }}
      />
      
      <motion.div
        className="absolute top-3/4 right-1/4 w-16 h-16 opacity-15"
        animate={{
          y: [0, 40, 0],
          rotateX: [0, 180, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        style={{
          background: `linear-gradient(45deg, ${darkMode ? '#0ea5e9' : '#38bdf8'}, ${darkMode ? '#0284c7' : '#7dd3fc'})`,
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
        }}
      />

      <motion.div
        className="absolute top-1/3 right-1/5 w-12 h-12 rounded-full opacity-20"
        animate={{
          x: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        style={{
          background: `radial-gradient(circle, ${darkMode ? '#16a34a' : '#22c55e'}, transparent)`,
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/3 w-14 h-14 rounded-full opacity-15"
        animate={{
          x: [0, -40, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        style={{
          background: `radial-gradient(circle, ${darkMode ? '#f59e0b' : '#facc15'}, transparent)`,
        }}
      />
    </div>
  );
};

const Accessories: React.FC<AccessoriesProps> = ({ darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState('name');
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const navigate = useNavigate();

  const categories = [...new Set(accessories.map(acc => acc.category))];

  // Helpers
  const formatRupee = (amount: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  const filteredAccessories = useMemo(() => {
    let filtered = accessories.filter(accessory => {
      const matchesSearch = !searchTerm ||
        accessory.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        accessory.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || accessory.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  // Cart logic with stock guard
  const addToCart = (accessoryId: string) => {
    const accessory = accessories.find(a => a.id === accessoryId);
    if (!accessory) return;
    setCart(prev => {
      const current = prev[accessoryId] || 0;
      if (!accessory.inStock || current >= accessory.quantity) {
        return prev;
      }
      return {
        ...prev,
        [accessoryId]: current + 1
      };
    });
  };

  const decrementCart = (accessoryId: string) => {
    setCart(prev => {
      const current = prev[accessoryId] || 0;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[accessoryId];
        return copy;
      }
      return {
        ...prev,
        [accessoryId]: current - 1
      };
    });
  };

  const removeFromCart = (accessoryId: string) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[accessoryId];
      return copy;
    });
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((total, [id, count]) => {
      const accessory = accessories.find(acc => acc.id === id);
      return total + (accessory ? accessory.price * count : 0);
    }, 0);
  };

  // UPDATED: Category icons and colors (New Palette)
  const categoryStyles: { [key: string]: { color: string; icon: string; gradient: string } } = {
    'Peripherals': { 
      color: 'from-cyan-500 to-teal-500', 
      icon: '🖱️',
      gradient: 'linear-gradient(135deg, #06b6d4, #14b8a6)'
    },
    'Chargers': { 
      color: 'from-green-500 to-emerald-600', 
      icon: '🔌',
      gradient: 'linear-gradient(135deg, #22c55e, #10b981)'
    },
    'Adapters': { 
      color: 'from-sky-500 to-blue-600', 
      icon: '🔗',
      gradient: 'linear-gradient(135deg, #0ea5e9, #2563eb)'
    },
    'Spare parts': { 
      color: 'from-amber-500 to-orange-600', 
      icon: '🔧',
      gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)'
    },
    'Cooling': { 
      color: 'from-blue-400 to-cyan-400', 
      icon: '❄️',
      gradient: 'linear-gradient(135deg, #60a5fa, #22d3ee)'
    },
    'Accessories': { 
      color: 'from-pink-500 to-rose-500', 
      icon: '💼',
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)'
    }
  };


  const openCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  // UNCHANGED: confirmCheckout function
  const confirmCheckout = () => {
    console.log('Pay button clicked - Starting checkout process');
    
    if (getTotalItems() === 0) {
      console.log('Cart is empty, cannot proceed');
      return;
    }

    const orderPayload = {
      items: Object.entries(cart).map(([id, qty]) => {
        const acc = accessories.find(a => a.id === id);
        if (!acc) return null;
        return {
          id: acc.id,
          name: acc.name,
          price: acc.price,
          qty,
          subtotal: acc.price * qty,
          image: acc.image
        };
      }).filter(Boolean),
      totalItems: getTotalItems(),
      totalPrice: getTotalPrice(),
      createdAt: Date.now()
    };

    console.log('Order payload created:', orderPayload);

    // Save to localStorage as backup
    try { 
      localStorage.setItem('pendingOrder', JSON.stringify(orderPayload)); 
      console.log('Order saved to localStorage');
    } catch (e) { 
      console.error('Error saving to localStorage:', e);
    }

    // Close modal first
    setIsCheckoutOpen(false);
    
    // Then navigate after a small delay to ensure modal is closed
    setTimeout(() => {
      console.log('Navigating to payment page...');
      navigate('/payment', { 
        state: { 
          order: orderPayload 
        } 
      });
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className={`min-h-screen pt-14 pb-12 relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900' : 'bg-gradient-to-br from-cyan-50 via-white to-emerald-50'}`}
    >
      {/* NEW Backgrounds */}
      <AuroraBackground darkMode={darkMode} />
      <GeometricShapesBackground darkMode={darkMode} />

      {/* FIX 1: Added 'overflow-hidden' to this div. */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{
            background: 'linear-gradient(135deg, #14b8a6, #06b6d4)'
          }}
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{
            background: 'linear-gradient(135deg, #f59e0b, #22c55e)'
          }}
        />
      </div>

      {/* FIX 2: Floating Cart Button moved here, z-index set to 40 */}
      <motion.button
        onClick={openCheckout}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-24 right-4 sm:right-6 z-40 inline-flex items-center gap-3 px-4 py-3 sm:px-6 rounded-2xl shadow-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold backdrop-blur-sm border border-white/20"
      >
        <ShoppingCartIcon className="h-5 w-5" />
        <span className="hidden sm:inline">Cart</span>
        {getTotalItems() > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center justify-center text-xs font-bold px-2 py-1 rounded-full bg-white text-cyan-600 shadow-lg"
          >
            {getTotalItems()}
          </motion.span>
        )}
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* UPDATED Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-center mb-12 relative overflow-hidden rounded-3xl p-8 md:p-12 backdrop-blur-sm border ${
            darkMode 
              ? 'bg-slate-900/70 border-gray-700 shadow-2xl' 
              : 'bg-white/80 border-white/20 shadow-xl'
          }`}
        >
          {/* Animated background elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-30"
            style={{ background: 'linear-gradient(135deg,#0d9488,#06b6d4)' }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full blur-3xl opacity-30"
            style={{ background: 'linear-gradient(135deg,#16a34a,#f59e0b)' }}
          />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-semibold"
            >
              <SparklesIcon className="h-4 w-4" />
              Elevate Your Setup
            </motion.div>

            <h1 className={`text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-600`}>
              Accessories & Spare Parts
            </h1>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              Find the perfect parts to upgrade, repair, or enhance your laptop.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8">
              {[
                { value: '17+', label: 'Products' },
                { value: '24/7', label: 'Support' },
                { value: 'Fast', label: 'Shipping' },
                { value: '1Y', label: 'Warranty' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className={`text-center p-3 sm:p-4 rounded-2xl backdrop-blur-sm border ${
                    darkMode ? 'bg-slate-800/50 border-gray-600' : 'bg-white/50 border-gray-200'
                  }`}
                >
                  <div className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-500">
                    {stat.value}
                  </div>
                  <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* UPDATED Filters and Summary */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`flex-1 rounded-2xl p-4 sm:p-6 backdrop-blur-sm border ${
              darkMode ? 'bg-slate-900/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            {/* UPDATED Filter Controls (Category Select Removed) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Search */}
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  placeholder="Search accessories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm ${
                    darkMode 
                      ? 'bg-slate-800/50 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>

              {/* Sort */}
              <motion.select
                whileFocus={{ scale: 1.02 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm ${
                  darkMode 
                    ? 'bg-slate-800/50 border-gray-600 text-white' 
                    : 'bg-white/50 border-gray-200 text-gray-900'
                }`}
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </motion.select>
            </div>
            
            {/* NEW: Category Tabs integrated into filter block */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              <motion.button
                onClick={() => setSelectedCategory('')}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === '' 
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg' 
                    : darkMode 
                      ? 'bg-slate-800 text-gray-300 hover:bg-slate-700 shadow-md' 
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                🌟 All
              </motion.button>

              {categories.map((category, i) => {
                const style = categoryStyles[category] || { color: 'from-gray-500 to-gray-600', icon: '📦' };
                return (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm font-semibold transition-all ${
                      selectedCategory === category 
                        ? `bg-gradient-to-r ${style.color} text-white shadow-lg` 
                        : darkMode 
                          ? 'bg-slate-800 text-gray-300 hover:bg-slate-700 shadow-md' 
                          : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                    }`}
                  >
                    <span className="mr-1 sm:mr-2">{style.icon}</span>
                    {category}
                  </motion.button>
                );
              })}
            </div>
            
          </motion.div>

          {/* UPDATED Summary Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`w-full lg:w-80 rounded-2xl p-6 backdrop-blur-sm border ${
              darkMode ? 'bg-slate-900/70 border-gray-700 shadow-2xl' : 'bg-white/80 border-white/20 shadow-xl'
            }`}
          >
            <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Cart Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Items in Cart</div>
                <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {getTotalItems()}
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Total Amount</div>
                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-500">
                  {formatRupee(getTotalPrice())}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <motion.button
                  onClick={openCheckout}
                  disabled={getTotalItems() === 0}
                  whileHover={getTotalItems() > 0 ? { scale: 1.02, y: -1 } : {}}
                  whileTap={getTotalItems() > 0 ? { scale: 0.98 } : {}}
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                    getTotalItems() === 0
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg hover:shadow-xl'
                  }`}
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  Checkout
                </motion.button>

                <motion.button
                  onClick={() => setCart({})}
                  disabled={getTotalItems() === 0}
                  whileHover={getTotalItems() > 0 ? { scale: 1.05 } : {}}
                  whileTap={getTotalItems() > 0 ? { scale: 0.95 } : {}}
                  className={`px-4 py-3 rounded-xl border font-semibold ${
                    getTotalItems() === 0 
                      ? 'text-gray-400 border-gray-200 cursor-not-allowed' 
                      : darkMode 
                        ? 'text-white border-gray-600 hover:bg-slate-800' 
                        : 'text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Clear
                </motion.button>
              </div>
              <p className={`text-xs text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Secure checkout • Free shipping over ₹1999
              </p>
            </div>
          </motion.div>
        </div>

        {/* UPDATED Product Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredAccessories.map((accessory, index) => (
            <motion.div
              key={accessory.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative rounded-3xl overflow-hidden backdrop-blur-sm border ${
                darkMode ? 'bg-slate-900/70 border-gray-700' : 'bg-white/80 border-white/20'
              } shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col`}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={accessory.image}
                  alt={accessory.name}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                
                {/* Stock Badge */}
                <div className="absolute top-3 right-3 z-20">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
                    accessory.inStock 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {accessory.inStock ? `${accessory.quantity} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>

              {/* UPDATED Product Info (new layout) */}
              <div className="p-5 flex flex-col flex-1">
                {/* Category Badge */}
                <span className={`px-3 py-1 mb-2 rounded-full text-xs font-bold self-start ${
                  darkMode ? 'bg-slate-700 text-cyan-300' : 'bg-cyan-100 text-cyan-700'
                }`}>
                  {accessory.category}
                </span>

                <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {accessory.name}
                </h3>
                
                <p className={`text-sm mb-4 line-clamp-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {accessory.description}
                </p>

                {/* Spacer to push price/button to bottom */}
                <div className="flex-grow" />

                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-500 mb-4">
                  {formatRupee(accessory.price)}
                </div>

                {/* NEW: Enhanced Action Buttons with +/- functionality */}
                <div className="flex gap-2">
                  {!cart[accessory.id] ? (
                    <motion.button
                      layout
                      onClick={() => addToCart(accessory.id)}
                      disabled={!accessory.inStock}
                      whileHover={accessory.inStock ? { scale: 1.02, y: -1 } : {}}
                      whileTap={accessory.inStock ? { scale: 0.98 } : {}}
                      className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all ${
                        accessory.inStock 
                          ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg hover:shadow-xl' 
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCartIcon className="h-5 w-5" />
                      {accessory.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </motion.button>
                  ) : (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className={`flex-1 inline-flex items-center justify-between gap-2 rounded-xl border px-3 py-2 backdrop-blur-sm ${
                        darkMode ? 'border-gray-600 bg-slate-800/50' : 'border-gray-200 bg-white/50'
                      }`}
                    >
                      <motion.button 
                        onClick={() => decrementCart(accessory.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-1 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
                      >
                        <MinusIcon className="h-4 w-4" />
                      </motion.button>
                      <span className="w-6 text-center font-bold text-lg">{cart[accessory.id]}</span>
                      <motion.button 
                        onClick={() => addToCart(accessory.id)}
                        disabled={cart[accessory.id] >= accessory.quantity}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-1 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} ${cart[accessory.id] >= accessory.quantity ? 'opacity-30 cursor-not-allowed' : ''}`}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced No Results State */}
        {filteredAccessories.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              No accessories found
            </h3>
            <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Try adjusting your search or filter criteria
            </p>
            <motion.button
              onClick={() => { setSearchTerm(''); setSelectedCategory(''); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold shadow-lg"
            >
              Clear All Filters
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* UPDATED Checkout Modal - NEW EMPTY STATE ADDED                     */}
      {/* ==================================================================== */}
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeCheckout}
          />
          
          {/* Modal Panel */}
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, type: "spring" }}
            className={`relative w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border ${
              darkMode ? 'bg-slate-900/90 border-gray-700' : 'bg-white/95 border-white/20'
            }`}
          >
            {/* Modal Header */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Checkout Summary
                  </h2>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review your items before payment
                  </p>
                </div>
                <motion.button
                  onClick={closeCheckout}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <XMarkIcon className={`h-6 w-6 ${darkMode ? 'text-gray-200' : 'text-gray-600'}`} />
                </motion.button>
              </div>

              {/* === NEW CONDITIONAL WRAPPER === */}
              {getTotalItems() === 0 ? (
                // *** NEW EMPTY STATE ***
                <div className="text-center py-12 px-6">
                  <div className={`mb-6 ${darkMode ? 'text-cyan-500' : 'text-cyan-600'}`}>
                    <ShoppingCartIcon className="h-20 w-20 mx-auto" />
                  </div>
                  <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Your Cart is Empty
                  </h3>
                  <p className={`text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Looks like you haven't added any accessories yet.
                  </p>
                  <motion.button
                    onClick={closeCheckout}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold shadow-lg"
                  >
                    Continue Shopping
                  </motion.button>
                </div>
              ) : (
                // *** EXISTING POPULATED STATE (Item List + Footer) ***
                <>
                  {/* Scrollable Item List */}
                  <div className="max-h-80 overflow-auto pr-2 space-y-4">
                    {Object.entries(cart).map(([id, count]) => {
                      const acc = accessories.find(a => a.id === id)!;
                      return (
                        <motion.div
                          key={id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`p-4 rounded-2xl border backdrop-blur-sm ${
                            darkMode ? 'bg-slate-800/50 border-gray-600' : 'bg-white/50 border-gray-200'
                          }`}
                        >
                          {/* Top Row: Info + Remove Button */}
                          <div className="flex items-start justify-between gap-4">
                            {/* Left: Image + Info */}
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                              <img 
                                src={acc.image} 
                                alt={acc.name} 
                                className="w-16 h-16 object-cover rounded-xl shadow-md flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className={`font-bold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                  {acc.name}
                                </div>
                                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {count} × {formatRupee(acc.price)}
                                </div>
                              </div>
                            </div>
                            {/* Right: Remove Button */}
                            <motion.button 
                              onClick={() => removeFromCart(id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-1 rounded-lg hover:bg-red-500/10 text-red-500 flex-shrink-0"
                            >
                              <XMarkIcon className="h-5 w-5" />
                            </motion.button>
                          </div>

                          {/* Bottom Row: Controls + Total Price */}
                          <div className="flex items-center justify-between mt-4">
                            {/* Left: +/- Controls */}
                            <div className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-1 ${
                              darkMode ? 'border-gray-600 bg-slate-800/50' : 'border-gray-200 bg-white/50'
                            }`}>
                              <motion.button 
                                onClick={() => decrementCart(id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`p-1 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
                              >
                                <MinusIcon className="h-4 w-4" />
                              </motion.button>
                              <span className="w-6 text-center font-bold text-sm">{count}</span>
                              <motion.button 
                                onClick={() => addToCart(id)}
                                disabled={count >= acc.quantity}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`p-1 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} ${count >= acc.quantity ? 'opacity-30 cursor-not-allowed' : ''}`}
                              >
                                <PlusIcon className="h-4 w-4" />
                              </motion.button>
                            </div>
                            {/* Right: Total Price */}
                            <div className="text-right">
                              <div className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-500">
                                {formatRupee(acc.price * count)}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Modal Footer */}
                  <div className="mt-6 border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Total Amount
                      </div>
                      <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-teal-500">
                        {formatRupee(getTotalPrice())}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <motion.button
                        onClick={() => { setCart({}); setIsCheckoutOpen(false); }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-6 py-3 rounded-xl font-semibold border ${
                          darkMode 
                            ? 'border-gray-600 text-white hover:bg-slate-800' 
                            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Clear Cart
                      </motion.button>

                      <motion.button
                        onClick={confirmCheckout}
                        disabled={getTotalItems() === 0}
                        whileHover={getTotalItems() > 0 ? { scale: 1.05, y: -1 } : {}}
                        whileTap={getTotalItems() > 0 ? { scale: 0.95 } : {}}
                        className={`px-8 py-3 rounded-xl font-bold shadow-lg transition-all ${
                          getTotalItems() === 0 
                            ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-xl'
                        }`}
                      >
                        {`Pay ${formatRupee(getTotalPrice())}`}
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
              {/* === END OF CONDITIONAL WRAPPER === */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};


export default Accessories;

