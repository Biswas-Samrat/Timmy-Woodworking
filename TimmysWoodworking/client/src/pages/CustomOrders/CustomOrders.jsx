import Hero from './components/Hero.jsx';
import CustomOrderForm from './components/CustomOrderForm.jsx';

export default function CustomOrders() {
  return (
    <>
      <Hero />
      <section className="section">
        <div className="container-page">
          <CustomOrderForm />
        </div>
      </section>
    </>
  );
}
