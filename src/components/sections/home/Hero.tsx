'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Star, Users, Zap } from 'lucide-react';

interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  primaryCtaHref: string;
  secondaryCtaHref: string;
  videoUrl: string;
  stats: {
    users: string;
    rating: string;
    reviews: string;
  };
  features: string[];
}

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  const config: HeroConfig = {
    title: 'Build Something Amazing',
    subtitle: 'The Future of Development',
    description:
      'Transform your ideas into reality with our cutting-edge platform. Experience the power of modern technology with seamless integration and lightning-fast performance.',
    primaryCta: 'Get Started Free',
    secondaryCta: 'Watch Demo',
    primaryCtaHref: '#pricing',
    secondaryCtaHref: '#demo',
    videoUrl: 'https://example.com/demo-video',
    stats: {
      users: '10,000+',
      rating: '4.9',
      reviews: '2,500+',
    },
    features: [
      'Lightning Fast Performance',
      'Seamless Integration',
      'Advanced Analytics',
      '24/7 Support',
    ],
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryClick = () => {
    const element = document.querySelector(config.primaryCtaHref);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSecondaryClick = () => {
    setIsVideoPlaying(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_50%)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="text-center mb-16">
            {/* Subtitle Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary" data-editable="subtitle">
                {config.subtitle}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in-up">
              <span data-editable="title">{config.title}</span>
            </h1>

            {/* Rotating Features */}
            <div className="h-8 mb-8 flex items-center justify-center">
              <div className="relative overflow-hidden">
                {config.features.map((feature, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ${
                      index === currentFeature
                        ? 'opacity-100 translate-y-0'
                        : index < currentFeature
                          ? 'opacity-0 -translate-y-full'
                          : 'opacity-0 translate-y-full'
                    }`}
                  >
                    <span className="text-lg md:text-xl text-primary font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in-up">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up">
              <button
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all duration-300 hover:scale-105 border border-border"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground" data-editable="statsUsers">
                    {config.stats.users}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <Star className="w-5 h-5 text-primary fill-primary" />
                  <span className="text-2xl font-bold text-foreground" data-editable="statsRating">
                    {config.stats.rating}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <span className="text-2xl font-bold text-foreground" data-editable="statsReviews">
                    {config.stats.reviews}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Reviews</p>
              </div>
            </div>
          </div>

          {/* Demo Video Placeholder */}
          <div className="relative max-w-4xl mx-auto animate-fade-in-up">
            <div className="relative aspect-video bg-card rounded-2xl border border-border overflow-hidden shadow-2xl">
              {!isVideoPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <button
                    onClick={handleSecondaryClick}
                    className="group flex items-center justify-center w-20 h-20 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                  >
                    <Play className="w-8 h-8 ml-1 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-muted">
                  <p className="text-muted-foreground">Demo video would play here</p>
                </div>
              )}

              {/* Video Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-accent rounded-full animate-pulse delay-1000" />
            <div className="absolute top-1/2 -right-8 w-4 h-4 bg-primary/50 rounded-full animate-pulse delay-500" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
