import { motion } from 'framer-motion';
import DestinationCard from '@/components/cards/DestinationCard';
import { destinations } from '@/lib/data';

const DestinationGrid = () => {
  return (
    <section className="bg-sky py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Popular Destinations
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Where Would You Like to Go?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Explore our most sought-after destinations, from exotic beaches to
            cultural heritage sites, each offering unique experiences.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {destinations.map((destination, index) => (
            <div key={destination.id} className="break-inside-avoid">
              <DestinationCard destination={destination} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationGrid;
