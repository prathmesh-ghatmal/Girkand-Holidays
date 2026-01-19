import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Destination } from '@/lib/types';

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

const sizeClasses = {
  small: 'aspect-[3/4]',
  medium: 'aspect-square md:aspect-[4/5]',
  large: 'aspect-[4/5] md:aspect-[3/4] md:row-span-2',
};

const DestinationCard = ({ destination, index }: DestinationCardProps) => {
  const size = destination.size || 'small';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-2xl ${sizeClasses[size]}`}
    >
      <Link to={`/tours?destination=${destination.name.toLowerCase()}`}>
        {/* Image */}
        <img
          src={destination.image}
          alt={destination.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="flex items-center gap-1 text-sm text-white/80">
            <MapPin className="h-4 w-4" />
            <span>{destination.country}</span>
          </div>
          <h3 className="mt-1 text-2xl font-bold text-white">{destination.name}</h3>
          <p className="mt-2 text-sm text-white/80">{destination.tourCount} Tours Available</p>

          {/* Hover Arrow */}
          <div className="mt-4 flex items-center gap-2 text-secondary opacity-0 transition-opacity group-hover:opacity-100">
            <span className="text-sm font-medium">Explore</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default DestinationCard;
