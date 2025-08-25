import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Filter,
  X,
  Sliders
} from 'lucide-react';
import { SearchFilters as ISearchFilters, SpaceType } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface SearchFiltersProps {
  filters: ISearchFilters;
  onFiltersChange: (filters: ISearchFilters) => void;
  onSearch: () => void;
}

const spaceTypes: { value: SpaceType; label: string }[] = [
  { value: 'hot_desk', label: 'Hot Desk' },
  { value: 'dedicated_desk', label: 'Dedicated Desk' },
  { value: 'meeting_room', label: 'Meeting Room' },
  { value: 'private_office', label: 'Private Office' },
  { value: 'event_space', label: 'Event Space' }
];

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onFiltersChange,
  onSearch
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateFilter = (key: keyof ISearchFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      {/* Main Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div className="md:col-span-2">
          <Input
            label="Location"
            placeholder="City, neighborhood, or address"
            value={filters.location || ''}
            onChange={(e) => updateFilter('location', e.target.value)}
            icon={<MapPin />}
          />
        </div>
        <div>
          <Input
            label="Start Date"
            type="date"
            value={filters.startDate || ''}
            onChange={(e) => updateFilter('startDate', e.target.value)}
            icon={<Calendar />}
          />
        </div>
        <div>
          <Input
            label="Capacity"
            type="number"
            placeholder="Number of people"
            value={filters.capacity || ''}
            onChange={(e) => updateFilter('capacity', parseInt(e.target.value) || undefined)}
            icon={<Users />}
          />
        </div>
      </div>

      {/* Quick Filters & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center"
          >
            <Sliders className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
          
          {Object.keys(filters).length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-red-600 hover:text-red-700"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>

        <Button onClick={onSearch} className="flex items-center">
          <Search className="h-4 w-4 mr-2" />
          Search Spaces
        </Button>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="mt-6 pt-6 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Space Types */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Space Type
              </label>
              <div className="space-y-2">
                {spaceTypes.map((type) => (
                  <label key={type.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.spaceType?.includes(type.value) || false}
                      onChange={(e) => {
                        const currentTypes = filters.spaceType || [];
                        const newTypes = e.target.checked
                          ? [...currentTypes, type.value]
                          : currentTypes.filter(t => t !== type.value);
                        updateFilter('spaceType', newTypes);
                      }}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Price Range (per hour)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Min"
                  type="number"
                  value={filters.priceRange?.[0] || ''}
                  onChange={(e) => {
                    const min = parseInt(e.target.value) || 0;
                    const max = filters.priceRange?.[1] || 1000;
                    updateFilter('priceRange', [min, max]);
                  }}
                />
                <Input
                  placeholder="Max"
                  type="number"
                  value={filters.priceRange?.[1] || ''}
                  onChange={(e) => {
                    const min = filters.priceRange?.[0] || 0;
                    const max = parseInt(e.target.value) || 1000;
                    updateFilter('priceRange', [min, max]);
                  }}
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Minimum Rating
              </label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => updateFilter('rating', rating)}
                    className={`p-1 rounded ${
                      (filters.rating || 0) >= rating
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};