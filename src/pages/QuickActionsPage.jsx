// src/pages/QuickActionsPage.jsx
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, UserPlus, Mail, Send, PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../context/ToastContext';

const QuickActionsPage = ({ isDark }) => {
  const { actionType } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  // Map action type to config
  const actionConfig = {
    'new-report': {
      title: 'Create New Report',
      icon: FileText,
      fields: [
        { name: 'name', label: 'Report Name', type: 'text', placeholder: 'e.g., Q3 Revenue Analysis' },
        { name: 'type', label: 'Report Type', type: 'select', options: ['Monthly Summary', 'Quarterly Review', 'Custom Range'] }
      ],
      buttonText: 'Generate Report'
    },
    'invite-member': {
      title: 'Invite Team Member',
      icon: UserPlus,
      fields: [
        { name: 'name', label: 'Member Name', type: 'text', placeholder: 'e.g., Jane Doe' },
        { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@company.com', icon: Mail }
      ],
      buttonText: 'Send Invitation'
    },
    'new-project': {
      title: 'Create New Project',
      icon: PlusCircle,
      fields: [
        { name: 'name', label: 'Project Name', type: 'text', placeholder: 'e.g., Mobile App Redesign' },
        { name: 'budget', label: 'Budget Allocation', type: 'text', placeholder: '$50,000' }
      ],
      buttonText: 'Create Project'
    }
  };

  const config = actionConfig[actionType] || actionConfig['new-report'];
  const Icon = config.icon;

  const [formData, setFormData] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    addToast(`${config.title} submitted successfully!`, 'success');
    setTimeout(() => navigate('/'), 1000); // Redirect back after success
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
          
  return (
    <div className="max-w-2xl mx-auto space-y-6 pt-4">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-3">
          <Icon size={28} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
          <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{config.title}</h1>
        </div>
      </div>

      {/* Form Card */}
      <form onSubmit={handleSubmit} className={`p-8 rounded-xl border space-y-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        
        {config.fields.map((field, index) => (
          <div key={index}>
            <label className={`block text-sm font-bold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {field.label}
            </label>
            
            {field.type === 'select' ? (
              <select 
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'
                }`}
              >
                {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <div className="relative">
                {field.icon && (
                  <field.icon size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                )}
                <input 
                  type={field.type} 
                  placeholder={field.placeholder}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`w-full ${field.icon ? 'pl-11' : 'px-4'} pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDark ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                  }`}
                />
              </div>
            )}
          </div>
        ))}

        <button 
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors mt-4"
        >
          <Send size={16} />
          {config.buttonText}
        </button>
      </form>
    </div>
  );
};

export default QuickActionsPage;