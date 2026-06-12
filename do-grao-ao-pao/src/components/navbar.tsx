import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Plus, Minus, SunMoon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSizeMultiplier, setFontSizeMultiplier] = useState(1);

  const toggleHighContrast = () => {
    setHighContrast(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
      return next;
    });
  };

  const adjustFontSize = (amount: number) => {
    setFontSizeMultiplier(prev => {
      const next = Math.max(0.8, Math.min(1.5, prev + amount));
      document.documentElement.style.setProperty('--font-size-multiplier', next.toString());
      return next;
    });
  };

  const navLinks = [
    { href: "#sobre", label: "O Projeto" },
    { href: "#jornada", label: "A Jornada" },
    { href: "#galeria", label: "Galeria" },
    { href: "#curiosidades", label: "Curiosidades" },
    { href: "#praticas", label: "Práticas Sustentáveis" },
    { href: "#quiz", label: "Quiz" },
  ];

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-serif font-bold text-xl text-primary" onClick={(e) => scrollTo(e, 'hero')}>
              Do Grão ao Pão
            </a>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:space-x-4 lg:space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-foreground hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            
            <div className="flex items-center space-x-2 border-l border-border pl-4">
              <Button variant="ghost" size="icon" onClick={() => adjustFontSize(-0.1)} aria-label="Diminuir fonte" title="Diminuir fonte">
                <Minus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => adjustFontSize(0.1)} aria-label="Aumentar fonte" title="Aumentar fonte">
                <Plus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={toggleHighContrast} aria-label="Alto contraste" title="Alto contraste">
                <SunMoon className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-2">
            <Button variant="ghost" size="icon" onClick={() => adjustFontSize(-0.1)} aria-label="Diminuir fonte">
              <Minus className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => adjustFontSize(0.1)} aria-label="Aumentar fonte">
              <Plus className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleHighContrast} aria-label="Alto contraste">
              <SunMoon className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
