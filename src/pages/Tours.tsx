import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';
import TourCard from '@/components/cards/TourCard';
import { tours, destinations } from '@/lib/data';

const tourTypes = [
  { value: 'all', label: 'All Types' },
  { value: 'group', label: 'Group Tours' },
  { value: 'customized', label: 'Customized Tours' },
  { value: 'honeymoon', label: 'Honeymoon' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'pilgrimage', label: 'Pilgrimage' },
];

const durations = [
  { value: 'all', label: 'Any Duration' },
  { value: 'short', label: '1-5 Days' },
  { value: 'medium', label: '6-10 Days' },
  { value: 'long', label: '10+ Days' },
];

const priceRanges = [
  { value: 'all', label: 'Any Budget' },
  { value: 'budget', label: 'Under ₹50,000' },
  { value: 'mid', label: '₹50,000 - ₹1,00,000' },
  { value: 'premium', label: 'Above ₹1,00,000' },
];

const Tours = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const selectedType = searchParams.get('type') || 'all';
  const selectedDestination = searchParams.get('destination') || 'all';
  const selectedDuration = searchParams.get('duration') || 'all';
  const selectedPrice = searchParams.get('price') || 'all';

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      if (selectedType !== 'all' && tour.type !== selectedType) return false;
      if (selectedDestination !== 'all' && tour.destination.toLowerCase() !== selectedDestination) return false;
      // Duration filter logic would go here
      // Price filter logic would go here
      return true;
    });
  }, [selectedType, selectedDestination, selectedDuration, selectedPrice]);

  const activeFiltersCount = [selectedType, selectedDestination, selectedDuration, selectedPrice].filter(
    (f) => f !== 'all'
  ).length;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-primary pb-16 pt-32">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-4xl font-bold md:text-5xl"
          >
            Explore Our Tours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-2xl text-lg text-primary-foreground/80"
          >
            Discover curated travel experiences designed to create lifelong memories
          </motion.p>
        </div>
      </section>

      {/* Filters & Tours */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" onClick={clearFilters} className="gap-2">
                  <X className="h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Showing {filteredTours.length} tours
            </p>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 rounded-2xl border border-border bg-card p-6"
            >
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Destination Filter */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Destination
                  </label>
                  <select
                    value={selectedDestination}
                    onChange={(e) => updateFilter('destination', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground"
                  >
                    <option value="all">All Destinations</option>
                    {destinations.map((dest) => (
                      <option key={dest.id} value={dest.name.toLowerCase()}>
                        {dest.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tour Type Filter */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Tour Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => updateFilter('type', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground"
                  >
                    {tourTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration Filter */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Duration
                  </label>
                  <select
                    value={selectedDuration}
                    onChange={(e) => updateFilter('duration', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground"
                  >
                    {durations.map((duration) => (
                      <option key={duration.value} value={duration.value}>
                        {duration.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Filter */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Budget
                  </label>
                  <select
                    value={selectedPrice}
                    onChange={(e) => updateFilter('price', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground"
                  >
                    {priceRanges.map((price) => (
                      <option key={price.value} value={price.value}>
                        {price.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tours Grid */}
          {filteredTours.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTours.map((tour, index) => (
                <TourCard key={tour.id} tour={tour} index={index} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No tours found matching your criteria.
              </p>
              <Button onClick={clearFilters} className="mt-4">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Tours;
