import About from '../../components/About';
import Testimonials from '../../components/Testimonials';
import { useEffect } from 'react';

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16">
      <About />
      <Testimonials />
    </div>
  );
}

export default AboutPage;
