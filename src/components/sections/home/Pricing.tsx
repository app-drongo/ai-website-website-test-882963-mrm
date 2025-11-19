'use client';

import React, { useState } from 'react';
import { Check, X, Star, Zap, Shield, Crown } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  limitations: string[];
  popular: boolean;
  icon: React.ReactNode;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'accent';
}

interface PricingConfig {
  title: string;
  subtitle: string;
  billingToggle: {
    monthly: string;
    yearly: string;
    yearlyDiscount: string;
  };
  tiers: PricingTier[];
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  guarantee: {
    title: string;
    description: string;
  };
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const config: PricingConfig = {
    title: 'Simple, Transparent Pricing',
    subtitle: 'Choose the perfect plan for your needs. No hidden fees, no surprises.',
    billingToggle: {
      monthly: 'Monthly',
      yearly: 'Yearly',
      yearlyDiscount: 'Save 20%',
    },
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        price: 9,
        period: 'month',
        description: 'Perfect for individuals and small projects',
        features: [
          'Up to 5 projects',
          'Basic analytics',
          'Email support',
          '1GB storage',
          'Standard templates',
        ],
        limitations: ['No custom branding', 'Limited integrations'],
        popular: false,
        icon: <Zap className="w-6 h-6" />,
        buttonText: 'Get Started',
        buttonVariant: 'secondary',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: 29,
        period: 'month',
        description: 'Ideal for growing businesses and teams',
        features: [
          'Unlimited projects',
          'Advanced analytics',
          'Priority support',
          '10GB storage',
          'Premium templates',
          'Custom branding',
          'API access',
          'Team collaboration',
        ],
        limitations: [],
        popular: true,
        icon: <Star className="w-6 h-6" />,
        buttonText: 'Start Free Trial',
        buttonVariant: 'primary',
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 99,
        period: 'month',
        description: 'For large organizations with advanced needs',
        features: [
          'Everything in Professional',
          'Unlimited storage',
          '24/7 phone support',
          'Custom integrations',
          'Advanced security',
          'Dedicated account manager',
          'SLA guarantee',
          'White-label solution',
        ],
        limitations: [],
        popular: false,
        icon: <Crown className="w-6 h-6" />,
        buttonText: 'Contact Sales',
        buttonVariant: 'accent',
      },
    ],
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Can I change my plan at any time?',
          answer:
            'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
        },
        {
          question: 'Is there a free trial available?',
          answer:
            'We offer a 14-day free trial for the Professional plan. No credit card required to get started.',
        },
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, PayPal, and bank transfers for Enterprise customers.',
        },
        {
          question: 'Do you offer refunds?',
          answer:
            'Yes, we offer a 30-day money-back guarantee for all paid plans. No questions asked.',
        },
      ],
    },
    guarantee: {
      title: '30-Day Money-Back Guarantee',
      description:
        "Try our service risk-free. If you're not completely satisfied, we'll refund your money.",
    },
  };

  const getPrice = (basePrice: number) => {
    return isYearly ? Math.round(basePrice * 0.8 * 12) : basePrice;
  };

  const getPeriod = () => {
    return isYearly ? 'year' : 'month';
  };

  const scrollToPricing = () => {
    document.getElementById('pricing-plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span
              className={`text-sm font-medium transition-colors ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <span data-editable="monthlyLabel">{config.billingToggle.monthly}</span>
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
              role="switch"
              aria-checked={isYearly}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <span data-editable="yearlyLabel">{config.billingToggle.yearly}</span>
            </span>
            {isYearly && (
              <span className="ml-2 inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                <span data-editable="yearlyDiscount">{config.billingToggle.yearlyDiscount}</span>
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          id="pricing-plans"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {config.tiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-lg ${
                tier.popular
                  ? 'border-primary bg-card shadow-lg scale-105'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                    tier.popular
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {tier.icon}
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">
                  <span data-editable={`tier${index}Name`}>{tier.name}</span>
                </h3>

                <p className="text-muted-foreground mb-6">
                  <span data-editable={`tier${index}Description`}>{tier.description}</span>
                </p>

                <div className="mb-8">
                  <span className="text-4xl font-bold text-foreground">
                    ${getPrice(tier.price)}
                  </span>
                  <span className="text-muted-foreground ml-1">/{getPeriod()}</span>
                </div>

                <button
                  onClick={scrollToPricing}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                    tier.buttonVariant === 'primary'
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : tier.buttonVariant === 'accent'
                        ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  data-editable={`tier${index}ButtonText`}
                >
                  {tier.buttonText}
                </button>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold text-foreground mb-4">What's included:</h4>
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span
                        className="text-muted-foreground"
                        data-editable={`tier${index}Feature${featureIndex}`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                  {tier.limitations.map((limitation, limitIndex) => (
                    <li key={`limit-${limitIndex}`} className="flex items-start gap-3">
                      <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span
                        className="text-muted-foreground line-through"
                        data-editable={`tier${index}Limitation${limitIndex}`}
                      >
                        {limitation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Money-Back Guarantee */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-4">
            <span data-editable="guaranteeTitle">{config.guarantee.title}</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="guaranteeDescription">{config.guarantee.description}</span>
          </p>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            <span data-editable="faqTitle">{config.faq.title}</span>
          </h3>

          <div className="space-y-4">
            {config.faq.items.map((item, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left bg-card hover:bg-muted/50 transition-colors flex items-center justify-between"
                >
                  <span
                    className="font-medium text-foreground"
                    data-editable={`faqQuestion${index}`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`transform transition-transform ${openFaqIndex === index ? 'rotate-180' : ''}`}
                  >
                    <svg
                      className="w-5 h-5 text-muted-foreground"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>
                {openFaqIndex === index && (
                  <div className="px-6 py-4 bg-muted/30 border-t border-border">
                    <p className="text-muted-foreground" data-editable={`faqAnswer${index}`}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
