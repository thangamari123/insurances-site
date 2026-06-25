import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo (2).png";

export function Footer() {
  return (
    <footer className="hidden md:block bg-slate-950 text-slate-400 pt-12 md:pt-12 pb-28 md:pb-12 border-t border-slate-900 relative overflow-hidden">
      {/* Decorative dark glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-blue-500/10 blur-[100px] -z-10"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Full Footer for Desktop/Tablet */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center group mb-6 w-max">
              <img src={logo} alt="Trusted Insurance Logo" className="h-14 md:h-20 w-auto object-contain group-hover:scale-105 transition-transform bg-white rounded-xl p-2 md:p-3" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 font-medium pr-4">
              Providing enterprise-grade, comprehensive, and tailored insurance solutions to protect what matters most to you.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="size-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300">
                <Facebook className="size-4" />
              </a>
              <a href="#" className="size-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-400 hover:text-white transition-all duration-300">
                <Twitter className="size-4" />
              </a>
              <a href="#" className="size-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-teal-500 hover:border-teal-400 hover:text-white transition-all duration-300">
                <Linkedin className="size-4" />
              </a>
              <a href="#" className="size-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-pink-600 hover:border-pink-500 hover:text-white transition-all duration-300">
                <Instagram className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-100 font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Home</Link></li>
              <li><Link to="/#about" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> About Us</Link></li>
              <li><Link to="/plans" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Our Plans</Link></li>
              <li><Link to="/#claims" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Claims Assistance</Link></li>
              <li><Link to="/#testimonials" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Testimonials</Link></li>
              <li><Link to="/#faq" className="hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> FAQ</Link></li>
            </ul>
          </div>

          {/* Insurance Services */}
          <div>
            <h4 className="text-slate-100 font-heading font-bold text-lg mb-6">Insurance Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services/health-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Health Insurance</Link></li>
              <li><Link to="/services/life-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Life Insurance</Link></li>
              <li><Link to="/services/auto-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Auto Insurance</Link></li>
              <li><Link to="/services/travel-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Travel Insurance</Link></li>
              <li><Link to="/services/home-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Home Insurance</Link></li>
              <li><Link to="/services/business-insurance" className="hover:text-teal-400 transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> Business Insurance</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-slate-100 font-heading font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Subscribe to our newsletter to get latest updates and exclusive enterprise offers.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full h-12 px-5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
                required
              />
              <button 
                type="submit" 
                className="w-full h-12 rounded-xl premium-gradient text-white font-bold hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Compact Footer for Mobile */}
        <div className="md:hidden flex flex-col items-center text-center space-y-8 mb-8">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Trusted Insurance Logo" className="h-16 w-auto object-contain group-hover:scale-105 transition-transform bg-white rounded-xl p-2.5" />
          </Link>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
            <Link to="/plans" className="text-slate-300 hover:text-white transition-colors">Our Plans</Link>
            <Link to="/#claims" className="text-slate-300 hover:text-white transition-colors">Claims</Link>
            <Link to="/#faq" className="text-slate-300 hover:text-white transition-colors">FAQ</Link>
            <Link to="/#about" className="text-slate-300 hover:text-white transition-colors">About Us</Link>
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Facebook className="size-5" /></a>
            <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><Twitter className="size-5" /></a>
            <a href="#" className="text-slate-500 hover:text-teal-400 transition-colors"><Linkedin className="size-5" /></a>
            <a href="#" className="text-slate-500 hover:text-pink-500 transition-colors"><Instagram className="size-5" /></a>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-slate-500 text-center md:text-left font-medium">
            &copy; {new Date().getFullYear()} Trusted Insurance. All rights reserved. developed by <a href="https://www.rudrifix.com" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-400 hover:text-cyan-400 transition-colors duration-300">rudrifix</a>.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6 text-xs md:text-sm text-slate-500 font-medium">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
