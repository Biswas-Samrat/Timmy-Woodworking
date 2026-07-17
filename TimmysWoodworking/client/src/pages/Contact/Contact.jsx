import BusinessInfo from './components/BusinessInfo.jsx';
import ContactForm from './components/ContactForm.jsx';
import Hero from './components/Hero.jsx';
import Map from './components/Map.jsx';
import FAQSection from '../../components/FAQSection.jsx';
export default function Contact() {
  return <><Hero /><section className="section"><div className="container-page"><div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]"><ContactForm /><BusinessInfo /></div><Map /></div></section><FAQSection compact /></>;
}
