import Hero from "../../components/Hero";
import FeaturedPlans from "../../components/FeaturedPlans";
import ClaimAndTrustFeatures from "../../components/ClaimAndTrustFeatures";
import About from "../../components/About";
import Claims from "../../components/Claims";
import Partners from "../../components/Partners";
import Testimonials from "../../components/Testimonials";
import FAQ from "../../components/FAQ";
import Contact from "../../components/Contact";
import ClaimSupportBannerMobile from "../../components/ClaimSupportBannerMobile";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <FeaturedPlans />
      <ClaimSupportBannerMobile />
      <ClaimAndTrustFeatures />
      <Partners />
      <About />
      <Claims />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}

export default Home;
