import Layout from '@/components/layout/Layout';
import Hero from '@/components/sections/Hero';
import DestinationGrid from '@/components/sections/DestinationGrid';
import SignatureTours from '@/components/sections/SignatureTours';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import TopOffers from '@/components/sections/TopOffers';
import Testimonials from '@/components/sections/Testimonials';
import Newsletter from '@/components/sections/Newsletter';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <DestinationGrid />
      <SignatureTours />
      <WhyChooseUs />
      <TopOffers />
      <Testimonials />
      <Newsletter />
    </Layout>
  );
};

export default Index;
