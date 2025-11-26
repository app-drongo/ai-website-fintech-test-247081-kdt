'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, TrendingUp, Shield, Zap } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'FinTech Pro',
  brandIcon: 'TrendingUp',
  menuItems: [
    { label: 'Home', href: '#hero', isActive: true },
    { label: 'Solutions', href: '/solutions', isActive: false },
    { label: 'Security', href: '/security', isActive: false },
  ],
  ctaText: 'Get Started',
  ctaHref: '/signup',
  mobileMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
    setIsMobileMenuOpen(false);
  };

  const getBrandIcon = () => {
    switch (config.brandIcon) {
      case 'Shield':
        return <Shield className="h-8 w-8" />;
      case 'Zap':
        return <Zap className="h-8 w-8" />;
      default:
        return <TrendingUp className="h-8 w-8" />;
    }
  };

  return (
    <section id="navigation">
      <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <div className="flex items-center space-x-3">
              <div className="text-primary">{getBrandIcon()}</div>
              <span
                className="text-xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                onClick={() => handleNavClick('#hero')}
                data-editable="brandName"
              >
                {config.brandName}
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {config.menuItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(item.href)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary hover:bg-accent ${
                      item.isActive ? 'text-primary bg-accent' : 'text-muted-foreground'
                    }`}
                    data-editable-href={`menuItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Button
                onClick={handleCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:text-primary hover:bg-accent"
                    aria-label={config.mobileMenuLabel}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-card text-card-foreground border-border">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="text-primary">{getBrandIcon()}</div>
                      <span
                        className="text-xl font-bold text-card-foreground"
                        data-editable="brandName"
                      >
                        {config.brandName}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-4">
                    {config.menuItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href)}
                        className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-colors hover:text-primary hover:bg-accent ${
                          item.isActive ? 'text-primary bg-accent' : 'text-muted-foreground'
                        }`}
                        data-editable-href={`menuItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                      </button>
                    ))}

                    <div className="pt-4 border-t border-border">
                      <Button
                        onClick={handleCtaClick}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                        data-editable-href="ctaHref"
                        data-href={config.ctaHref}
                      >
                        <span data-editable="ctaText">{config.ctaText}</span>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
