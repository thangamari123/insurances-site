import { Activity, Heart, Car, Plane, Home, Briefcase, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Services() {
  const services = [
    {
      title: "Health Insurance",
      description: "Comprehensive medical coverage for you and your family's healthcare needs.",
      icon: Activity,
      path: "/services/health-insurance"
    },
    {
      title: "Life Insurance",
      description: "Secure your family's financial future with our flexible life insurance plans.",
      icon: Heart,
      path: "/services/life-insurance"
    },
    {
      title: "Auto Insurance",
      description: "Protect your vehicles against accidents, theft, and third-party liabilities.",
      icon: Car,
      path: "/services/auto-insurance"
    },
    {
      title: "Travel Insurance",
      description: "Travel with peace of mind with coverage for medical emergencies and trip cancellations.",
      icon: Plane,
      path: "/services/travel-insurance"
    },
    {
      title: "Home Insurance",
      description: "Safeguard your most valuable asset and belongings against unexpected damages.",
      icon: Home,
      path: "/services/home-insurance"
    },
    {
      title: "Business Insurance",
      description: "Tailored coverage solutions to protect your business operations and assets.",
      icon: Briefcase,
      path: "/services/business-insurance"
    },
    {
      title: "Family Insurance",
      description: "All-in-one protection plans designed specifically for modern families.",
      icon: Users,
      path: "/services/health-insurance"
    },
    {
      title: "Investment Plans",
      description: "Grow your wealth securely with our curated financial and investment planning.",
      icon: TrendingUp,
      path: "/services/life-insurance"
    },
  ];

  return (
    <section id="services" className="py-10 md:py-10 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">Our Offerings</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Comprehensive Insurance Services</h3>
          <p className="text-lg text-slate-600">
            We provide a wide range of insurance products from top providers to ensure you get the exact coverage you need.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group flex flex-col">
                <div className="size-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Icon className="size-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed grow">{service.description}</p>
                <Link to={service.path} className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors mt-auto w-fit">
                  Learn More <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
