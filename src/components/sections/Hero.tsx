import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { heroSearchSuggestions } from '@/lib/data';

const heroImages = [
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1920&q=80',
  'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80',
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [searchPlaceholder, setSearchPlaceholder] = useState(0);

  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(imageInterval);
  }, []);

  useEffect(() => {
    const placeholderInterval = setInterval(() => {
      setSearchPlaceholder((prev) => (prev + 1) % heroSearchSuggestions.length);
    }, 3000);
    return () => clearInterval(placeholderInterval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={heroImages[currentImage]}
            alt="Travel destination"
            className="h-full w-full object-cover"
          />
          <div className="gradient-overlay absolute inset-0" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4 inline-block rounded-full bg-secondary px-4 py-1 text-sm font-medium text-secondary-foreground"
            >
              ✈️ 15+ Years of Creating Memories
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
            >
              Discover the World with{" "}
              <span className="text-secondary">Girikand</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8 text-lg text-white/90 md:text-xl"
            >
              From the backwaters of Kerala to the peaks of the Swiss Alps, we
              craft journeys that turn into lifelong memories.
            </motion.p>

            {/* Search Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur-md md:p-6"
            >
              <div className="grid gap-4 md:grid-cols-4">
                <div className="relative md:col-span-2">
                  <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={heroSearchSuggestions[searchPlaceholder]}
                    className="h-12 border-0 bg-sky pl-10 text-foreground"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="When?"
                    className="h-12 border-0 bg-sky pl-10 text-foreground"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Travelers"
                    className="h-12 border-0 bg-sky pl-10 text-foreground"
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                  {["Europe", "Kerala", "Dubai", "Rajasthan"].map((tag) => (
                    <span
                      key={tag}
                      className="cursor-pointer rounded-full bg-sky px-3 py-1 text-sm text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button size="lg" className="gap-2">
                  <Search className="h-5 w-5" />
                  Search Tours
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentImage ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
