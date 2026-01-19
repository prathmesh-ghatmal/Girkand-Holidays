import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TourCard from '@/components/cards/TourCard';
import { tours } from '@/lib/data';

const SignatureTours = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const featuredTours = tours.filter((tour) => tour.featured);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              Signature Experiences
            </span>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Our Best Selling Tours
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Handpicked tours loved by thousands of travelers. Quality, value,
              and unforgettable experiences guaranteed.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="-mx-4 flex gap-6 overflow-x-auto px-4 pb-4 scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {featuredTours.map((tour, index) => (
            <div
              key={tour.id}
              className="w-[340px] flex-shrink-0"
              style={{ scrollSnapAlign: 'start' }}
            >
              <TourCard tour={tour} index={index} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-8 text-center">
          <Button variant="outline" size="lg" asChild>
            <a href="/tours">View All Tours</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SignatureTours;
