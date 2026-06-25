import { motion } from "motion/react";

export function Partners() {
  const partners = [
    "LIC",
    "HDFC Life",
    "ICICI Lombard",
    "Star Health",
    "Bajaj Allianz",
    "SBI Life",
    "Reliance General",
  ];

  const repeatedPartners = [...partners, ...partners, ...partners]; // Repeat more times to ensure screen is filled

  return (
    <section className="py-8 md:py-8 bg-white border-b border-slate-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">
          Our Trusted Insurance Partners
        </p>
        <div className="relative flex w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-16 before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-16 after:bg-gradient-to-l after:from-white after:to-transparent">
          <motion.div
            className="flex items-center gap-x-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
            animate={{ x: ["0%", "-33.333333%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 20,
            }}
          >
            {repeatedPartners.map((partner, index) => (
              <div key={index} className="text-xl font-bold text-slate-800 tracking-tight flex items-center whitespace-nowrap">
                <span className="text-blue-600 mr-1 opacity-80">
                  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                {partner}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Partners;
