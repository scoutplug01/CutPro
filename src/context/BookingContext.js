'use client';
import { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const { user } = useAuth();

  const createBooking = (bookingData) => {
    const booking = {
      ...bookingData,
      id: `BK${Date.now()}`,
      userId: user?.id,
      userName: user?.name,
      userAvatar: user?.avatar,
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentStatus: 'pending',
      messages: [],
    };

    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('barbershop_bookings', JSON.stringify(bookings));

    // Update barber's total bookings
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const bIdx = barbers.findIndex((b) => b.id === bookingData.barberId);
    if (bIdx !== -1) {
      barbers[bIdx].totalBookings = (barbers[bIdx].totalBookings || 0) + 1;
      localStorage.setItem('barbershop_barbers', JSON.stringify(barbers));
    }

    return booking;
  };

  const getUserBookings = (userId) => {
    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    return bookings.filter((b) => b.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  const getBarberBookings = (barberId) => {
    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    return bookings.filter((b) => b.barberId === barberId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  const updateBookingStatus = (bookingId, status) => {
    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    const idx = bookings.findIndex((b) => b.id === bookingId);
    if (idx !== -1) {
      bookings[idx].status = status;
      bookings[idx].updatedAt = new Date().toISOString();
      localStorage.setItem('barbershop_bookings', JSON.stringify(bookings));
    }
  };

  const cancelBooking = (bookingId) => {
    updateBookingStatus(bookingId, 'cancelled');
  };

  const addReview = (barberId, reviewData) => {
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const idx = barbers.findIndex((b) => b.id === barberId);
    if (idx !== -1) {
      const review = {
        ...reviewData,
        id: Date.now(),
        userId: user?.id,
        userName: user?.name,
        userAvatar: user?.avatar,
        createdAt: new Date().toISOString(),
      };
      barbers[idx].reviews = [review, ...(barbers[idx].reviews || [])];
      const total = barbers[idx].reviews.reduce((sum, r) => sum + r.rating, 0);
      barbers[idx].rating = parseFloat((total / barbers[idx].reviews.length).toFixed(1));
      barbers[idx].reviewCount = barbers[idx].reviews.length;
      localStorage.setItem('barbershop_barbers', JSON.stringify(barbers));
    }
  };

  const sendMessage = (bookingId, message) => {
    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    const idx = bookings.findIndex((b) => b.id === bookingId);
    if (idx !== -1) {
      const msg = {
        id: Date.now(),
        senderId: user?.id,
        senderName: user?.name,
        senderAvatar: user?.avatar,
        message,
        time: new Date().toISOString(),
      };
      bookings[idx].messages = [...(bookings[idx].messages || []), msg];
      localStorage.setItem('barbershop_bookings', JSON.stringify(bookings));
      return msg;
    }
  };

  const getMessages = (bookingId) => {
    const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
    const booking = bookings.find((b) => b.id === bookingId);
    return booking?.messages || [];
  };

  return (
    <BookingContext.Provider
      value={{
        createBooking,
        getUserBookings,
        getBarberBookings,
        updateBookingStatus,
        cancelBooking,
        addReview,
        sendMessage,
        getMessages,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
