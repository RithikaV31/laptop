import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  ComputerDesktopIcon,
  WrenchIcon, 
  ShieldCheckIcon, 
  CpuChipIcon 
} from '@heroicons/react/24/outline';

interface HighlightsProps {
  darkMode: boolean;
}

const Highlights: React.FC<HighlightsProps> = ({ darkMode }) => {
  const highlights = [
    {
      icon:  ComputerDesktopIcon,
      title: 'Premium Laptop Sales',
      description: 'Wide selection of top-brand laptops with competitive prices and warranties',
      color: 'from-blue-500 to-cyan-500',
      accentColor: 'blue'
    },
    {
      icon: WrenchIcon,
      title: 'Professional Services',
      description: 'Expert repair and maintenance services by certified technicians',
      color: 'from-emerald-500 to-teal-500',
      accentColor: 'emerald'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Quick Repairs',
      description: 'Fast and reliable repair services with quality parts and guaranteed work',
      color: 'from-violet-500 to-purple-500',
      accentColor: 'violet'
    },
    {
      icon: CpuChipIcon,
      title: 'Quality Accessories',
      description: 'Genuine accessories and spare parts for all laptop brands and models',
      color: 'from-orange-500 to-amber-500',
      accentColor: 'orange'
    }
  ];

  // optional refs if you want to scroll hovered card into view
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  return (
    <section className={`py-24 relative overflow-hidden ${darkMode ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-b from-gray-50 via-white to-gray-50'}`}>
      {/* Ambient background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${darkMode ? 'bg-blue-500/5' : 'bg-blue-500/5'} rounded-full blur-3xl`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${darkMode ? 'bg-purple-500/5' : 'bg-purple-500/5'} rounded-full blur-3xl`}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              darkMode 
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                : 'bg-blue-50 text-blue-600 border border-blue-200'
            }`}>
              Why Choose Us
            </span>
          </motion.div>
          <h2 className={`text-4xl sm:text-5xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
            Excellence in Every{' '}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Service
            </span>
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto leading-relaxed`}>
            From premium sales to expert repairs, we deliver comprehensive laptop solutions 
            with cutting-edge technology and unmatched customer care
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            // helper: create tailwind ring class using accentColor (may need safelist)
            const ringClass = `group-hover:ring-4 group-hover:ring-${highlight.accentColor}-200/60`;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative overflow-visible"
                onHoverStart={() => {
                  const el = cardRefs.current[index];
                  if (el && typeof el.scrollIntoView === 'function') {
                    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
                  }
                }}
              >
                {/* Main card */}
                <div
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`relative h-full rounded-3xl p-8 transition-all duration-500 ${darkMode ? 'bg-[rgba(255,255,255,0.02)] border border-gray-700/40' : 'bg-white/90 border border-gray-200 shadow-sm' } group-hover:shadow-2xl`}
                  style={{ zIndex: 10, willChange: 'transform' }}
                >
                  {/* Colored glow / soft background on hover */}
                  <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${highlight.color} blur-xl mix-blend-normal ${darkMode ? 'bg-opacity-8' : 'bg-opacity-06'}`} />

                  {/* Animated colored border (thin) */}
                  <div className={`absolute inset-0 rounded-3xl p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${highlight.color}`}>
                    <div className={`h-full w-full rounded-3xl ${darkMode ? 'bg-gray-900/60' : 'bg-white/90'}`}></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-20 flex flex-col h-full">
                    <div className="flex items-start gap-4">
                      {/* Icon container */}
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.35 }}
                        className={`relative flex-shrink-0 rounded-2xl p-3 ${darkMode ? 'bg-white/5' : 'bg-white'} shadow-lg`}
                        // make the icon block have a colored ring/glow on hover
                      >
                        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${highlight.color} blur-sm`}></div>

                        <div className={`relative rounded-lg p-2 bg-gradient-to-br ${highlight.color} text-white`}>
                          <Icon className="h-6 w-6" strokeWidth={1.5} />
                        </div>
                      </motion.div>

                      <div className="flex-1">
                        {/* Title -> becomes gradient text on hover */}
                        <h3 className={`text-xl font-bold mb-2 transition-all duration-400 ${darkMode ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${highlight.color}`}>
                          {highlight.title}
                        </h3>

                        {/* Description -> darkens on hover for contrast */}
                        <p className={`text-sm leading-relaxed transition-colors duration-300 ${darkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-800'}`}>
                          {highlight.description}
                        </p>
                      </div>
                    </div>

                    {/* Decorative corner & bottom accent */}
                    <div className="mt-auto relative">
                      <div className={`absolute top-4 right-4 w-12 h-12 opacity-10 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none`}>
                        <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} rounded-full blur-2xl`}></div>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className={`h-full bg-gradient-to-r ${highlight.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating particles (colored) */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className={`absolute top-1/4 left-1/4 w-2 h-2 bg-gradient-to-r ${highlight.color} rounded-full animate-pulse`}></div>
                  <div className={`absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-gradient-to-r ${highlight.color} rounded-full animate-pulse delay-100`}></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            Trusted by thousands of satisfied customers
          </p>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <motion.svg
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                viewport={{ once: true }}
                className="w-6 h-6 text-yellow-400 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </motion.svg>
            ))}
            <span className={`ml-2 text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              4.9/5.0 Rating
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Highlights;