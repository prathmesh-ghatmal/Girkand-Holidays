import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Award, Shield, HeartHandshake } from 'lucide-react';
import { trustBadges } from '@/lib/data';

const iconMap: Record<string, React.ReactNode> = {
  Calendar: <Calendar className="h-8 w-8" />,
  Users: <Users className="h-8 w-8" />,
  MapPin: <MapPin className="h-8 w-8" />,
  Award: <Award className="h-8 w-8" />,
};

const additionalFeatures = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Safe & Secure',
    description: 'Your safety is our top priority with 24/7 support',
  },
  {
    icon: <HeartHandshake className="h-6 w-6" />,
    title: 'Personalized Service',
    description: 'Dedicated travel experts for your unique needs',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-primary py-20 text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
            Why Girikand?
          </span>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Trusted by 50,000+ Travelers
          </h2>
          <p className="mx-auto max-w-2xl text-primary-foreground/80">
            With over 15 years of experience, we've mastered the art of creating
            seamless, memorable travel experiences.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground/10 text-secondary">
                {iconMap[badge.icon]}
              </div>
              <div className="mb-2 text-4xl font-bold text-secondary">
                {badge.stat}
              </div>
              <h3 className="text-lg font-semibold">{badge.title}</h3>
              <p className="mt-1 text-sm text-primary-foreground/70">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="grid gap-6 md:grid-cols-2">
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 rounded-2xl bg-primary-foreground/5 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-lg font-semibold">{feature.title}</h4>
                <p className="mt-1 text-sm text-primary-foreground/70">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
