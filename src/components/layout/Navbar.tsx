import { useQueryClient } from "@tanstack/react-query";
import { preloadCategory } from "@/lib/preload";
import { CATEGORIES } from "@/lib/categories";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Fish, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/cart-context";
import { SearchDialog } from "@/components/search/SearchDialog";
import { SearchTrigger, SearchBar } from "@/components/search/SearchTrigger";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categoryLinks = [
  CATEGORIES.acessorios, CATEGORIES.alimentacao, CATEGORIES["alimentacao-congelada"],
  CATEGORIES.aquarios, CATEGORIES.aquecimento, CATEGORIES.co2, CATEGORIES.condicionadores,
  CATEGORIES.fertilizantes, CATEGORIES.iluminacao, CATEGORIES.filtragem, CATEGORIES["jix-sobo"],
  CATEGORIES.peixes, { path: "/plantas", label: "Plantas" }, CATEGORIES.substratos,
  CATEGORIES["testes-medicamentos"], CATEGORIES["troncos-rochas"],
];

const Navbar = () => {
  const client = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { totalItems, setIsOpen: setCartOpen } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full gradient-ocean flex items-center justify-center shadow-glow group-hover:scale-110 transition-bounce">
              <Fish className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading text-xl font-semibold text-foreground hidden sm:block tracking-tight">
              AquaBila
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-body text-sm transition-smooth ${
                location.pathname === "/"
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              Início
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`px-4 py-2 rounded-lg font-body text-sm transition-smooth inline-flex items-center gap-1 ${
                    categoryLinks.some((l) => location.pathname === l.path)
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  Categorias
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56 bg-popover">
                {categoryLinks.map((link) => (
                  <div key={link.path}>
                    <DropdownMenuItem asChild>
                      <Link
                        to={link.path}
                    onTouchStart={() => preloadCategory(client, link.path)}
                        onPointerEnter={() => preloadCategory(client, link.path)}
                        onFocus={() => preloadCategory(client, link.path)}
                        className={`w-full cursor-pointer ${
                          location.pathname === link.path
                            ? "bg-accent font-medium"
                            : ""
                        }`}
                      >
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Search, Cart and Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Search Bar (Desktop) */}
            <SearchBar onClick={() => setSearchOpen(true)} />
            
            {/* Search Icon (Mobile) */}
            <SearchTrigger onClick={() => setSearchOpen(true)} className="md:hidden" />
            
            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Abrir carrinho"
              className="relative h-11 w-11"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-medium rounded-full flex items-center justify-center animate-scale-in">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-lg font-body text-sm transition-smooth ${
                  location.pathname === "/"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                Início
              </Link>
              {categoryLinks.map((link) => (
                <div key={link.path} className="flex flex-col gap-1">
                  <Link
                    to={link.path}
                    onTouchStart={() => preloadCategory(client, link.path)}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-lg font-body text-sm transition-smooth ${
                      location.pathname === link.path
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </nav>
  );
};

export default Navbar;
