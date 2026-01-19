import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/data";
import type { NavItem } from "@/lib/types";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const NavLink = ({ item }: { item: NavItem }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive = location.pathname === item.href;

    if (hasChildren) {
      return (
        <div
          className="relative"
          onMouseEnter={() => setOpenDropdown(item.label)}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <button
            className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "text-primary"
                : isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white hover:text-white/80"
            }`}
          >
            {item.label}
            <ChevronDown className="h-4 w-4" />
          </button>
          <AnimatePresence>
            {openDropdown === item.label && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-full z-50 min-w-[200px] rounded-lg bg-white p-2 text-foreground shadow-lg"
              >
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    to={child.href}
                    className="block rounded-md px-4 py-2 text-sm text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {child.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    return (
      <Link
        to={item.href}
        className={`px-4 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "text-primary"
            : isScrolled
              ? "text-foreground hover:text-primary"
              : "text-white hover:text-white/80"
        }`}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-xl font-bold text-primary-foreground">
                G
              </span>
            </div>
            <div className="flex flex-col">
              <span
                className={`text-lg font-bold ${isScrolled ? "text-foreground" : "text-white"}`}
              >
                Girikand
              </span>
              <span
                className={`text-xs ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}
              >
                Travels & Holidays
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.href}
                className={!isScrolled ? "text-white hover:text-white/80" : ""}
              >
                <NavLink item={item} />
              </div>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+912012345678"
              className="hidden items-center gap-2 md:flex"
            >
              <Phone
                className={`h-4 w-4 ${isScrolled ? "text-primary" : "text-white"}`}
              />
              <span
                className={`text-sm font-medium ${isScrolled ? "text-foreground" : "text-white"}`}
              >
                +91 20 1234 5678
              </span>
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/contact">Enquire Now</Link>
            </Button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X
                  className={`h-6 w-6 ${isScrolled ? "text-foreground" : "text-white"}`}
                />
              ) : (
                <Menu
                  className={`h-6 w-6 ${isScrolled ? "text-foreground" : "text-white"}`}
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t bg-background lg:hidden"
          >
            <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="rounded-lg px-4 py-3 text-foreground transition-colors hover:bg-sky"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-4 w-full">
                <Link to="/contact">Enquire Now</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
