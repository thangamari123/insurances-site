import { User, HeartPulse, Car, Home, Plane, Briefcase, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function FeaturedPlans() {
  const plans = [
    {
      title: "Life Insurance",
      description: "Secure your family's future",
      icon: User,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
      path: "/services/life-insurance",
    },
    {
      title: "Health Insurance",
      description: "Quality healthcare for you",
      icon: HeartPulse,
      iconColor: "text-emerald-500",
      iconBg: "bg-emerald-100",
      path: "/services/health-insurance",
    },
    {
      title: "Car Insurance",
      description: "Drive worry-free",
      icon: Car,
      iconColor: "text-indigo-500",
      iconBg: "bg-indigo-100",
      path: "/services/auto-insurance",
    },
    {
      title: "Home Insurance",
      description: "Protection for your home",
      icon: Home,
      iconColor: "text-amber-600",
      iconBg: "bg-orange-100",
      path: "/services/home-insurance",
    },
    {
      title: "Travel Insurance",
      description: "Safe travels, always",
      icon: Plane,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
      path: "/services/travel-insurance",
    },
    {
      title: "Business Insurance",
      description: "Protect your business",
      icon: Briefcase,
      iconColor: "text-purple-600",
      iconBg: "bg-purple-100",
      path: "/services/business-insurance",
    },
  ];

  return (
    <section className="pt-4 pb-8 md:py-8 bg-slate-50 relative z-10" id="plans">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-row items-center justify-between mb-6 md:mb-10 gap-4 max-w-4xl mx-auto">
          <h2 className="text-xl md:text-3xl font-heading font-extrabold text-slate-900">
            Our Plans
          </h2>
          <Link to="/plans" className="text-blue-600 font-bold hover:text-blue-700 transition-colors flex items-center text-sm md:text-base">
            View all
          </Link>
        </div>

        {/* Container for the plans */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              return (
                <Link to={plan.path} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-white rounded-[20px] p-4 flex items-center justify-between shadow-sm shadow-slate-200/50 hover:shadow-md transition-all group border border-slate-100"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`size-[52px] rounded-[16px] flex items-center justify-center shrink-0 ${plan.iconBg} group-hover:scale-105 transition-transform duration-300`}
                      >
                        <Icon className={`size-6 ${plan.iconColor}`} strokeWidth={2} />
                      </div>
                      
                      <div className="flex flex-col">
                        <h3 className="text-[15px] md:text-base font-bold text-slate-900 leading-tight mb-0.5">
                          {plan.title}
                        </h3>
                        <p className="text-[13px] text-slate-500 leading-tight">
                          {plan.description}
                        </p>
                      </div>
                    </div>
                    
                    <ChevronRight className="size-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedPlans;
