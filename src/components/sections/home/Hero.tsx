'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, TrendingUp, Zap, Users, Circleee } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Gen Technology',
  subheadline:
    'Empowering businesses and individuals with cutting-edge fintech solutions that streamline payments, enhance security, and accelerate growth in the digital economy.',
  description:
    'Join thousands of forward-thinking companies leveraging our AI-powered platform to revolutionize their financial operations, reduce costs by up to 40%, and unlock new revenue streams.',
  ctaText: 'Start Your Journey',
  ctaHref: '/get-started',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: ['Real-time Analytics', 'Bank-grade Security', 'API Integration', '24/7 Support'],
  stats: [
    { label: 'Active Users', value: '50K+', icon: 'Users' },
    { label: 'Cost Reduction', value: '40%', icon: 'TrendingUp' },
    { label: 'Uptime', value: '99.9%', icon: 'Shield' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = { Users, TrendingUp, Shield };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section
      id="hero"
      className="bg-gradient-to-br from-background via-primary/5 to-accent/10 text-foreground min-h-screen flex items-center"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="space-y-6">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
              >
                <Zap className="h-3 w-3 mr-1" />
                <span data-editable="badgeText">Next-Gen Fintech</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>

              <p className="text-base text-muted-foreground">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className={`text-sm font-medium transition-all duration-500 ${
                    activeFeature === idx
                      ? 'text-primary scale-105'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span data-editable={`features[${idx}]`}>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Column */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="grid gap-6">
              {config.stats.map((stat, idx) => (
                <Card
                  key={idx}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-primary/10 rounded-lg">{getIcon(stat.icon)}</div>
                      <div>
                        <div className="text-2xl font-bold text-foreground">
                          <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Footer with LinkedIn */}
            <div className="pt-8 border-t border-border/50">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-sm text-muted-foreground">Connect with us</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-accent hover:text-accent-foreground"
                >
                  <Circleee className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
