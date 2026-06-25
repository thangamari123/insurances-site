import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import aboutMeImg from "../assets/about-me.webp";

export function About() {
  const features = [
    "Trusted Industry Advisors",
    "Tailored Coverage Options",
    "Lightning-fast Policy Processing",
    "24/7 Dedicated Claim Support",
    "100% Transparent Guidance"
  ];

  return (
    <section id="about" className="py-12 md:py-12 bg-white relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-400/5 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square sm:aspect-video md:aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-[32px] overflow-hidden shadow-2xl shadow-blue-900/10">
              <img 
                src={aboutMeImg} 
                alt="About Me" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 premium-gradient mix-blend-overlay opacity-20"></div>
            </div>
            
            {/* Floating Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 md:-right-12 w-64 glass-card p-8 border border-white z-10 hidden md:block"
            >
              <p className="text-4xl font-heading font-bold mb-2 premium-gradient-text">15+</p>
              <p className="text-slate-700 font-medium text-sm leading-relaxed">Years of Excellence in Insurance Services</p>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-widest uppercase mb-4">
                About
              </span>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6 leading-tight">
                Your Trusted Partner in Financial Protection
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                We are a leading enterprise insurance advisory firm committed to providing comprehensive protection solutions. We leverage technology to simplify insurance and secure your financial future.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-6 mb-10">
              <div className="bg-slate-50/80 hover:bg-slate-50 p-4 md:p-6 rounded-[24px] border border-slate-100 transition-colors flex flex-col items-center text-center md:items-start md:text-left">
                <div className="size-12 md:size-12 bg-white shadow-sm rounded-2xl flex items-center justify-center mb-3 md:mb-5 text-blue-600">
                   <ShieldCheck className="size-6" />
                </div>
                <h4 className="text-[13px] sm:text-[15px] md:text-xl font-heading font-bold text-slate-900 mb-1 md:mb-3 leading-tight">Enterprise<br className="md:hidden"/> Security</h4>
                <p className="hidden md:block text-slate-500 md:text-slate-600 text-[13px] md:text-sm leading-relaxed">Bank-grade security protocols to ensure your sensitive data is always protected.</p>
              </div>
              <div className="bg-slate-50/80 hover:bg-slate-50 p-4 md:p-6 rounded-[24px] border border-slate-100 transition-colors flex flex-col items-center text-center md:items-start md:text-left">
                <div className="size-12 md:size-12 bg-white shadow-sm rounded-2xl flex items-center justify-center mb-3 md:mb-5 text-teal-600">
                   <Zap className="size-6" />
                </div>
                <h4 className="text-[13px] sm:text-[15px] md:text-xl font-heading font-bold text-slate-900 mb-1 md:mb-3 leading-tight">Instant<br className="md:hidden"/> Claims</h4>
                <p className="hidden md:block text-slate-500 md:text-slate-600 text-[13px] md:text-sm leading-relaxed">AI-powered claim processing engine designed to approve eligible claims instantly.</p>
              </div>
            </div>

            <div className="bg-slate-50/60 p-2 md:p-0 md:bg-transparent rounded-[28px] md:rounded-none">
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 md:gap-4 md:space-y-0">
                {features.map((feature, idx) => (
                  <motion.li 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (idx * 0.1), duration: 0.4 }}
                    key={idx} 
                    className="flex items-center text-slate-700 font-semibold md:font-medium bg-white p-3.5 rounded-[20px] md:bg-transparent md:p-0 md:rounded-none shadow-sm md:shadow-none border border-slate-100/50 md:border-none"
                  >
                    <div className="size-8 md:size-6 rounded-full bg-blue-50 md:bg-blue-100 text-blue-600 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                      <CheckCircle2 className="size-[18px] md:size-4" />
                    </div>
                    <span className="text-[13px] md:text-base leading-tight">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
