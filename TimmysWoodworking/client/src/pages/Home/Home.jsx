import AboutSection from './components/AboutSection.jsx';
import CTA from './components/CTA.jsx';
import Categories from './components/Categories.jsx';
import FeaturedProducts from './components/FeaturedProducts.jsx';
import Hero from './components/Hero.jsx';
import Testimonials from './components/Testimonials.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import FAQSection from '../../components/FAQSection.jsx';
import StatsGallery from './components/StatsGallery.jsx';

export default function Home() {
  return <><Hero /><StatsGallery /><FeaturedProducts /><Categories /><AboutSection /><WhyChooseUs /><Testimonials /><FAQSection compact /><CTA /></>;
}
