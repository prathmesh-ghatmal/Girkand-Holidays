import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Star, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Tour } from '@/lib/types';

interface TourCardProps {
  tour: Tour;
  index: number;
}

const TourCard = ({ tour, index }: TourCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-lg transition-shadow hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {tour.discount && (
          <div className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">
            {tour.discount}% OFF
          </div>
        )}
        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm">
          <MapPin className="h-4 w-4 text-primary" />
          {tour.destination}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-secondary">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-semibold">{tour.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({tour.reviewCount} reviews)
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold text-foreground group-hover:text-primary">
          {tour.title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {tour.highlights.slice(0, 3).map((highlight) => (
            <span
              key={highlight}
              className="rounded-full bg-sky px-2 py-0.5 text-xs text-foreground"
            >
              {highlight}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{tour.duration}</span>
          </div>

          <div className="mt-3 flex items-end justify-between">
            <div>
              {tour.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(tour.originalPrice)}
                </span>
              )}
              <div className="text-xl font-bold text-primary">
                {formatPrice(tour.price)}
              </div>
              <span className="text-xs text-muted-foreground">per person</span>
            </div>
            <Button asChild size="sm">
              <Link to={`/tours/${tour.id}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TourCard;
