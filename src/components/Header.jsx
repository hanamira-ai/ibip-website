
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import logoIBIP from '@/assets/logo/logo-ibip.png';
import { navigation } from '@/data/navigation';


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');
  const location = useLocation();
  const isLoading = false;
const error = null;
const retry = () => {};

  useEffect(() => {
    const savedLang = localStorage.getItem('ibip_language') || 'EN';
    setLanguage(savedLang);
  }, []);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem('ibip_language', lang);
    // In a real app, this would trigger i18n translation updates
  };

 
  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center space-x-2 group py-2">
              {isLoading ? (
                <Skeleton className="h-[60px] md:h-[80px] w-[140px]" />
              ) : (
                <>
                  <img
  src={logoIBIP}
  alt="IBIP - International Bintan Industrial Park"
  className="h-[60px] md:h-[80px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
/>
                </>
              )}
            </Link>
            {error && !isLoading && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={retry}
                className="h-8 px-2 text-xs border-destructive/50 text-destructive hover:bg-destructive/10"
              >
                Retry
              </Button>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation
  .filter((item) => item.showInHeader)
  .map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-primary bg-primary/5'
                    : 'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {language}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleLanguageChange('EN')}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLanguageChange('ID')}>Bahasa Indonesia</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl">
              <a href="https://wa.me/6285210063411" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navigation
  .filter((item) => item.showInHeader)
  .map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/5'
                      : 'text-foreground hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 flex items-center justify-between px-4">
                <div className="flex gap-2">
                  <Button variant={language === 'EN' ? 'default' : 'outline'} size="sm" onClick={() => handleLanguageChange('EN')}>EN</Button>
                  <Button variant={language === 'ID' ? 'default' : 'outline'} size="sm" onClick={() => handleLanguageChange('ID')}>ID</Button>
                </div>
                <Button asChild size="sm" className="bg-[#25D366] hover:bg-[#20bd5a] text-white">
                  <a href="https://wa.me/6285210063411" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
