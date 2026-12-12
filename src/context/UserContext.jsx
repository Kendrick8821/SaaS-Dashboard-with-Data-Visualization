// src/context/UserContext.jsx
import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // State global untuk avatar (bisa URL gambar atau null untuk inisial)
  const [userAvatar, setUserAvatar] = useState(null);
  
  const updateAvatar = (newAvatarUrl) => {
    setUserAvatar(newAvatarUrl);
  };

  const resetAvatar = () => {
    setUserAvatar(null);
  };

  return (
    <UserContext.Provider value={{ userAvatar, updateAvatar, resetAvatar }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook biar gampang dipake
export const useUser = () => useContext(UserContext);