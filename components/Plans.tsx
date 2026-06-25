import { Users, HeartPulse, Car, Umbrella, Home, Briefcase, Plane, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function Plans() {
  const plans = [
    {
      title: "Life Insurance",
      description: "Secure your family's future and fulfill their dreams.",
      icon: Users,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
      path: "/services/life-insurance",
    },
    {
      title: "Health Insurance",
      description: "Cashless treatment and complete medical care.",
      icon: HeartPulse,
      iconColor: "text-cyan-500",
      bgColor: "bg-cyan-50",
      path: "/services/health-insurance",
    },
    {
      title: "Vehicle Insurance",
      description: "Comprehensive protection for your car and bike.",
      icon: Car,
      iconColor: "text-teal-500",
      bgColor: "bg-teal-50",
      path: "/services/auto-insurance",
    },
    {
      title: "Term Insurance",
      description: "Affordable plans that secure your family's future.",
      icon: Umbrella,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50/50",
      path: "/services/life-insurance",
    },
    {
      title: "Home Insurance",
      description: "Safeguard your most valuable asset against damages.",
      icon: Home,
      iconColor: "text-cyan-600",
      bgColor: "bg-cyan-50/50",
      path: "/services/home-insurance",
    },
    {
      title: "Business Insurance",
      description: "Protect your business from unexpected risks.",
      icon: Briefcase,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50/50",
      path: "/services/business-insurance",
    },
    {
      title: "Travel Insurance",
      description: "Travel the world with confidence and peace of mind.",
      icon: Plane,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
      path: "/services/travel-insurance",
    },
    {
      title: "Investment Plans",
      description: "Grow your wealth with our expert investment options.",
      icon: TrendingUp,
      iconColor: "text-cyan-500",
      bgColor: "bg-cyan-50",
      path: "/services/life-insurance",
    },
  ];

  return (
    <section className="py-10 md:py-12 bg-slate-50 relative overflow-hidden" id="plans">
      {/* Decorative Blobs */}
      <div className="absolute top-40 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-[80px] -z-10" />
      <div className="absolute bottom-40 right-0 w-72 h-72 bg-teal-400/10 rounded-full blur-[80px] -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-widest uppercase mb-4">
            Insurance Categories
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
            Plans for Every Need
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Choose from a wide range of premium insurance plans designed to offer maximum protection for you and your loved ones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={index}
                className="glass-card p-6 md:p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className={`size-16 md:size-20 rounded-full flex items-center justify-center mb-5 md:mb-6 ${plan.bgColor} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`size-8 md:size-10 ${plan.iconColor}`} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg md:text-xl font-heading font-bold text-slate-900 mb-3">{plan.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 grow">
                  {plan.description}
                </p>
                <Link
                  to={plan.path}
                  className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:text-cyan-500 transition-colors mt-auto"
                >
                  Explore Plan{" "}
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Plans;
