import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import {
  Users,
  BarChart3,
  ClipboardList,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown,
  Search,
  Download,
  Filter,
  Pencil,
  Archive,
  Moon,
  Sun,
  Mail,
  Phone,
  Award,
  Activity,
  UserCheck,
  Zap,
  XCircle,
  User,
  Code,
  Menu
} from 'lucide-react';

// --- MOCK DATA AND INTERFACES (Internalized for Single-File Mandate) ---

interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  image: string;
  availability: boolean; // true = Available, false = Busy
}

interface Complaint {
  id: string;
  customer: string;
  issueArea: string;
  description: string;
  status: 'Pending' | 'Assigned' | 'Resolved';
  assignedTechnician: string | 'Unassigned';
  createdAt: string;
}

const initialEmployees: Employee[] = [
  { id: 'E001', name: 'John Smith', role: 'Sales Manager', email: 'john@shinelaptops.com', phone: '+1234567890', image: 'https://placehold.co/150x150/1d4ed8/ffffff?text=JS', availability: true },
  { id: 'E002', name: 'Sarah Johnson', role: 'Technician', email: 'sarah@shinelaptops.com', phone: '+1234567891', image: 'https://placehold.co/150x150/f59e0b/ffffff?text=SJ', availability: true },
  { id: 'E003', name: 'Mike Davis', role: 'Customer Support', email: 'mike@shinelaptops.com', phone: '+1234567892', image: 'https://placehold.co/150x150/10b981/ffffff?text=MD', availability: false },
  { id: 'E004', name: 'Emily Brown', role: 'Technician', email: 'emily@shinelaptops.com', phone: '+1234567893', image: 'https://placehold.co/150x150/9333ea/ffffff?text=EB', availability: true },
];

const initialComplaints: Complaint[] = [
  { id: 'C001', customer: 'Alice Cooper', issueArea: 'Hardware', description: 'Screen flickering issue', status: 'Pending', assignedTechnician: 'Unassigned', createdAt: '2024-01-15' },
  { id: 'C002', customer: 'Bob Wilson', issueArea: 'Software', description: 'OS installation needed', status: 'Assigned', assignedTechnician: 'Sarah Johnson', createdAt: '2024-01-14' },
  { id: 'C003', customer: 'Carol White', issueArea: 'Hardware', description: 'Battery replacement', status: 'Resolved', assignedTechnician: 'Emily Brown', createdAt: '2024-01-13' },
  { id: 'C004', customer: 'David Lee', issueArea: 'Software', description: 'Virus removal', status: 'Assigned', assignedTechnician: 'Sarah Johnson', createdAt: '2024-01-12' },
  { id: 'C005', customer: 'Eve Miller', issueArea: 'Network', description: 'Wi-Fi randomly disconnects', status: 'Pending', assignedTechnician: 'Unassigned', createdAt: '2024-01-11' },
];

const salesData = [
  { month: 'Jan', sales: 120, services: 80, revenue: 45000 },
  { month: 'Feb', sales: 145, services: 95, revenue: 52000 },
  { month: 'Mar', sales: 180, services: 110, revenue: 68000 },
  { month: 'Apr', sales: 165, services: 102, revenue: 61000 },
  { month: 'May', sales: 195, services: 125, revenue: 75000 },
  { month: 'Jun', sales: 210, services: 140, revenue: 82000 }
];

const performanceData = [
  { day: 'Mon', performance: 85 },
  { day: 'Tue', performance: 92 },
  { day: 'Wed', performance: 78 },
  { day: 'Thu', performance: 95 },
  { day: 'Fri', performance: 88 },
  { day: 'Sat', performance: 82 },
  { day: 'Sun', performance: 90 }
];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

