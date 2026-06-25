import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, ShieldCheck, Clock, Users, Star, HeartPulse, Car, Home, Plane, Briefcase } from "lucide-react";

export function ServicePage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  const serviceData: Record<
    string,
    { title: string; description: string; features: string[]; icon: any; colorClass: string; calcType: 'life' | 'health' | 'motor' }
  > = {
    "life-insurance": {
      title: "Life Insurance",
      description: "Secure your family's future with our life cover plans.",
      features: [
        "Life cover up to ₹5 Crore",
        "Tax benefits under Section 80C",
        "Affordable monthly premiums",
        "Flexible payout options",
      ],
      icon: HeartPulse, // Matching the image which showed a heart pulse
      colorClass: "bg-blue-600 text-white shadow-blue-500/40",
      calcType: 'life'
    },
    "health-insurance": {
      title: "Health Insurance",
      description: "Get access to the best medical care without worrying about the cost.",
      features: [
        "Cashless treatment at 10,000+ hospitals",
        "Coverage up to ₹1 Crore",
        "No claim bonus",
        "Pre & post-hospitalization",
      ],
      icon: HeartPulse,
      colorClass: "bg-emerald-500 text-white shadow-emerald-500/40",
      calcType: 'health'
    },
    "auto-insurance": {
      title: "Car Insurance",
      description: "Comprehensive protection for your vehicle.",
      features: [
        "Zero depreciation cover",
        "24/7 roadside assistance",
        "Engine protection cover",
        "Quick claim settlement",
      ],
      icon: Car,
      colorClass: "bg-purple-500 text-white shadow-purple-500/40",
      calcType: 'motor'
    },
    "home-insurance": {
      title: "Home Insurance",
      description: "Protect your home and valuables.",
      features: [
        "Natural calamity cover",
        "Burglary & theft cover",
        "Alternative accommodation cost",
        "Valuables protection",
      ],
      icon: Home,
      colorClass: "bg-amber-500 text-white shadow-amber-500/40",
      calcType: 'life'
    },
    "travel-insurance": {
      title: "Travel Insurance",
      description: "Travel the world with confidence.",
      features: [
        "Global medical coverage",
        "Trip cancellation cover",
        "Flight delay compensation",
        "Loss of passport cover",
      ],
      icon: Plane,
      colorClass: "bg-sky-500 text-white shadow-sky-500/40",
      calcType: 'life'
    },
    "business-insurance": {
      title: "Business Insurance",
      description: "Protect your business from unexpected risks.",
      features: [
        "Property damage coverage",
        "Public liability",
        "Professional indemnity",
        "Workers compensation",
      ],
      icon: Briefcase,
      colorClass: "bg-slate-700 text-white shadow-slate-500/40",
      calcType: 'life'
    },
  };

  const data = serviceData[serviceId || ""] || serviceData["life-insurance"];
  const Icon = data.icon;

  // Calculator State
  const [val1, setVal1] = useState(50); // Represents 50,00,000 for life
  const [val2, setVal2] = useState(20); // Represents 20 years

  const formatCurrency = (val: number) => {
    return `₹ ${val},00,000`;
  };

  const calculatePremium = () => {
    // Dummy logic for premium calculation
    let base = 1000;
    if (data.calcType === 'life') {
      base = val1 * 20 + (40 - val2) * 12;
    } else if (data.calcType === 'health') {
      base = val1 * 150 + val2 * 50;
    } else {
      base = val1 * 300;
    }
    return `₹ ${base.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-20 md:pt-28 pb-32 font-sans">
      <div className="container mx-auto px-4 max-w-2xl">
        
        {/* Page Header */}
        <div className="flex items-center gap-4 mb-6 md:mb-8 mt-2 md:mt-0">
          <button 
            onClick={() => navigate(-1)} 
            className="size-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-base md:text-2xl font-bold text-slate-900 font-heading">{data.title}</h1>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-6 relative">
          {/* Floating Icon */}
          <div className={`absolute -top-4 -right-2 md:-right-6 size-12 md:size-16 rounded-2xl ${data.colorClass} shadow-lg flex items-center justify-center rotate-3`}>
            <Icon className="size-6 md:size-8" strokeWidth={2.5} />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-2 font-heading">{data.title}</h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-6 max-w-[85%]">
            {data.description}
          </p>

          <ul className="space-y-4">
            {data.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5">
                  <svg className="size-4 text-emerald-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-slate-600 font-medium text-sm md:text-base">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why Choose Us Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-5 font-heading">Why Choose Us?</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <ShieldCheck className="size-4 text-blue-500" />
              <span className="text-slate-600 font-medium text-sm md:text-base">98.7% Claim Settlement Ratio</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-4 text-blue-500" />
              <span className="text-slate-600 font-medium text-sm md:text-base">24x7 Customer Support</span>
            </li>
            <li className="flex items-center gap-3">
              <Users className="size-4 text-blue-500" />
              <span className="text-slate-600 font-medium text-sm md:text-base">Trusted by 10M+ Customers</span>
            </li>
            <li className="flex items-center gap-3">
              <Star className="size-4 text-blue-500" />
              <span className="text-slate-600 font-medium text-sm md:text-base">20+ Years of Trust & Service</span>
            </li>
          </ul>
        </div>

        {/* Plan Calculator */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 font-heading">Plan Calculator</h3>
          
          {/* Slider 1 */}
          <div className="mb-6">
            <div className="flex justify-between items-end mb-3">
              <label className="text-sm font-medium text-slate-500">Sum Assured</label>
              <span className="text-base font-bold text-slate-900">{formatCurrency(val1)}</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="200" 
              value={val1} 
              onChange={(e) => setVal1(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Slider 2 */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-3">
              <label className="text-sm font-medium text-slate-500">Policy Term</label>
              <span className="text-base font-bold text-slate-900">{val2} Years</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="40" 
              value={val2} 
              onChange={(e) => setVal2(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="border-t border-slate-100 pt-4 mb-6">
            <p className="text-sm font-medium text-slate-500 mb-1">Your Estimated Premium</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-500">{calculatePremium()}</span>
              <span className="text-sm font-medium text-emerald-500">/month</span>
            </div>
          </div>

          <button className="w-full h-14 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-bold text-base shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all">
            Get a Quote
          </button>
        </div>

      </div>
    </div>
  );
}

export default ServicePage;
