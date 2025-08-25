import { useState, useEffect } from 'react';
import { Space, SearchFilters, PaginatedResponse } from '../types';

// Mock data
const mockSpaces: Space[] = [
  {
    id: '1',
    name: 'Executive Meeting Room',
    description: 'A premium meeting room with state-of-the-art technology and stunning city views. Perfect for client presentations and executive meetings.',
    type: 'meeting_room',
    capacity: 12,
    location: {
      id: 'loc-1',
      name: 'Downtown Manhattan',
      address: '123 Broadway St',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      timezone: 'America/New_York'
    },
    amenities: [
      { id: '1', name: 'High-Speed WiFi', icon: 'wifi', category: 'technology' },
      { id: '2', name: '4K Display', icon: 'monitor', category: 'technology' },
      { id: '3', name: 'Video Conferencing', icon: 'video', category: 'technology' },
      { id: '4', name: 'Whiteboard', icon: 'edit', category: 'basic' },
      { id: '5', name: 'Coffee & Tea', icon: 'coffee', category: 'food_beverage' }
    ],
    pricing: {
      hourly: 75,
      daily: 500,
      currency: 'USD',
      taxRate: 0.0875
    },
    images: [
      'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg',
      'https://images.pexels.com/photos/159839/office-home-house-desk-159839.jpeg',
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'
    ],
    availability: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '18:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '08:00', endTime: '18:00', isAvailable: true },
      { dayOfWeek: 3, startTime: '08:00', endTime: '18:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '08:00', endTime: '18:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '08:00', endTime: '18:00', isAvailable: true }
    ],
    rating: 4.8,
    reviewCount: 24,
    isActive: true,
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-20T10:30:00Z'
  },
  {
    id: '2',
    name: 'Open Coworking Space',
    description: 'Vibrant open workspace with hot desks, perfect for freelancers and remote workers. Includes access to common areas and networking events.',
    type: 'hot_desk',
    capacity: 50,
    location: {
      id: 'loc-2',
      name: 'SoHo District',
      address: '456 Spring St',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10012',
      coordinates: { lat: 40.7230, lng: -74.0020 },
      timezone: 'America/New_York'
    },
    amenities: [
      { id: '1', name: 'High-Speed WiFi', icon: 'wifi', category: 'technology' },
      { id: '6', name: 'Printing/Scanning', icon: 'printer', category: 'basic' },
      { id: '7', name: 'Kitchen Access', icon: 'utensils', category: 'food_beverage' },
      { id: '8', name: 'Phone Booths', icon: 'phone', category: 'basic' },
      { id: '9', name: 'Networking Events', icon: 'users', category: 'premium' }
    ],
    pricing: {
      hourly: 15,
      daily: 35,
      weekly: 150,
      monthly: 500,
      currency: 'USD',
      taxRate: 0.0875
    },
    images: [
      'https://images.pexels.com/photos/3184434/pexels-photo-3184434.jpeg',
      'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg',
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg'
    ],
    availability: [
      { dayOfWeek: 1, startTime: '07:00', endTime: '20:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '07:00', endTime: '20:00', isAvailable: true },
      { dayOfWeek: 3, startTime: '07:00', endTime: '20:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '07:00', endTime: '20:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '07:00', endTime: '20:00', isAvailable: true },
      { dayOfWeek: 6, startTime: '09:00', endTime: '18:00', isAvailable: true }
    ],
    rating: 4.6,
    reviewCount: 89,
    isActive: true,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-18T14:20:00Z'
  },
  {
    id: '3',
    name: 'Private Office Suite',
    description: 'Fully furnished private office with dedicated parking. Ideal for small teams or established businesses seeking privacy and professionalism.',
    type: 'private_office',
    capacity: 8,
    location: {
      id: 'loc-3',
      name: 'Midtown East',
      address: '789 Lexington Ave',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10022',
      coordinates: { lat: 40.7580, lng: -73.9855 },
      timezone: 'America/New_York'
    },
    amenities: [
      { id: '1', name: 'High-Speed WiFi', icon: 'wifi', category: 'technology' },
      { id: '10', name: 'Private Parking', icon: 'car', category: 'premium' },
      { id: '11', name: 'Reception Services', icon: 'headphones', category: 'premium' },
      { id: '12', name: 'Storage Space', icon: 'archive', category: 'basic' },
      { id: '13', name: 'Executive Furniture', icon: 'home', category: 'premium' }
    ],
    pricing: {
      daily: 200,
      weekly: 1200,
      monthly: 4500,
      currency: 'USD',
      taxRate: 0.0875
    },
    images: [
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
      'https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg'
    ],
    availability: [
      { dayOfWeek: 1, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 2, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 3, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 4, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 5, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 6, startTime: '00:00', endTime: '23:59', isAvailable: true },
      { dayOfWeek: 0, startTime: '00:00', endTime: '23:59', isAvailable: true }
    ],
    rating: 4.9,
    reviewCount: 15,
    isActive: true,
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-01-22T16:45:00Z'
  }
];

export const useSpaces = () => {
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSpaces = async (filters?: SearchFilters, page = 1, limit = 10) => {
    try {
      setLoading(true);
      setError(null);

      // Mock API call delay
      await new Promise(resolve => setTimeout(resolve, 800));

      let filteredSpaces = [...mockSpaces];

      // Apply filters
      if (filters) {
        if (filters.spaceType && filters.spaceType.length > 0) {
          filteredSpaces = filteredSpaces.filter(space => 
            filters.spaceType!.includes(space.type)
          );
        }

        if (filters.capacity) {
          filteredSpaces = filteredSpaces.filter(space => 
            space.capacity >= filters.capacity!
          );
        }

        if (filters.location) {
          filteredSpaces = filteredSpaces.filter(space =>
            space.location.city.toLowerCase().includes(filters.location!.toLowerCase()) ||
            space.location.name.toLowerCase().includes(filters.location!.toLowerCase())
          );
        }

        if (filters.rating) {
          filteredSpaces = filteredSpaces.filter(space => 
            space.rating >= filters.rating!
          );
        }

        if (filters.amenities && filters.amenities.length > 0) {
          filteredSpaces = filteredSpaces.filter(space =>
            filters.amenities!.some(amenityId =>
              space.amenities.some(amenity => amenity.id === amenityId)
            )
          );
        }
      }

      setSpaces(filteredSpaces);
      return filteredSpaces;
    } catch (err) {
      setError('Failed to fetch spaces');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getSpace = async (id: string): Promise<Space | null> => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockSpaces.find(space => space.id === id) || null;
    } catch (err) {
      setError('Failed to fetch space details');
      return null;
    }
  };

  useEffect(() => {
    fetchSpaces();
  }, []);

  return {
    spaces,
    loading,
    error,
    fetchSpaces,
    getSpace
  };
};