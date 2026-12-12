// src/hooks/useRealtimeNotifications.js
import { useState, useEffect, useCallback } from 'react';
import { useToast } from '../context/ToastContext'; // Kita pakai toast system yang udah ada

const DUMMY_MESSAGES = [
  "New user registered: Sarah Connor",
  "Revenue report generated successfully",
  "System maintenance scheduled for tonight",
  "Payment failed for Order #1234",
  "Server CPU usage exceeded 90%",
  "New comment on Project Alpha",
  "Subscription renewed by Enterprise Corp"
];

const useRealtimeNotifications = () => {
  const { addToast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fungsi untuk generate notifikasi random
  const generateNotification = useCallback(() => {
    const newNotif = {
      id: Date.now(),
      text: DUMMY_MESSAGES[Math.floor(Math.random() * DUMMY_MESSAGES.length)],
      time: 'Just now',
      unread: true,
      timestamp: new Date().toISOString()
    };

    setNotifications(prev => [newNotif, ...prev].slice(0, 50)); // Max 50 notifikasi
    setUnreadCount(prev => prev + 1);
    
    // Trigger toast notification saat notifikasi baru masuk
    addToast(`🔔 ${newNotif.text}`, 'info', 4000);
  }, [addToast]);

  // Simulasi interval kedatangan notifikasi (random antara 10-30 detik)
  useEffect(() => {
    let timeoutId;

    const scheduleNextNotification = () => {
      const delay = Math.floor(Math.random() * 20000) + 10000; // 10s - 30s
      timeoutId = setTimeout(() => {
        generateNotification();
        scheduleNextNotification(); // Schedule lagi setelah ini selesai
      }, delay);
    };

    scheduleNextNotification();

    return () => clearTimeout(timeoutId);
  }, [generateNotification]);

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    setUnreadCount(0);
  };

  // Mark single as read
  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, unread: false } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  return { notifications, unreadCount, markAllAsRead, markAsRead };
};

export default useRealtimeNotifications;