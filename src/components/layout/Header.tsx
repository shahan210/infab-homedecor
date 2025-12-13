import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Logo from "../../assests/Logo/infab_black.png";

const accessoriesSubmenu = [
  { name: "Comforter", href: "/accessories/comforter" },
  { name: "Bedcovers", href: "/accessories/bedcovers" },
  { name: "Decors", href: "/accessories/decors" },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Curtains & Blinds", href: "/curtains-blinds" },
  { name: "Sofas", href: "/sofas" },
  { name: "Mattress", href: "/mattress" },
  { name: "Accessories", href: "/accessories/comforter", hasSubmenu: true },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accessoriesOpen, setAccessoriesOpen] = useState(false);
  const location = useLocation();

  const isAccessoriesActive = location.pathname.startsWith('/accessories');

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 overflow-hidden aspect-auto">
            <img src={Logo} alt="Infab Homedecor" className="w-24"/>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navigation.map((item) => {
              if (item.hasSubmenu) {
                return (
                  <div
                    key={item.name}
                    className="relative group"
                    onMouseEnter={() => setAccessoriesOpen(true)}
                    onMouseLeave={() => setAccessoriesOpen(false)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
                        isAccessoriesActive
                          ? "text-gold"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                    >
                      {item.name}
                      <ChevronDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    {accessoriesOpen && (
                      <div className="absolute top-full left-0 pt-2 w-48">
                        <div className="bg-background border border-border rounded-md shadow-lg py-1">
                          {accessoriesSubmenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.href}
                              className={cn(
                                "block px-4 py-2 text-sm font-medium transition-colors duration-200",
                                location.pathname === subItem.href
                                  ? "text-gold bg-accent"
                                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
                              )}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
                    location.pathname === item.href
                      ? "text-gold"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                if (item.hasSubmenu) {
                  return (
                    <div key={item.name}>
                      <button
                        onClick={() => setAccessoriesOpen(!accessoriesOpen)}
                        className={cn(
                          "w-full flex items-center justify-between px-4 py-3 text-base font-medium transition-colors duration-200 rounded-md",
                          isAccessoriesActive
                            ? "text-gold bg-accent"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                      >
                        {item.name}
                        <ChevronDown className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          accessoriesOpen && "rotate-180"
                        )} />
                      </button>
                      {accessoriesOpen && (
                        <div className="ml-4 mt-1 space-y-1">
                          {accessoriesSubmenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.href}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setAccessoriesOpen(false);
                              }}
                              className={cn(
                                "block px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
                                location.pathname === subItem.href
                                  ? "text-gold bg-accent"
                                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
                              )}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 text-base font-medium transition-colors duration-200 rounded-md",
                      location.pathname === item.href
                        ? "text-gold bg-accent"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
