import { useState, useEffect } from 'react';
import { Booking, BookingStatus } from '../types';
import { useAuth } from '../context/AuthContext';

// Mock bookings data
const mockBookings: Booking[] = [
  {
    id: '1',
    userId: '1',
    spaceId: '1',
    startTime: '2024-01-25T09:00:00Z',
    endTime: '2024-01-25T11:00:00Z',
    status: 'confirmed',
    totalAmount: 150,
    currency: 'USD',
    paymentStatus: 'succeeded',
    paymentIntentId: 'pi_mock123',
    attendees: 8,
    addOns: [
      { id: '1', name: 'Coffee Service', price: 25, quantity: 1 }
    ],
    specialRequests: 'Please ensure room is set up in boardroom style',
    qrCode: 'qr_mock123',
    createdAt: '2024-01-20T10:30:00Z',
    updatedAt: '2024-01-20T10:30:00Z'
  },
  {
    id: '2',
    userId: '1',
    spaceId: '2',
    startTime: '2024-01-28T08:00:00Z',
    endTime: '2024-01-28T17:00:00Z',
    status: 'confirmed',
    totalAmount: 35,
    currency: 'USD',
    paymentStatus: 'succeeded',
    paymentIntentId: 'pi_mock124',
    attendees: 1,
    addOns: [],
    createdAt: '2024-01-22T14:15:00Z',
    updatedAt: '2024-01-22T14:15:00Z'
  }
];

export const useBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async (userId?: string, status?: BookingStatus) => {
    try {
      setLoading(true);
      setError(null);

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 600));

      let filteredBookings = [...mockBookings];

      if (userId) {
        filteredBookings = filteredBookings.filter(booking => booking.userId === userId);
      }

      if (status) {
        filteredBookings = filteredBookings.filter(booking => booking.status === status);
      }

      setBookings(filteredBookings);
      return filteredBookings;
    } catch (err) {
      setError('Failed to fetch bookings');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData: Partial<Booking>): Promise<Booking | null> => {
    try {
      setLoading(true);
      setError(null);

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user?.id || '',
        status: 'pending',
        paymentStatus: 'pending',
        attendees: 1,
        addOns: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...bookingData
      } as Booking;

      setBookings(prev => [newBooking, ...prev]);
      return newBooking;
    } catch (err) {
      setError('Failed to create booking');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateBooking = async (id: string, updates: Partial<Booking>): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setBookings(prev => 
        prev.map(booking => 
          booking.id === id 
            ? { ...booking, ...updates, updatedAt: new Date().toISOString() }
            : booking
        )
      );

      return true;
    } catch (err) {
      setError('Failed to update booking');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id: string): Promise<boolean> => {
    return updateBooking(id, { status: 'cancelled' });
  };

  useEffect(() => {
    if (user) {
      fetchBookings(user.id);
    }
  }, [user]);

  return {
    bookings,
    loading,
    error,
    fetchBookings,
    createBooking,
    updateBooking,
    cancelBooking
  };
};