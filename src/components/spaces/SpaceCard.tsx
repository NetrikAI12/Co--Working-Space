import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Star, Wifi, Coffee, Monitor } from 'lucide-react';
import { Space } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface SpaceCardProps {
  space: Space;
  onClick: () => void;
}

const spaceTypeLabels = {
  hot_desk: 'Hot Desk',
  dedicated_desk: 'Dedicated Desk',
  meeting_room: 'Meeting Room',
  private_office: 'Private Office',
  event_space: 'Event Space'
};

const amenityIcons = {
  wifi: Wifi,
  coffee: Coffee,
  monitor: Monitor,
  // Add more icon mappings as needed
};

export const SpaceCard: React.FC<SpaceCardProps> = ({ space, onClick }) => {
  const getAmenityIcon = (iconName: string) => {
    const IconComponent = amenityIcons[iconName as keyof typeof amenityIcons];
    return IconComponent || Monitor;
  };

  const formatPrice = (pricing: Space['pricing']) => {
    if (pricing.hourly) return `$${pricing.hourly}/hr`;
    if (pricing.daily) return `$${pricing.daily}/day`;
    if (pricing.weekly) return `$${pricing.weekly}/week`;
    if (pricing.monthly) return `$${pricing.monthly}/month`;
    return 'Contact for pricing';
  };

  return (
    <Card hover onClick={onClick} className="group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={space.images[0]}
          alt={space.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="info" size="sm">
            {spaceTypeLabels[space.type]}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 rounded-lg px-2 py-1">
          <span className="text-sm font-semibold text-gray-900">
            {formatPrice(space.pricing)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {space.name}
          </h3>
          <div className="flex items-center ml-2">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-medium text-gray-900">
              {space.rating}
            </span>
            <span className="ml-1 text-sm text-gray-500">
              ({space.reviewCount})
            </span>
          </div>
        </div>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{space.location.name}</span>
          <Users className="h-4 w-4 mr-1 ml-4" />
          <span className="text-sm">Up to {space.capacity} people</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {space.description}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {space.amenities.slice(0, 4).map((amenity) => {
            const Icon = getAmenityIcon(amenity.icon);
            return (
              <div 
                key={amenity.id}
                className="flex items-center text-xs text-gray-600 bg-gray-50 rounded-full px-2 py-1"
              >
                <Icon className="h-3 w-3 mr-1" />
                <span>{amenity.name}</span>
              </div>
            );
          })}
          {space.amenities.length > 4 && (
            <div className="text-xs text-gray-500 bg-gray-50 rounded-full px-2 py-1">
              +{space.amenities.length - 4} more
            </div>
          )}
        </div>

        {/* Status */}
        <div className="flex items-center justify-between">
          <Badge variant="success" size="sm">
            Available Now
          </Badge>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-blue-600 text-sm font-medium hover:text-blue-700"
          >
            View Details →
          </motion.button>
        </div>
      </div>
    </Card>
  );
};