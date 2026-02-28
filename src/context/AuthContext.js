'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('barbershop_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      notifications: [],
      favorites: [],
    };

    // Save to users list
    const users = JSON.parse(localStorage.getItem('barbershop_users') || '[]');
    users.push(newUser);
    localStorage.setItem('barbershop_users', JSON.stringify(users));

    // If barber, add to barbers list
    if (userData.role === 'barber') {
      const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
      barbers.push({
        id: newUser.id,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        avatar: newUser.avatar,
        bio: userData.bio || '',
        location: userData.location || '',
        specialties: userData.specialties || [],
        services: [],
        rating: 0,
        reviewCount: 0,
        reviews: [],
        availability: {
          monday: { open: '09:00', close: '18:00', available: true },
          tuesday: { open: '09:00', close: '18:00', available: true },
          wednesday: { open: '09:00', close: '18:00', available: true },
          thursday: { open: '09:00', close: '18:00', available: true },
          friday: { open: '09:00', close: '18:00', available: true },
          saturday: { open: '10:00', close: '16:00', available: true },
          sunday: { open: '10:00', close: '14:00', available: false },
        },
        gallery: [],
        totalBookings: 0,
        verified: false,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('barbershop_barbers', JSON.stringify(barbers));
    }

    setUser(newUser);
    localStorage.setItem('barbershop_user', JSON.stringify(newUser));
    return newUser;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('barbershop_users') || '[]');
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    setUser(found);
    localStorage.setItem('barbershop_user', JSON.stringify(found));
    return found;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('barbershop_user');
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('barbershop_user', JSON.stringify(updated));

    const users = JSON.parse(localStorage.getItem('barbershop_users') || '[]');
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx] = updated;
      localStorage.setItem('barbershop_users', JSON.stringify(users));
    }
  };

  const addNotification = (notification) => {
    const notif = { ...notification, id: Date.now(), read: false, time: new Date().toISOString() };
    const updated = { ...user, notifications: [notif, ...(user.notifications || [])] };
    setUser(updated);
    localStorage.setItem('barbershop_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser, addNotification }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
