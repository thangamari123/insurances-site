import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, UserPlus, HeartPulse, Car, Home, Plane, X } from "lucide-react";
import { motion } from "motion/react";

export function PlansPage() {
  const [activeTab, setActiveTab] = useState("All Plans");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tabs = ["All Plans", "Life", "Health", "Motor", "Travel", "Home"];

  const plans = [
    {
      id: "life",
      title: "Life Insurance",
      description: "Financial protection for your family's future.",
      bullets: ["Life cover up to ₹5 Cr", "Tax benefits under 80C"],
      icon: UserPlus,
      iconColor: "text-white",
      bgColor: "bg-blue-600",
      shadowColor: "shadow-blue-500/30",
      path: "/services/life-insurance",
      category: "Life"
    },
    {
      id: "health",
      title: "Health Insurance",
      description: "Cashless treatment at 10,000+ hospitals.",
      bullets: ["Coverage up to ₹1 Cr", "Pre & post-hospitalization"],
      icon: HeartPulse,
      iconColor: "text-white",
      bgColor: "bg-emerald-500",
      shadowColor: "shadow-emerald-500/30",
      path: "/services/health-insurance",
      category: "Health"
    },
    {
      id: "motor",
      title: "Car Insurance",
      description: "Comprehensive protection for your vehicle.",
      bullets: ["Own damage cover", "Third-party liability"],
      icon: Car,
      iconColor: "text-white",
      bgColor: "bg-purple-400",
      shadowColor: "shadow-purple-500/30",
      path: "/services/auto-insurance",
      category: "Motor"
    },
    {
      id: "home",
      title: "Home Insurance",
      description: "Protect your home and valuables.",
      bullets: ["Natural calamity cover", "Burglary & theft cover"],
      icon: Home,
      iconColor: "text-white",
      bgColor: "bg-amber-400",
      shadowColor: "shadow-amber-500/30",
      path: "/services/home-insurance",
      category: "Home"
    },
    {
      id: "travel",
      title: "Travel Insurance",
      description: "Travel the world with confidence and peace of mind.",
      bullets: ["Medical emergencies abroad", "Trip cancellation cover"],
      icon: Plane,
      iconColor: "text-white",
      bgColor: "bg-sky-400",
      shadowColor: "shadow-sky-500/30",
      path: "/services/travel-insurance",
      category: "Travel"
    },
  ];

  const filteredPlans = plans.filter(plan => {
    const matchesTab = activeTab === "All Plans" || plan.category === activeTab;
    const matchesSearch = plan.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          plan.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-white min-h-screen pt-20 md:pt-24 pb-24 md:pb-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header Section */}
        <div className="flex items-center justify-between mt-4 md:mt-8 mb-2">
          {isSearchActive ? (
            <div className="w-full relative flex items-center h-12 mt-1 mb-1 animate-in fade-in slide-in-from-right-4 duration-300">
              <Search className="absolute left-3.5 text-slate-400 size-5" />
              <input 
                type="text" 
                autoFocus
                placeholder="Search plans..." 
                className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm md:text-base h-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                onClick={() => {
                  setIsSearchActive(false);
                  setSearchQuery("");
                }}
                className="absolute right-3 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-base md:text-3xl font-bold text-slate-900 font-heading">Plans</h1>
                <p className="text-slate-500 text-xs md:text-base mt-0.5 md:mt-1">Find the right plan for you</p>
              </div>
              <button 
                onClick={() => setIsSearchActive(true)}
                className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shrink-0 ml-4"
              >
                <Search className="size-5" />
              </button>
            </>
          )}
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 py-4 mb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-4 py-1.5 md:py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-white text-blue-600 border border-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-900 border border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Plans List */}
        <div className="space-y-4 md:space-y-6">
          {filteredPlans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                key={plan.id}
                className="bg-white rounded-[24px] p-5 md:p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex gap-4 md:gap-6"
              >
                {/* Icon Container */}
                <div className={`shrink-0 size-14 md:size-20 rounded-2xl ${plan.bgColor} ${plan.shadowColor} shadow-lg flex items-center justify-center`}>
                  <Icon className="size-6 md:size-8 text-white" strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 md:text-xl mb-1">{plan.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-3 md:mb-4">
                    {plan.description}
                  </p>
                  
                  <ul className="space-y-1.5 mb-4 md:mb-6">
                    {plan.bullets.map((bullet, i) => (
                      <li key={i} className="text-slate-500 text-xs md:text-sm flex items-center gap-2">
                        <span className="size-1 rounded-full bg-slate-300"></span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={plan.path}
                    className="inline-flex items-center gap-1.5 text-blue-600 font-bold text-xs md:text-sm hover:text-blue-700 transition-colors group"
                  >
                    View Details
                    <ArrowRight className="size-3.5 md:size-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
          
          {filteredPlans.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              No plans found for this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PlansPage;
