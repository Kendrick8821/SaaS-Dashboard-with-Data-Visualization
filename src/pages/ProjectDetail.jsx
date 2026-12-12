// src/pages/ProjectDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, DollarSign, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ProjectDetail = ({ isDark }) => {
  const { projectName } = useParams(); 
  
  // Decode URL parameter (ganti dash jadi spasi)
  const rawDecoded = projectName?.replace(/-/g, ' ') || '';
  
  // FIX: Normalisasi string biar match sama key object (Title Case)
  // Contoh: "website redesign" -> "Website Redesign"
  const normalizeKey = (str) => 
    str.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
  
  const decodedName = normalizeKey(rawDecoded);
  
  // Mock data per project
  const projectData = {
    'Website Redesign': {
      status: 'In Progress',
      progress: 65,
      startDate: '2024-08-01',
      endDate: '2024-12-31',
      budget: '$45,000',
      spent: '$29,250',
      teamSize: 8,
      tasksCompleted: 42,
      tasksTotal: 65,
      description: 'Complete overhaul of the main website with new branding, improved UX, and mobile-first design.',
      color: 'yellow'
    },
    'Mobile App Q3': {
      status: 'Planning',
      progress: 20,
      startDate: '2024-09-15',
      endDate: '2025-03-31',
      budget: '$120,000',
      spent: '$24,000',
      teamSize: 12,
      tasksCompleted: 15,
      tasksTotal: 78,
      description: 'Development of cross-platform mobile application for iOS and Android with offline capabilities.',
      color: 'purple'
    },
    'Marketing Campaign': {
      status: 'Completed',
      progress: 100,
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      budget: '$25,000',
      spent: '$23,800',
      teamSize: 5,
      tasksCompleted: 30,
      tasksTotal: 30,
      description: 'Q3 digital marketing campaign across social media, email, and paid ads channels.',
      color: 'pink'
    }
  };

  // Lookup pakai key yang sudah dinormalisasi
  const data = projectData[decodedName] || {
    status: 'Unknown',
    progress: 0,
    description: 'Project data not found.',
    color: 'gray',
    budget: '$0',
    spent: '$0',
    teamSize: 0,
    startDate: '-',
    endDate: '-',
    tasksCompleted: 0,
    tasksTotal: 0
  };

  const statusColors = {
    'In Progress': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'Planning': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'Completed': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Unknown': 'bg-gray-500/10 text-gray-400 border-gray-500/20'
  };

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center gap-4">
        <Link 
          to="/" 
          className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className={`text-3xl font-black capitalize ${isDark ? 'text-white' : 'text-gray-900'}`}>{decodedName}</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>{data.description}</p>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-bold ${statusColors[data.status] || statusColors['Unknown']}`}>
        {data.status === 'Completed' ? <CheckCircle size={14} /> : data.status === 'In Progress' ? <Clock size={14} /> : <AlertCircle size={14} />}
        {data.status}
      </div>

      {/* Progress Bar */}
      <div className={`p-6 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="flex justify-between items-center mb-3">
          <span className={`text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Overall Progress</span>
          <span className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{data.progress}%</span>
        </div>
        <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              data.color === 'yellow' ? 'bg-yellow-500' : 
              data.color === 'purple' ? 'bg-purple-500' : 
              data.color === 'pink' ? 'bg-pink-500' : 'bg-gray-500'
            }`}
            style={{ width: `${data.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-5 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-2">
            <DollarSign size={16} className="text-green-500" />
            <span className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Budget</span>
          </div>
          <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{data.budget}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Spent: {data.spent}</p>
        </div>

        <div className={`p-5 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} className="text-blue-500" />
            <span className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Team Size</span>
          </div>
          <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{data.teamSize}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Members</p>
        </div>

        <div className={`p-5 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-purple-500" />
            <span className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Timeline</span>
          </div>
          <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{data.startDate}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>to {data.endDate}</p>
        </div>

        <div className={`p-5 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={16} className="text-emerald-500" />
            <span className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tasks</span>
          </div>
          <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{data.tasksCompleted}/{data.tasksTotal}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Completed</p>
        </div>
      </div>

      {/* Placeholder Content Area */}
      <div className={`p-12 rounded-xl border text-center ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
        <p className={`text-lg font-bold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Project Details Coming Soon</p>
        <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          This page will contain task lists, file uploads, team chat, and timeline views for <strong>{decodedName}</strong>.
        </p>
      </div>
    </div>
  );
};

export default ProjectDetail;