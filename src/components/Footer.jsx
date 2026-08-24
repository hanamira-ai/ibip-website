import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import logoIBIP from '@/assets/logo/logo-ibip.png';
import { navigation } from '@/data/navigation';
import { toast } from 'sonner';

function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    const subscribers = JSON.parse(localStorage.getItem('ibip_newsletter') || '[]');
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      localStorage.setItem('ibip_newsletter', JSON.stringify(subscribers));
    }

    toast.success('Successfully subscribed to the newsletter!');
    setEmail('');
  };

  return (
    <footer className="bg-muted text-muted-foreground border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">

          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Link to="/" className="inline-block transition-transform hover:scale-105 duration-300">
                  <img
                    src={logoIBIP}
                    alt="IBIP - International Bintan Industrial Park"
                    className="h-[50px] md:h-[60px] w-auto object-contain"
                  />
                </Link>
              </div>
              <p className="text-sm font-medium text-foreground">Building the Future of Sustainable Industry</p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Sinarmas Land Plaza, Tower 1, 5th Floor (509),{' '}
                  Jl. MH. Thamrin No. 51, Central Jakarta 10350, Indonesia
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+622130124200" className="text-sm hover:text-accent transition-colors">
                  +6221-30-12-42-00
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="mailto:info@ibip-indonesia.com" className="text-sm hover:text-accent transition-colors">
                    info@ibip-indonesia.com
                  </a>
                  <a href="mailto:wadjis@ibip-indonesia.com" className="text-sm hover:text-accent transition-colors">
                    wadjis@ibip-indonesia.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-sm font-bold text-foreground tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
  {navigation
    .filter((item) => item.showInFooter)
    .map((item) => (
      <li key={item.name}>
        <Link
          to={item.href}
          className="text-sm hover:text-accent transition-colors duration-200"
        >
          {item.name}
        </Link>
      </li>
    ))}
</ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-8">
            <div>
              <h4 className="text-sm font-bold text-foreground tracking-wider uppercase mb-6">Stay Updated</h4>
              <p className="text-sm mb-4">
                Subscribe to our newsletter for the latest updates on sustainable industrial development.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background border-border focus-visible:ring-primary"
                />
                <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Subscribe
                </Button>
              </form>
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Connect With Us</h4>
              <div className="flex items-center space-x-4">
                <a
                  href="https://linkedin.com/company/ibip-indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background rounded-full hover:text-accent hover:shadow-md transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com/ibip_indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background rounded-full hover:text-accent hover:shadow-md transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://facebook.com/ibipindonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background rounded-full hover:text-accent hover:shadow-md transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://youtube.com/@ibipindonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background rounded-full hover:text-accent hover:shadow-md transition-all duration-200"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm">
            © {currentYear} PT International Bintan Industrial Park. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <span className="hidden md:inline">Operating Hours: Mon – Fri, 09:00 – 16:00 WIB</span>
            <Link to="/privacy" className="hover:text-accent transition-colors duration-200">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors duration-200">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;