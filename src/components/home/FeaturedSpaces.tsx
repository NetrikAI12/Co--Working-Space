import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSpaces } from '../../hooks/useSpaces';
import { SpaceCard } from '../spaces/SpaceCard';
import { Button } from '../ui/Button';

interface FeaturedSpacesProps {
  onSpaceClick: (spaceId: string) => void;
  onViewAll: () => void;
}

export const FeaturedSpaces: React.FC<FeaturedSpacesProps> = ({ 
  onSpaceClick, 
  onViewAll 
}) => {
  const { spaces, loading } = useSpaces();

  if (loading) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading featured spaces...</p>
          </div>
        </div>
      </section>
    );
  }

  const featuredSpaces = spaces.slice(0, 6);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Featured{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
              Spaces
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our most popular and highly-rated office spaces, 
            carefully curated for the best booking experience.
          </p>
        </motion.div>

        {/* Spaces Grid */}
        {featuredSpaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredSpaces.map((space, index) => (
              <motion.div
                key={space.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <SpaceCard
                  space={space}
                  onClick={() => onSpaceClick(space.id)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl text-gray-300 mb-4">🏢</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No spaces available</h3>
            <p className="text-gray-600">Check back later for new listings.</p>
          </div>
        )}

        {/* View All Button */}
        {featuredSpaces.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Button
              size="lg"
              variant="outline"
              onClick={onViewAll}
              className="inline-flex items-center"
            >
              View All Spaces
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};