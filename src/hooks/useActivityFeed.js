// src/hooks/useActivityFeed.js
import { useState, useEffect, useCallback, useRef } from 'react';

const ACTIVITY_TEMPLATES = [
  { type: 'user', text: '{name} just logged in from {location}', icon: 'LogIn' },
  { type: 'sale', text: 'New subscription: {plan} ({price})', icon: 'CreditCard' },
  { type: 'system', text: 'Server CPU usage spiked to {value}%', icon: 'Server' },
  { type: 'alert', text: 'Failed login attempt for {email}', icon: 'AlertCircle' },
  { type: 'update', text: 'Project "{project}" was updated', icon: 'RefreshCw' },
];

const NAMES = ['Andi Pratama', 'Budi Santoso', 'Citra Lestari', 'Dewi Anggraeni', 'Eko Prasetyo', 'Fani Rahmawati', 'Sarah Connor', 'John Wick'];
const LOCATIONS = ['Jakarta', 'Singapore', 'New York', 'London', 'Tokyo', 'Sydney'];
const PLANS = ['Starter ($29/mo)', 'Pro ($99/mo)', 'Enterprise ($299/mo)'];
const PROJECTS = ['Website Redesign', 'Mobile App Q3', 'Marketing Campaign', 'API Integration'];

const useActivityFeed = (initialCount = 5) => {
  const [activities, setActivities] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const generateActivity = useCallback(() => {
    const template = ACTIVITY_TEMPLATES[Math.floor(Math.random() * ACTIVITY_TEMPLATES.length)];
    let text = template.text;
    
    // Replace placeholders with random data
    text = text.replace('{name}', NAMES[Math.floor(Math.random() * NAMES.length)]);
    text = text.replace('{location}', LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]);
    text = text.replace('{plan}', PLANS[Math.floor(Math.random() * PLANS.length)]);
    text = text.replace('{price}', '$' + (Math.floor(Math.random() * 300) + 29));
    text = text.replace('{value}', Math.floor(Math.random() * 40) + 60); // 60-100%
    text = text.replace('{email}', 'user' + Math.floor(Math.random() * 1000) + '@example.com');
    text = text.replace('{project}', PROJECTS[Math.floor(Math.random() * PROJECTS.length)]);

    return {
      id: Date.now() + Math.random(),
      text,
      type: template.type,
      icon: template.icon,
      timestamp: new Date().toISOString(),
      timeAgo: 'Just now'
    };
  }, []);

  // Initialize with some dummy activities
  useEffect(() => {
    const initial = Array.from({ length: initialCount }, generateActivity);
    setActivities(initial);
  }, [generateActivity, initialCount]);

  // Simulate new activities coming in
  useEffect(() => {
    if (isPaused) {
      clearInterval(intervalRef.current);
      return;
    }

    const addNewActivity = () => {
      const newActivity = generateActivity();
      setActivities(prev => [newActivity, ...prev].slice(0, 50)); // Keep max 50 items
    };

    // Random interval between 3-8 seconds
    const scheduleNext = () => {
      const delay = Math.floor(Math.random() * 5000) + 3000;
      intervalRef.current = setTimeout(() => {
        addNewActivity();
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => clearTimeout(intervalRef.current);
  }, [isPaused, generateActivity]);

  const togglePause = () => setIsPaused(prev => !prev);
  const clearAll = () => setActivities([]);

  return { activities, isPaused, togglePause, clearAll };
};

export default useActivityFeed;