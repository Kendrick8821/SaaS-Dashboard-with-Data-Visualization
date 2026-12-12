// src/pages/ProfilePage.jsx
import { useState, useRef, useEffect } from 'react'; // Tambahin useEffect
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Briefcase, Shield, Upload, Camera, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useUser } from '../context/UserContext'; 

const ProfilePage = ({ isDark }) => {
  const { addToast } = useToast();
  const { userAvatar, updateAvatar, resetAvatar } = useUser(); 
  
  const fileInputRef = useRef(null);
  
  // FIX: Inisialisasi state lokal MENGIKUTI global context
  // Jadi kalau Context udah punya gambar, state lokal juga langsung ikut punya gambar
  const [localAvatar, setLocalAvatar] = useState(userAvatar);

  // Sinkronisasi: Kalau global context berubah (misal dari halaman lain), local ikut update
  useEffect(() => {
    setLocalAvatar(userAvatar);
  }, [userAvatar]);

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john@saasify.com',
    role: 'Administrator',
    location: 'Jakarta, Indonesia',
    department: 'Engineering',
    bio: 'Senior Fullstack Developer passionate about building scalable SaaS products and data visualization tools.',
    stats: {
      projects: 12,
      reports: 48,
      tasksCompleted: 342
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      addToast('Please select a valid image file!', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      addToast('Image size must be less than 5MB!', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      
      // 1. UPDATE GLOBAL STATE DULU (Ini yang bikin Sidebar/Header aman)
      updateAvatar(result); 
      
      // 2. BARU UPDATE LOCAL STATE (Buat preview instan tanpa nunggu effect)
      setLocalAvatar(result); 
      
      addToast('Avatar updated successfully!', 'success');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveAvatar = () => {
    resetAvatar(); // Reset global
    setLocalAvatar(null); // Reset lokal同步
    addToast('Avatar reset to default!', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pt-4">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/png,image/jpeg,image/gif,image/webp" 
        className="hidden" 
      />

      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
          <ArrowLeft size={20} />
        </Link>
        <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>User Profile</h1>
      </div>

      {/* Profile Card */}
      <div className={`p-8 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Avatar Section - PAKAI localAvatar BUKAN state statis */}
          <div className="flex flex-col items-center gap-4 shrink-0">
            <div 
              onClick={handleAvatarClick}
              className="relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold text-white shadow-lg cursor-pointer group overflow-hidden hover:shadow-xl transition-all duration-300 ring-4 ring-transparent hover:ring-purple-500/30"
            >
              {/* GUNAKAN localAvatar DI SINI */}
              {localAvatar ? (
                <img 
                  src={localAvatar} 
                  alt="User Avatar" 
                  className="w-full h-full object-cover" 
                />
              ) : (
                "JD"
              )}
              
              {/* Overlay Icon Kamera saat Hover */}
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Camera size={28} className="text-white mb-1" />
                <span className="text-[10px] text-white font-medium uppercase tracking-wider">Change</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleAvatarClick}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${
                  isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <Upload size={14} /> Change Avatar
              </button>
              
              {/* Tombol Remove hanya muncul kalau ada avatar custom */}
              {localAvatar && (
                <button 
                  onClick={handleRemoveAvatar}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${
                    isDark ? 'bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-800' : 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'
                  }`}
                  title="Reset to default avatar"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Info Section (Tetap sama) */}
          <div className="flex-1 space-y-6 w-full">
            <div>
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.name}</h2>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>{user.bio}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`flex items-center gap-3 p-3 rounded-lg ${isDark ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
                <Mail size={18} className="text-blue-500" />
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Email</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{user.email}</p>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-3 rounded-lg ${isDark ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
                <Shield size={18} className="text-purple-500" />
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Role</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{user.role}</p>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-3 rounded-lg ${isDark ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
                <MapPin size={18} className="text-green-500" />
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Location</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{user.location}</p>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-3 rounded-lg ${isDark ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
                <Briefcase size={18} className="text-orange-500" />
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Department</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{user.department}</p>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className={`flex gap-6 pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <div>
                <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.stats.projects}</p>
                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Projects</p>
              </div>
              <div>
                <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.stats.reports}</p>
                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Reports Generated</p>
              </div>
              <div>
                <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.stats.tasksCompleted}</p>
                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Tasks Done</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;