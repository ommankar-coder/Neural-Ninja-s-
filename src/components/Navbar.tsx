import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink"; // ✅ FIXED
import logo from "../assets/skillsphere.jpeg";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Create Event", href: "/create-event", protected: true },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-t-0 border-x-0 rounded-none">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <img
            src={logo}
            alt="SkillSphere"
            className="w-9 h-9 rounded-xl object-cover shadow-md"
          />
          <span className="gradient-text">SkillSphere</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              protected={link.protected}
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              activeClassName="text-primary"
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button variant="outline" size="sm" className="gap-2 border-border hover:border-primary/50 hover:text-primary bg-transparent">
              <LogIn className="w-4 h-4" /> Log In
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="gradient" size="sm" className="gap-2">
              <UserPlus className="w-4 h-4" /> Sign Up Free
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden overflow-hidden glass-card border-t-0 rounded-none animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-4 flex flex-col gap-3">
            
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                protected={link.protected}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
                activeClassName="text-primary"
              >
                {link.label}
              </NavLink>
            ))}

            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" size="sm" className="w-full gap-2 border-border hover:border-primary/50 bg-transparent">
                  <LogIn className="w-4 h-4" /> Log In
                </Button>
              </Link>

              <Link to="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button variant="gradient" size="sm" className="w-full gap-2">
                  <UserPlus className="w-4 h-4" /> Sign Up
                </Button>
              </Link>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;