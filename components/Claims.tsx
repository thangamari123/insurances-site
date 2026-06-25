import { FileText, Upload, ShieldCheck, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useEffect } from "react";

export function Claims() {
  const steps = [
    {
      title: "Claim Registration",
      description: "Intimate your claim online or via our 24/7 toll-free helpline number immediately.",
      icon: FileText,
    },
    {
      title: "Document Submission",
      description: "Upload necessary documents securely through our portal for quick processing.",
      icon: Upload,
    },
    {
      title: "Verification Process",
      description: "Our dedicated surveyor verifies the documents and assesses the claim smoothly.",
      icon: ShieldCheck,
    },
    {
      title: "Claim Settlement",
      description: "Receive the approved claim amount directly in your bank account hassle-free.",
      icon: CheckCircle,
    },
  ];

  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const container = carouselRef.current;
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // 260px card width + 16px gap
          container.scrollBy({ left: 276, behavior: 'smooth' });
        }
      }
    }, 3500); // Slide every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="claims" className="py-12 md:py-12 bg-slate-900 text-white relative overflow-hidden">
      {/* Premium Dark Background Elements */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay -z-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-cyan-300 text-sm font-bold tracking-widest uppercase mb-4 border border-blue-500/30">
            Hassle-Free Process
          </span>
          <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight">Simple 4-Step Claims Timeline</h3>
          <p className="text-lg text-slate-300 font-medium">
            We understand that filing a claim can be stressful. Our automated enterprise system ensures a smooth, transparent, and ultra-fast settlement process.
          </p>
        </div>

        {/* Mobile App Style: Horizontal Swipeable Cards (Auto-sliding) */}
        <div 
          ref={carouselRef}
          className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 px-4 -mx-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                key={idx} 
                className="shrink-0 w-[260px] snap-center bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-[28px] p-6 relative flex flex-col items-start text-left"
              >
                <div className="flex items-center justify-between w-full mb-5">
                  <div className="size-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center shadow-inner">
                    <Icon className="size-7 text-cyan-400" strokeWidth={1.5} />
                  </div>
                  <div className="h-8 px-3 premium-gradient rounded-full shadow-lg flex items-center justify-center font-bold text-[11px] text-white uppercase tracking-wide">
                    Step {idx + 1}
                  </div>
                </div>
                <h4 className="text-[17px] font-heading font-bold mb-2 text-white leading-tight">{step.title}</h4>
                <p className="text-slate-400 text-[13px] leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line for desktop */}
          <div className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-600/50 via-cyan-500/50 to-teal-500/50 z-0" />
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                key={idx} 
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="size-24 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-700/50 flex items-center justify-center mb-6 shadow-2xl relative group-hover:-translate-y-2 transition-transform duration-300 group-hover:border-cyan-500/50">
                  <Icon className="size-10 text-cyan-400 group-hover:text-cyan-300 transition-colors" strokeWidth={1.5} />
                  <div className="absolute -top-3 -right-3 size-8 premium-gradient rounded-full shadow-lg flex items-center justify-center font-bold text-sm text-white">
                    {idx + 1}
                  </div>
                </div>
                <h4 className="text-xl font-heading font-bold mb-3 text-slate-100">{step.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <a href="#contact" className="inline-flex items-center justify-center h-14 px-10 rounded-full premium-gradient text-white font-bold hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1">
            File a Claim Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Claims;