// --- ADMIN COMPONENT ---

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for Complaint Management
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [originalComplaint, setOriginalComplaint] = useState<Complaint | null>(null); 
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [onlyAvailableTechs] = useState(false);
  const [selectedTechnicianFilter, setSelectedTechnicianFilter] = useState<'All' | 'Unassigned' | string>('All');


  // Derived stats and data
  const complaintsData = useMemo(() => [
    { name: 'Pending', value: complaints.filter(c => c.status === 'Pending').length, color: '#f59e0b' },
    { name: 'Assigned', value: complaints.filter(c => c.status === 'Assigned').length, color: '#6366f1' },
    { name: 'Resolved', value: complaints.filter(c => c.status === 'Resolved').length, color: '#10b981' }
  ], [complaints]);

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'employees', name: 'Employees', icon: Users },
    { id: 'complaints', name: 'Complaints', icon: ClipboardList },
  ];

  const stats = useMemo(() => [
    {
      name: 'Total Employees',
      value: initialEmployees.length,
      change: '+2',
      changeType: 'increase',
      icon: Users,
      gradient: 'from-blue-500 to-indigo-600',
      lightGradient: 'from-blue-400 to-indigo-500'
    },
    {
      name: 'Active Complaints',
      value: complaints.filter(c => c.status !== 'Resolved').length,
      change: '-3',
      changeType: 'decrease',
      icon: Zap,
      gradient: 'from-fuchsia-500 to-pink-600',
      lightGradient: 'from-fuchsia-400 to-pink-500'
    },
    {
      name: 'Resolved Total',
      value: complaints.filter(c => c.status === 'Resolved').length,
      change: '+8',
      changeType: 'increase',
      icon: CheckCircle,
      gradient: 'from-green-500 to-teal-600',
      lightGradient: 'from-green-400 to-teal-500'
    },
    {
      name: 'Available Technicians',
      value: initialEmployees.filter(e => e.availability && e.role.includes('Technician')).length,
      change: '0',
      changeType: 'neutral',
      icon: UserCheck,
      gradient: 'from-amber-500 to-orange-600',
      lightGradient: 'from-amber-400 to-orange-500'
    }
  ], [complaints]);

  // --- Complaint Editing Logic ---
  
  const technicianOptions = useMemo(() => {
    const techs = initialEmployees.filter(emp => emp.role.includes('Technician'));
    return onlyAvailableTechs ? techs.filter(t => t.availability) : techs;
  }, [onlyAvailableTechs]);
  
  const filteredComplaints = useMemo(() => {
    let list = complaints;

    if (selectedTechnicianFilter === 'Unassigned') {
      list = list.filter(c => c.assignedTechnician === 'Unassigned');
    } else if (selectedTechnicianFilter !== 'All') {
      list = list.filter(c => c.assignedTechnician === selectedTechnicianFilter);
    }

    if (searchTerm) {
        const query = searchTerm.toLowerCase();
        list = list.filter(c => 
            c.customer.toLowerCase().includes(query) ||
            c.issueArea.toLowerCase().includes(query) ||
            c.description.toLowerCase().includes(query) ||
            c.id.toString().includes(query)
        );
    }
    
    // Sort to keep pending/assigned at top
    list.sort((a, b) => {
      if (a.status === 'Pending' && b.status !== 'Pending') return -1;
      if (a.status !== 'Pending' && b.status === 'Pending') return 1;
      if (a.status === 'Assigned' && b.status !== 'Assigned') return -1;
      if (a.status !== 'Assigned' && b.status === 'Assigned') return 1;
      return 0;
    });

    return list;
  }, [complaints, selectedTechnicianFilter, searchTerm]);

  function openEditModal(complaint: Complaint) {
    setEditingComplaint({ ...complaint });
    setOriginalComplaint(complaint); // Store original state
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingComplaint(null);
    setOriginalComplaint(null);
  }

  function handleFieldChange<K extends keyof Complaint>(field: K, value: Complaint[K]) {
    if (!editingComplaint) return;
    setEditingComplaint(prev => {
      if (!prev) return null;

      const newState = { ...prev, [field]: value };
      
      // Auto-update status based on technician assignment
      if (field === 'assignedTechnician') {
        if (value !== 'Unassigned' && newState.status === 'Pending') {
          newState.status = 'Assigned';
        } else if (value === 'Unassigned' && newState.status === 'Assigned') {
          newState.status = 'Pending';
        }
      }
      
      return newState;
    });
  }

  function saveComplaint() {
    if (!editingComplaint) return;
    
    const updatedComplaint = editingComplaint; 

    setComplaints(prev => prev.map(c => (c.id === updatedComplaint.id ? updatedComplaint : c)));
    closeModal();
  }
  // --- END Complaint Editing Logic ---


  // --- Helper Functions ---
  const getStatusBadgeClass = (status: Complaint['status']) => {
    if (darkMode) {
        switch (status) {
            case 'Pending':
                return 'bg-amber-800/50 text-amber-300 ring-amber-500/50 border border-amber-600/50';
            case 'Assigned':
                return 'bg-indigo-800/50 text-indigo-300 ring-indigo-500/50 border border-indigo-600/50';
            case 'Resolved':
                // High contrast green for resolved in dark mode
                return 'bg-green-700/70 text-green-200 ring-green-500/50 border border-green-600/70'; 
            default:
                return 'bg-gray-700/50 text-gray-400 ring-gray-500/50 border border-gray-600/50';
        }
    } else {
        switch (status) {
            case 'Pending':
                return 'bg-amber-100 text-amber-800 ring-amber-200 border border-amber-300';
            case 'Assigned':
                return 'bg-indigo-100 text-indigo-800 ring-indigo-200 border border-indigo-300';
            case 'Resolved':
                // High contrast green for resolved in light mode
                return 'bg-green-600 text-white ring-green-400 border border-green-700';
            default:
                return 'bg-gray-100 text-gray-800 ring-gray-200 border border-gray-300';
        }
    }
  };
  
  // Card base styles for Light Mode Glassmorphism
  const lightCardBaseClass = 'bg-white/80 backdrop-blur-lg border border-white shadow-xl shadow-sky-100/50';


  // --- RENDER VIEWS ---

  const renderDashboard = () => (
    <motion.div
      key="dashboard-content"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Stats Cards */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.changeType === 'increase' ? TrendingUp : stat.changeType === 'decrease' ? TrendingDown : Activity;
          return (
            <motion.div
              key={stat.name}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02, boxShadow: darkMode ? '0 15px 30px -5px rgba(0,0,0,0.5)' : '0 10px 20px -5px rgba(0,0,0,0.1)' }}
              className={`rounded-2xl p-6 transition-all duration-300 overflow-hidden relative shadow-xl 
                ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700 text-white' : `${lightCardBaseClass} text-gray-800`} 
                ${stat.changeType === 'increase' ? 'hover:ring-2 ring-green-500/50' : stat.changeType === 'decrease' ? 'hover:ring-2 ring-red-500/50' : 'hover:ring-2 ring-blue-500/50'}
              `}
            >
              {/* Subtle background glow effect in dark mode */}
              {darkMode && <div className={`absolute inset-0 opacity-10 blur-xl ${stat.gradient} -z-10`} />} 
              
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                    {stat.name}
                  </p>
                  <p className={`text-4xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} mt-1`}>
                    {stat.value}
                  </p>
                  <div className={`flex items-center text-xs mt-2 font-semibold ${
                    stat.changeType === 'increase' ? 'text-green-400' :
                    stat.changeType === 'decrease' ? 'text-red-400' :
                    'text-gray-400'
                  }`}>
                    <TrendIcon className="h-4 w-4 mr-1" />
                    {stat.change} {stat.change !== '0' && 'vs last month'}
                  </div>
                </div>
                <div className={`bg-gradient-to-br ${stat.gradient} p-4 rounded-xl shadow-2xl`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
      {/* --- Horizontal Rule for separation --- */}
      <hr className={`my-8 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complaints Pie Chart */}
        <motion.div
          variants={itemVariants}
          className={`rounded-2xl shadow-2xl p-6 lg:col-span-1 
            ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700' : lightCardBaseClass}
          `}
        >
          <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Complaints Status
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={complaintsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={110}
                innerRadius={50}
                paddingAngle={5}
                dataKey="value"
                className="shadow-xl"
              >
                {complaintsData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color} 
                    stroke={darkMode ? '#1f2937' : '#fff'}
                    strokeWidth={3}
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: darkMode ? '#1f2937' : '#fff', 
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, 
                  borderRadius: '8px',
                  color: darkMode ? '#fff' : '#000'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue Area Chart */}
        <motion.div
          variants={itemVariants}
          className={`lg:col-span-2 rounded-2xl shadow-2xl p-6 
            ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700' : lightCardBaseClass}
          `}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Revenue Trend
              </h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>Monthly revenue performance</p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-500/40 transition-all duration-300 font-semibold"
            >
              <Download className="h-4 w-4" />
              Export Data
            </motion.button>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis 
                stroke={darkMode ? '#9ca3af' : '#6b7280'}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: darkMode ? '#1f2937' : '#fff', 
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, 
                  borderRadius: '8px',
                  color: darkMode ? '#fff' : '#000'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#a78bfa" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      
      {/* Sales & Performance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Bar Chart */}
        <motion.div
          variants={itemVariants}
          className={`rounded-2xl shadow-2xl p-6 
            ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700' : lightCardBaseClass}
          `}
        >
          <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
            Sales vs Services
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: darkMode ? '#1f2937' : '#fff', 
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, 
                  borderRadius: '8px',
                  color: darkMode ? '#fff' : '#000'
                }} 
              />
              <Legend wrapperStyle={{ color: darkMode ? '#ccc' : '#333', paddingTop: '10px' }} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Product Sales" />
              <Bar dataKey="services" fill="#10b981" radius={[8, 8, 0, 0]} name="Service Jobs" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Performance Line Chart */}
        <motion.div
          variants={itemVariants}
          className={`rounded-2xl shadow-2xl p-6 
            ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700' : lightCardBaseClass}
          `}
        >
          <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
            Weekly Performance Index
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="day" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: darkMode ? '#1f2937' : '#fff', 
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, 
                  borderRadius: '8px',
                  color: darkMode ? '#fff' : '#000'
                }}
                formatter={(value: number) => [value, 'Index Score']}
              />
              <Area type="monotone" dataKey="performance" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorPerformance)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderEmployees = () => (
    <motion.div
      key="employees-content"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header with Search */}
      <motion.div 
        variants={itemVariants}
        className={`rounded-2xl shadow-xl p-6 
          ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700 text-white' : lightCardBaseClass + ' text-gray-800'}
        `}
      >
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Employee Directory
            </h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
              {initialEmployees.length} total staff members
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <div className="relative flex-grow min-w-[150px] w-full sm:w-auto">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              <input
                type="text"
                placeholder="Search by name or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-10 pr-4 py-2 rounded-xl border w-full transition-all duration-300 
                  ${darkMode 
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-indigo-500' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                  } focus:ring-2 focus:border-transparent
                `}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Employee Cards Grid */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {initialEmployees.filter(emp => 
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
          emp.role.toLowerCase().includes(searchTerm.toLowerCase())
        ).map((employee, index) => (
          <motion.div
            key={employee.id}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.03, boxShadow: darkMode ? '0 10px 20px -5px rgba(0,0,0,0.3)' : '0 10px 20px -5px rgba(0,0,0,0.1)' }}
            className={`rounded-2xl shadow-xl p-6 transform transition-all duration-300 
              ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700 text-white' : lightCardBaseClass + ' text-gray-800'}
            `}
          >
            <div className="flex flex-col items-center text-center gap-4">
              <div className="relative">
                <img
                  src={employee.image}
                  alt={employee.name}
                  className="h-20 w-20 rounded-full object-cover ring-4 ring-indigo-500/50 transition-transform duration-300 hover:ring-indigo-500"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://placehold.co/150x150/000000/FFFFFF?text=${employee.name.charAt(0)}`; }}
                />
                <div 
                  className={`absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-4 ${darkMode ? 'border-gray-800' : 'border-white'} 
                  ${employee.availability ? 'bg-green-500 ring-4 ring-green-500/30' : 'bg-red-500 ring-4 ring-red-500/30'}`}
                  title={employee.availability ? 'Available' : 'Busy'}
                ></div>
              </div>
              <div className="flex-1 w-full">
                <h4 className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {employee.name}
                </h4>
                <p className={`text-md font-semibold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} mb-3`}>
                  {employee.role}
                </p>
                
                {/* Contact Info */}
                <div className={`space-y-2 p-3 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-100/50'} text-left`}>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{employee.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{employee.phone}</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        ))}
        {initialEmployees.filter(emp => 
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
          emp.role.toLowerCase().includes(searchTerm.toLowerCase())
        ).length === 0 && (
          <div className="lg:col-span-3 py-12 text-center">
            <Archive className="h-10 w-10 mx-auto mb-3 text-gray-500" />
            <p className="text-gray-500 dark:text-gray-400">No employees match your search.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );

  const EditComplaintModal = () => {
    if (!editingComplaint || !originalComplaint) return null;
    
    const isOriginalResolved = originalComplaint.status === 'Resolved';
    const isCurrentResolved = editingComplaint.status === 'Resolved';
    
    // Disable editing fields if the complaint was already RESOLVED upon opening the modal
    const isModalFieldsDisabled = isOriginalResolved; 

    // Determine if the "Save" button should be disabled
    // It is disabled ONLY if: 1. The original status was Resolved (fields are locked), OR 
    // 2. The form data is identical to the original data.
    const isSaveDisabled = isModalFieldsDisabled || (
      originalComplaint.status === editingComplaint.status &&
      originalComplaint.assignedTechnician === editingComplaint.assignedTechnician
    );

    return (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm" 
          onClick={closeModal} 
        />
        <motion.div 
          initial={{ scale: 0.9, y: -50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: -50 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className={`relative w-full max-w-lg mx-auto rounded-3xl shadow-2xl p-6 transform 
            ${darkMode ? 'bg-gray-900 text-white border border-indigo-500/30' : 'bg-white text-gray-900 border border-gray-200'}
          `}
        >
          {/* Close Button */}
          <motion.button 
            onClick={closeModal}
            className={`absolute top-4 right-4 p-2 rounded-full transition-colors 
              ${darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'}
            `}
            whileTap={{ scale: 0.9 }}
          >
            <XCircle className="h-6 w-6" />
          </motion.button>

          {/* Adjusted header padding and margin */}
          <h3 className="text-3xl font-extrabold mb-4 pb-2 border-b border-indigo-500/30">
            Complaint #{editingComplaint.id}
          </h3>

          <div className="space-y-4"> {/* Reduced vertical space to 4 */}
            {/* Customer & Issue Info (Read-only) - Reduced Padding */}
            <div className={`p-3 rounded-xl shadow-inner ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-100 border border-gray-200'} grid grid-cols-2 gap-x-4 gap-y-2 text-sm`}>
                <div className="truncate">
                    <p className="font-semibold text-xs uppercase text-indigo-400 mb-0.5">Customer</p>
                    <p className={`font-medium text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingComplaint.customer}</p>
                </div>
                <div className="truncate">
                    <p className="font-semibold text-xs uppercase text-indigo-400 mb-0.5">Issue Area</p>
                    <p className={`font-medium text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingComplaint.issueArea}</p>
                </div>
                <div className="col-span-2 mt-2">
                    <p className="font-semibold text-xs uppercase text-indigo-400 mb-0.5">Description</p>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-base`}>{editingComplaint.description}</p>
                </div>
            </div>


            {/* Status Dropdown - Reduced bottom margin on label */}
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Complaint Status
              </label>
              <select
                value={editingComplaint.status}
                onChange={(e) => handleFieldChange('status', e.target.value as Complaint['status'])}
                className={`w-full px-4 py-2 border rounded-xl appearance-none transition-all ${ // Reduced py to 2
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                } focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-lg ${isModalFieldsDisabled ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isModalFieldsDisabled}
              >
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {/* Assigned Technician Dropdown - Reduced bottom margin on label */}
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Assigned Technician
              </label>
              <select
                value={editingComplaint.assignedTechnician}
                onChange={(e) => handleFieldChange('assignedTechnician', e.target.value as Complaint['assignedTechnician'])}
                className={`w-full px-4 py-2 border rounded-xl appearance-none transition-all ${ // Reduced py to 2
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                } focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-lg ${isModalFieldsDisabled ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isModalFieldsDisabled}
              >
                <option value="Unassigned">-- Unassigned --</option>
                {initialEmployees.filter(emp => emp.role.includes('Technician')).map(emp => (
                  <option key={emp.id} value={emp.name}>{emp.name}{emp.availability ? ' (Available)' : ' (Busy)'}</option>
                ))}
              </select>
            </div>
            
            {/* Save and Cancel Buttons - Reduced top padding */}
            <div className="pt-4 flex justify-end space-x-3"> 
              <motion.button
                onClick={closeModal}
                className={`px-6 py-2 rounded-xl transition-colors border font-semibold ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                whileTap={{ scale: 0.98 }}
              >
                Close
              </motion.button>
              <motion.button
                onClick={saveComplaint}
                className={`px-6 py-2 text-white rounded-xl hover:shadow-xl font-semibold transition-all duration-300 
                    ${isSaveDisabled 
                        ? 'bg-gray-500 cursor-not-allowed' 
                        : isCurrentResolved 
                            ? 'bg-green-600 hover:bg-green-700 shadow-green-500/50' 
                            : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/50' 
                    }
                `}
                whileTap={{ scale: isSaveDisabled ? 1 : 0.95 }}
                disabled={isSaveDisabled}
              >
                {isModalFieldsDisabled 
                    ? 'Locked (Resolved)' 
                    : isCurrentResolved 
                        ? 'Mark as Resolved' 
                        : 'Save Changes'
                }
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };


  const renderComplaintCard = (complaint: Complaint) => {
    const isResolved = complaint.status === 'Resolved';
    return (
        <motion.div
            key={complaint.id} 
            variants={itemVariants}
            className={`rounded-2xl p-4 shadow-lg transition-all duration-300 
                ${darkMode ? 'bg-gray-800 border border-gray-700 text-white' : 'bg-white border border-gray-200 text-gray-900'}
                ${isResolved ? 'border-l-4 border-green-500' : 'border-l-4 border-indigo-500'}
            `}
            whileTap={{ scale: 0.99 }}
        >
            <div className="flex justify-between items-start mb-3">
                <div>
                    <span className={`text-xs font-mono ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>ID: {complaint.id}</span>
                    <h4 className="text-lg font-bold truncate">{complaint.customer}</h4>
                </div>
                <span className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ring-1 ${getStatusBadgeClass(complaint.status)}`}>
                    {complaint.status}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm border-t pt-3 mt-3">
                <div className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    <div className="flex items-center gap-1">
                        <Code className="h-4 w-4 text-indigo-500" />
                        <span className="font-semibold">Issue:</span>
                    </div>
                    <p className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{complaint.issueArea}</p>
                </div>
                <div className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-right`}>
                    <div className="flex items-center gap-1 justify-end">
                        <User className="h-4 w-4 text-fuchsia-500" />
                        <span className="font-semibold">Assigned:</span>
                    </div>
                    <p className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{complaint.assignedTechnician}</p>
                </div>
            </div>

            <p className={`text-xs mt-3 truncate ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{complaint.description}</p>
            
            <div className="mt-4 flex justify-end">
                <motion.button
                    onClick={() => openEditModal(complaint)}
                    className={`inline-flex items-center px-4 py-1.5 text-sm rounded-xl transition-all duration-300 font-semibold ${
                      isResolved 
                        ? 'bg-green-600 text-white shadow-lg shadow-green-500/40 hover:bg-green-700' 
                        : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/40'
                    }`}
                    whileTap={{ scale: 0.95 }}
                >
                  <Pencil className="h-4 w-4 mr-2" />
                  {isResolved ? 'View' : 'Edit'}
                </motion.button>
            </div>
        </motion.div>
    );
  };

  const renderComplaints = () => {
    return (
      <motion.div
        key="complaints-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header and Filter Bar */}
        <motion.div 
          variants={itemVariants}
          className={`rounded-2xl shadow-xl p-6 
            ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700 text-white' : lightCardBaseClass + ' text-gray-800'}
          `}
        >
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Complaint Management ({filteredComplaints.length} results)
              </h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                Track and manage customer service requests
              </p>
            </div>
            <div className="flex gap-3 flex-wrap w-full md:w-auto">
              <div className="relative flex-grow min-w-[150px] w-full sm:w-auto">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`pl-10 pr-4 py-2 rounded-xl border w-full transition-all duration-300 
                    ${darkMode 
                      ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-indigo-500' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                    } focus:ring-2 focus:border-transparent
                  `}
                />
              </div>
              <select
                value={selectedTechnicianFilter}
                onChange={(e) => setSelectedTechnicianFilter(e.target.value as any)}
                className={`px-4 py-2 rounded-xl border appearance-none shadow-sm transition-colors w-full sm:w-auto
                  ${darkMode ? 'bg-gray-700/50 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}
                `}
              >
                <option value="All">All Techs</option>
                <option value="Unassigned">Unassigned</option>
                {initialEmployees.filter(emp => emp.role.includes('Technician')).map(t => (
                  <option key={t.id} value={t.name}>{t.name}{t.availability ? ' (Available)' : ''}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Complaints Table (Desktop View: >= md) */}
        <div className="hidden md:block">
            <motion.div 
              variants={itemVariants}
              className={`rounded-2xl shadow-2xl overflow-hidden 
                ${darkMode ? 'bg-gray-800/70 backdrop-blur-lg border border-gray-700' : lightCardBaseClass}
              `}
            >
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700 dark:divide-gray-700">
                  <thead className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100/70'}`}>
                    <tr>
                      {['ID', 'Customer', 'Issue Details', 'Status', 'Technician', 'Created', 'Actions'].map((header) => (
                          <th key={header} className={`px-6 py-3 text-left text-xs font-extrabold ${darkMode ? 'text-indigo-300' : 'text-gray-600'} uppercase tracking-wider`}>
                              {header}
                          </th>
                      ))}
                    </tr>
                  </thead>
                  <motion.tbody 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className={`${darkMode ? 'bg-gray-900/40' : 'bg-white/50'} divide-y ${darkMode ? 'divide-gray-800' : 'divide-gray-200'}`}
                  >
                    {filteredComplaints.map((complaint, index) => {
                      const isResolved = complaint.status === 'Resolved';
                      return (
                        <motion.tr 
                            key={complaint.id} 
                            variants={itemVariants}
                            className={`${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-indigo-50/50'} transition-colors duration-200`}
                        >
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-mono ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{complaint.id}</td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{complaint.customer}</td>
                          <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                            <div className='font-bold'>{complaint.issueArea}</div>
                            <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} truncate max-w-xs pt-0.5`}>{complaint.description}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ring-1 ${getStatusBadgeClass(complaint.status)}`}>
                              {complaint.status}
                            </span>
                          </td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${complaint.assignedTechnician === 'Unassigned' ? 'text-amber-400' : darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}>
                            {complaint.assignedTechnician}
                          </td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <motion.button
                                onClick={() => openEditModal(complaint)}
                                className={`inline-flex items-center px-4 py-1.5 text-sm rounded-xl transition-all duration-300 font-semibold ${
                                  isResolved 
                                    ? 'bg-green-600 text-white shadow-lg shadow-green-500/40 hover:bg-green-700' 
                                    : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/40'
                                }`}
                                title={isResolved ? 'View resolved complaint' : 'Edit complaint'}
                                whileTap={{ scale: 0.95 }}
                            >
                              <Pencil className="h-4 w-4 mr-2" />
                              {isResolved ? 'View' : 'Edit'}
                            </motion.button>
                          </td>
                        </motion.tr>
                      );
                    })}
                    {filteredComplaints.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-base text-gray-500 dark:text-gray-400">
                          <Archive className="h-8 w-8 mx-auto mb-3" />
                          No matching complaints found. Adjust filters or search terms.
                        </td>
                      </tr>
                    )}
                  </motion.tbody>
                </table>
              </div>
            </motion.div>
        </div>

        {/* Complaints List (Mobile View: < md) */}
        <div className="md:hidden space-y-4">
            {filteredComplaints.map(renderComplaintCard)}
            {filteredComplaints.length === 0 && (
                <div className="py-12 text-center">
                    <Archive className={`h-8 w-8 mx-auto mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <p className="text-gray-500 dark:text-gray-400">No matching complaints found. Adjust filters or search terms.</p>
                </div>
            )}
        </div>
      </motion.div>
    );
  };

  // --- MAIN RENDER ---

  return (
    <div className={`min-h-screen font-sans antialiased ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gradient-to-br from-sky-50 via-white to-sky-100 text-gray-900'}`}>
      
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        // Removed max-w-7xl mx-auto from here and applied responsive padding directly
        className={`sticky top-0 z-50 shadow-2xl backdrop-blur-xl transition-colors duration-500 px-4 sm:px-6 lg:px-8
          ${darkMode ? 'bg-gray-900/80 border-b border-gray-700/50' : 'bg-white/90 border-b border-gray-200'}
        `}
      >
        <div className="flex items-center justify-between h-20"> {/* Reduced height slightly for mobile compactness */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-indigo-600 to-fuchsia-700 p-2.5 rounded-xl shadow-lg shadow-indigo-500/50"> {/* Reduced padding */}
                <BarChart3 className="h-6 w-6 text-white" /> {/* Reduced icon size */}
              </div>
              <div>
                <h1 className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}> {/* Reduced font size */}
                  Shine Admin Portal
                </h1>
                <p className={`text-xs font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}> {/* Reduced font size */}
                  Operational Command Center
                </p>
              </div>
            </div>
            
            {/* Dark Mode Toggle */}
            <motion.button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition-all duration-300 shadow-xl border 
                ${darkMode ? 'bg-gray-800 text-yellow-300 hover:bg-gray-700 border-gray-700' : 'bg-white text-indigo-600 hover:bg-gray-100 border-gray-300'}
              `}
              aria-label="Toggle Dark Mode"
              whileTap={{ scale: 0.85, rotate: 15 }}
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </motion.button>
        </div>
      </motion.header>


      {/* Main Content Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"> {/* Reduced vertical padding */}
        
        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 overflow-x-auto" // Added overflow for tabs
        >
          {/* Pills/Segmented Control Style Tabs */}
          <nav className={`flex space-x-1 p-1 rounded-full w-fit mx-auto shadow-xl transition-colors duration-500 
            ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white/70 backdrop-blur-md border border-gray-300 shadow-indigo-100'}
          `}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setSearchTerm(''); }} // Clear search on tab switch
                  className={`relative flex items-center px-4 py-2 text-sm rounded-full font-bold transition-all duration-500 whitespace-nowrap ${ // Reduced padding and text size
                    isActive
                      ? 'text-white'
                      : darkMode
                      ? 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                  }`}
                  whileTap={{ scale: 0.98 }} // Apply tap effect
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-full shadow-lg shadow-indigo-500/50 -z-10"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <Icon className="h-4 w-4 mr-1.5" /> {/* Reduced icon size and margin */}
                  {tab.name}
                </motion.button>
              );
            })}
          </nav>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'employees' && renderEmployees()}
          {activeTab === 'complaints' && renderComplaints()}
        </AnimatePresence>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && <EditComplaintModal />}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;