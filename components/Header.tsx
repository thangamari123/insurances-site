import { Menu, X, Phone, ChevronDown, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import logo from "../assets/logo (2).png";
import { NotificationBell } from "./NotificationBell";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === "/";
  const headerBgClass = isScrolled || !isHome 
    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-2' 
    : 'bg-transparent py-4';

  const services = [
    { name: "Life Insurance", path: "/services/life-insurance" },
    { name: "Health Insurance", path: "/services/health-insurance" },
    { name: "Auto Insurance", path: "/services/auto-insurance" },
    { name: "Home Insurance", path: "/services/home-insurance" },
    { name: "Business Insurance", path: "/services/business-insurance" },
    { name: "Travel Insurance", path: "/services/travel-insurance" },
  ];

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${headerBgClass}`}>
      <div className="container mx-auto px-4 max-w-7xl h-16 md:h-20 flex items-center justify-between">
        {/* Mobile Left: Menu */}
        <button
          className="md:hidden p-2 -ml-2 text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>

        <Link to="/" className="flex items-center group mx-auto md:mx-0">
          <img src={logo} alt="Trusted Insurance Logo" className="h-12 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center h-full">
          <Link
            to="/about"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors tracking-wide"
          >
            About
          </Link>

          {/* Plans Dropdown */}
          <div
            className="relative h-full flex items-center group"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <Link
              to="/plans"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors tracking-wide flex items-center gap-1"
            >
              Plans <ChevronDown className={`size-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
            </Link>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 w-64 glass-card py-2 z-50 mt-2"
                >
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      to={service.path}
                      className="block px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50/50 hover:text-blue-600 transition-colors"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/#claims"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors tracking-wide"
          >
            Claims
          </Link>
          <Link
            to="/#testimonials"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors tracking-wide"
          >
            Testimonials
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-3 border-r border-slate-200/60 pr-6">
            <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Phone className="size-4 text-slate-700" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                24/7 Support
              </span>
              <a
                href="tel:+919597928789"
                className="text-sm font-heading font-bold text-slate-900 hover:text-blue-600 transition-colors"
              >
                +91 95979 28789
              </a>
            </div>
          </div>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full premium-gradient text-white font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 text-sm hover:-translate-y-0.5"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Right: Bell */}
        <NotificationBell />
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200/50 bg-white/95 backdrop-blur-xl shadow-2xl absolute w-full left-0 overflow-hidden"
          >
            <nav className="flex flex-col py-6 px-4 space-y-5">
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-heading font-semibold text-slate-800 hover:text-blue-600 transition-colors"
              >
                About
              </Link>

              <div className="flex flex-col space-y-3">
                <Link
                  to="/plans"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-heading font-semibold text-slate-800 flex items-center justify-between hover:text-blue-600 transition-colors"
                >
                  Plans
                </Link>
                <div className="pl-4 flex flex-col space-y-3 border-l-2 border-slate-100">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      to={service.path}
                      className="text-base font-medium text-slate-600 hover:text-blue-600 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/#claims"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-heading font-semibold text-slate-800 hover:text-blue-600 transition-colors"
              >
                Claims
              </Link>
              <Link
                to="/#testimonials"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-heading font-semibold text-slate-800 hover:text-blue-600 transition-colors"
              >
                Testimonials
              </Link>

              <div className="pt-6 border-t border-slate-100 flex flex-col gap-5 mt-2">
                <Link
                  to="/#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center h-14 w-full rounded-full premium-gradient text-white font-bold transition-all shadow-md"
                >
                  Get a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
