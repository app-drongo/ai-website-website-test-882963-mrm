"use client"
import React from 'react';
import { CheckCircle, Zap, Shield, Globe, Users, BarChart3 } from 'lucide-react';

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  highlight?: boolean;
}

export default function Features() {
  const features: FeatureItem[] = [
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description:
        'Optimized for speed with advanced caching and CDN integration for instant loading times.',
      highlight: true,
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description:
        'Bank-level encryption and security protocols to keep your data safe and compliant.',
    },
    {
      icon: Globe,
      title: 'Global Scalability',
      description: 'Scale seamlessly across multiple regions with our distributed infrastructure.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration tools that keep your team synchronized and productive.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description:
        'Comprehensive insights and reporting to track performance and optimize results.',
    },
    {
      icon: CheckCircle,
      title: '99.9% Uptime',
      description: 'Reliable service with guaranteed uptime and 24/7 monitoring and support.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span data-editable="featuresTitle">Powerful Features</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="featuresSubtitle">
              Everything you need to build, scale, and succeed. Our comprehensive platform provides
              cutting-edge tools designed for modern businesses.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  feature.highlight
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                    : 'bg-card text-card-foreground border-border hover:border-primary/20'
                }`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6 transition-colors duration-300 ${
                    feature.highlight
                      ? 'bg-primary-foreground/10'
                      : 'bg-primary/10 group-hover:bg-primary/20'
                  }`}
                >
                  <IconComponent
                    className={`w-6 h-6 ${
                      feature.highlight ? 'text-primary-foreground' : 'text-primary'
                    }`}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                </h3>
                <p
                  className={`leading-relaxed ${
                    feature.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}
                >
                  <span data-editable={`feature${index + 1}Description`}>
                    {feature.description}
                  </span>
                </p>

                {/* Highlight Badge */}
                {feature.highlight && (
                  <div className="absolute -top-3 -right-3">
                    <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      <span data-editable="popularBadge">Popular</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span data-editable="featuresNote">All features included in every plan</span>
          </div>
          <p className="text-muted-foreground">
            <span data-editable="featuresFooter">Ready to experience these features?</span>
            <button
              onClick={() =>
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-primary hover:text-primary/80 font-medium ml-1 transition-colors duration-200"
            >
              <span data-editable="featuresCtaText">View pricing plans</span>
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
