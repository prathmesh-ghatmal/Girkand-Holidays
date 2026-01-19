import { motion } from 'framer-motion';
import { Target, Eye, Heart, Clock } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { teamMembers, milestones, trustBadges } from '@/lib/data';

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary pb-20 pt-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-white" />
          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-white" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-primary-foreground">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-4xl font-bold md:text-5xl"
          >
            About Girikand Travels
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-2xl text-lg text-primary-foreground/80"
          >
            Creating unforgettable travel experiences since 2008
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
                Our Story
              </span>
              <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                A Journey of Passion & Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2008 in the vibrant city of Pune, Girikand Travels
                  began with a simple vision: to make world-class travel
                  experiences accessible to everyone.
                </p>
                <p>
                  What started as a small family business has grown into one of
                  Maharashtra's most trusted travel companies, serving over
                  50,000 happy travelers across the globe.
                </p>
                <p>
                  Our name "Girikand" means "mountain peak" in Sanskrit,
                  symbolizing our commitment to reaching new heights in
                  customer satisfaction and travel excellence.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
                alt="Travel journey"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-sky py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: <Target className="h-8 w-8" />,
                title: 'Our Mission',
                description:
                  'To create seamless, memorable travel experiences that inspire exploration and build lasting memories for every traveler.',
              },
              {
                icon: <Eye className="h-8 w-8" />,
                title: 'Our Vision',
                description:
                  "To be India's most trusted travel partner, known for quality, innovation, and exceptional customer care.",
              },
              {
                icon: <Heart className="h-8 w-8" />,
                title: 'Our Values',
                description:
                  'Integrity, customer-first approach, attention to detail, and a genuine passion for travel guide everything we do.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-card p-8 text-center shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              Our Team
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Meet the Experts
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Dedicated professionals who make your dream vacations a reality
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center"
              >
                <div className="mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-primary">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
              Our Journey
            </span>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Milestones & Achievements
            </h2>
          </motion.div>

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-primary-foreground/20" />
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative mb-8 flex items-center gap-8 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="rounded-xl bg-primary-foreground/10 p-6">
                    <span className="text-2xl font-bold text-secondary">
                      {milestone.year}
                    </span>
                    <h3 className="mt-2 font-bold">{milestone.title}</h3>
                    <p className="mt-1 text-sm text-primary-foreground/70">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-secondary" />
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
