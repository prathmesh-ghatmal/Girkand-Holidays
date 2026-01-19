import { motion } from 'framer-motion';
import { Plane, Train, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { offerCategories } from '@/lib/data';

const iconMap: Record<string, React.ReactNode> = {
  Plane: <Plane className="h-5 w-5" />,
  Train: <Train className="h-5 w-5" />,
  Heart: <Heart className="h-5 w-5" />,
};

const TopOffers = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Special Deals
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Exclusive Offers for You
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Grab these limited-time deals and save big on your dream vacation.
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {offerCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              {/* Category Header */}
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {category.name}
                </h3>
              </div>

              {/* Offers List */}
              <div className="space-y-4">
                {category.offers.map((offer) => (
                  <Link
                    key={offer.id}
                    to="/tours"
                    className="group block rounded-xl bg-sky p-4 transition-all hover:bg-primary hover:text-primary-foreground"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{offer.title}</h4>
                        <p className="mt-1 text-sm opacity-80">
                          {offer.description}
                        </p>
                        <p className="mt-2 text-xs opacity-60">
                          Valid until {offer.validUntil}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">
                        {offer.discount}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopOffers;
