import { useState } from "react";
import { NavbarData } from "../data/Navbar";
import { NavLink } from "react-router-dom";
import { Menu, X, Home, FileText, Sparkles } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const getIcon = (title) => {
    switch (title.toLowerCase()) {
      case "home":
        return <Home size={20} className="mr-2" />;
      case "paste":
        return <FileText size={20} className="mr-2" />;
      default:
        return null;
    }
  };

  return (
    <nav className="w-full h-[70px] glass-effect border-b border-white/10 backdrop-blur-xl sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          {/* Logo/Brand Section */}
          <NavLink
            to="/"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative">
              <Sparkles className="text-[#14A0A2] group-hover:text-[#0C7779] transition-colors duration-300" size={28} />
              <div className="absolute inset-0 bg-[#0C7779]/20 rounded-full blur-lg group-hover:bg-[#14A0A2]/20 transition-all duration-300"></div>
            </div>
            <span className="text-white font-bold text-xl sm:text-2xl bg-gradient-to-r from-[#14A0A2] via-[#0C7779] to-[#14A0A2] bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
              PasteApp
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {NavbarData.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center px-5 py-2.5 rounded-xl font-medium text-base transition-all duration-300 relative group ${
                    isActive
                      ? "text-white bg-gradient-to-r from-[#0C7779] to-[#14A0A2] shadow-lg glow-effect"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                {getIcon(link.title)}
                <span className="relative z-10">{link.title}</span>
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0C7779]/20 to-[#14A0A2]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></span>
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="transition-transform duration-300 rotate-90" />
            ) : (
              <Menu size={24} className="transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? "max-h-64 opacity-100 mt-4"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 pb-4">
            {NavbarData.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-xl font-medium text-base transition-all duration-300 ${
                    isActive
                      ? "text-white bg-gradient-to-r from-[#0C7779] to-[#14A0A2] shadow-lg glow-effect"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                {getIcon(link.title)}
                {link.title}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
