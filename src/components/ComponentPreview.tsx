import React, { useState } from 'react';

// Import SDS icons for proper component showcase
// These imports would normally come from a proper icon package
const IconHeart = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const IconStar = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);

const IconLink = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);

const IconTrash = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3,6 5,6 21,6"/>
    <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
    <line x1="10" y1="11" x2="10" y2="17"/>
    <line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);

const IconZap = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>
  </svg>
);

const IconShield = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12,22s8-4 8-10V5l-8-3L4,5v7c0,6 8,10 8,10z"/>
  </svg>
);

const IconAperture = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="14.31" y1="8" x2="20.05" y2="17.94"/>
    <line x1="9.69" y1="8" x2="21.17" y2="8"/>
    <line x1="7.38" y1="12" x2="13.12" y2="2.06"/>
    <line x1="9.69" y1="16" x2="3.95" y2="6.06"/>
    <line x1="14.31" y1="16" x2="2.83" y2="16"/>
    <line x1="16.62" y1="12" x2="10.88" y2="21.94"/>
  </svg>
);

const IconHome = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
);

const IconSettings = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const IconBarChart = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"/>
    <line x1="18" y1="20" x2="18" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="16"/>
  </svg>
);

const IconMessageCircle = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const IconX = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const IconCheck = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20,6 9,17 4,12"/>
  </svg>
);

const IconChevronLeft = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15,18 9,12 15,6"/>
  </svg>
);

const IconChevronRight = ({ size = "20" }: { size?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9,18 15,12 9,6"/>
  </svg>
);

interface ComponentPreviewProps {
  customCSS: string;
  selectedComponents?: string[];
}

export const ComponentPreview: React.FC<ComponentPreviewProps> = ({ 
  customCSS, 
  selectedComponents = ['hero', 'pricing', 'product-grid', 'faqs', 'dialogs'] 
}) => {

  return (
    <div className="component-preview">
      <style dangerouslySetInnerHTML={{ __html: customCSS }} />
      
      <div className="preview-section">
        <h3>Live Component Preview</h3>
        <div className="component-showcase">
          
          {/* Hero Section */}
          {selectedComponents.includes('hero') && (
            <section className="component-example hero-section">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 style={{ font: 'var(--sds-font-heading)' }}>
                    Welcome to Your Design System
                  </h1>
                  <p className="hero-subtitle" style={{ 
                    font: 'var(--sds-font-body-base)',
                    color: 'var(--sds-color-text-default-secondary)'
                  }}>
                    See how your custom theme affects real components in beautiful, responsive layouts.
                  </p>
                </div>
                <div className="hero-form">
                  <input 
                    type="email" 
                    placeholder="you@example.com" 
                    className="input input-size-medium"
                    style={{
                      font: 'var(--sds-font-body-base)',
                      padding: 'var(--sds-size-space-300)',
                      border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: 'var(--sds-color-background-default-default)',
                      color: 'var(--sds-color-text-default-default)',
                      width: '250px'
                    }}
                  />
                  <button className="button button-size-medium button-variant-primary">
                    Get Started
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Pricing Grid */}
          {selectedComponents.includes('pricing') && (
            <section className="component-example pricing-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>Pricing Plans</h2>
                <p style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-base)' }}>
                  Official SDS PricingCard components with proper structure
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--sds-size-space-600)' }}>
                  <div className="navigation navigation-direction-row" style={{ display: 'flex', gap: 'var(--sds-size-space-100)' }}>
                    <button className="navigation-pill navigation-pill-selected" style={{
                      padding: 'var(--sds-size-space-200) var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      border: 'none',
                      background: 'var(--sds-color-background-brand-default)',
                      color: 'var(--sds-color-text-brand-on-brand)',
                      font: 'var(--sds-font-body-base)',
                      cursor: 'pointer'
                    }}>
                      Monthly
                    </button>
                    <button className="navigation-pill" style={{
                      padding: 'var(--sds-size-space-200) var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      border: 'none',
                      background: 'var(--sds-color-background-default-secondary)',
                      color: 'var(--sds-color-text-default-default)',
                      font: 'var(--sds-font-body-base)',
                      cursor: 'pointer'
                    }}>
                      Yearly
                    </button>
                  </div>
                </div>
              </div>
              
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--sds-size-space-600)',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                {[
                  { 
                    sku: '1-starter-monthly',
                    interval: 'month',
                    heading: 'Starter', 
                    price: 9, 
                    priceCurrency: '$',
                    priceLabel: '/ month',
                    action: 'Choose Starter',
                    actionVariant: 'neutral',
                    list: ['Basic themes', 'CSS export', 'Community support'],
                    variant: 'stroke',
                    size: 'large'
                  },
                  { 
                    sku: '2-pro-monthly',
                    interval: 'month',
                    heading: 'Pro', 
                    price: 29, 
                    priceCurrency: '$',
                    priceLabel: '/ month',
                    action: 'Choose Pro',
                    actionVariant: 'primary',
                    list: ['Advanced themes', 'Figma sync', 'Team collaboration', 'Priority support'], 
                    variant: 'brand',
                    size: 'large'
                  },
                  { 
                    sku: '3-enterprise-monthly',
                    interval: 'month',
                    heading: 'Enterprise', 
                    price: 99, 
                    priceCurrency: '$',
                    priceLabel: '/ month',
                    action: 'Choose Enterprise',
                    actionVariant: 'neutral',
                    list: ['Custom themes', 'API access', 'SSO integration', 'Dedicated support'],
                    variant: 'stroke',
                    size: 'large'
                  }
                ].map((plan) => (
                  <div key={plan.sku} style={{ position: 'relative' }}>
                    {plan.variant === 'brand' && (
                      <div style={{
                        position: 'absolute',
                        top: '-10px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'var(--sds-color-background-brand-default)',
                        color: 'var(--sds-color-text-brand-on-brand)',
                        padding: 'var(--sds-size-space-100) var(--sds-size-space-300)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        fontSize: 'var(--sds-typography-scale-00)',
                        fontWeight: '500',
                        zIndex: '2'
                      }}>
                        Most Popular
                      </div>
                    )}
                    
                    {/* Official SDS PricingCard Structure - Exact Match */}
                    <div className={`card card-align-start card-direction-vertical card-variant-${plan.variant}`}>
                      <div className="card-content">
                        {/* Flex Header: Heading + Price (left-aligned for large size) */}
                        <div className="flex flex-align-primary-start flex-align-secondary-start flex-direction-column flex-type-auto flex-gap-200" style={{
                          "--flex-align-primary": "start",
                          "--flex-align-secondary": "start",
                          "--flex-direction": "column"
                        } as React.CSSProperties}>
                          <h3 className="text-heading">{plan.heading}</h3>
                          <h2 className="text-title-page">
                            {plan.priceCurrency}{plan.price}
                            <span className="text-body-base">{plan.priceLabel}</span>
                          </h2>
                        </div>
                        
                        {/* TextList for features */}
                        <ul className="text-list text-list-density-default">
                          {plan.list.map((feature, j) => (
                            <li key={j} className="text-list-item">
                              <span style={{ color: 'var(--sds-color-icon-positive-default)', marginRight: 'var(--sds-size-space-200)' }}>
                                <IconCheck size="16" />
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        
                        {/* Button in Flex container with stretch alignment */}
                        <div className="flex flex-align-primary-stretch flex-align-secondary-start flex-direction-row flex-type-auto" style={{
                          "--flex-align-primary": "stretch",
                          "--flex-align-secondary": "start",
                          "--flex-direction": "row"
                        } as React.CSSProperties}>
                          <div className="button-group button-group-align-justify">
                            <button 
                              type="button"
                              className={`button button-size-medium button-variant-${plan.actionVariant}`}
                              data-rac=""
                            >
                              {plan.action}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Product Grid */}
          {selectedComponents.includes('product-grid') && (
            <section className="component-example product-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>Featured Products</h2>
                <div className="product-controls">
                  <input 
                    type="search" 
                    placeholder="Search products..." 
                    className="search-input"
                    style={{
                      font: 'var(--sds-font-body-base)',
                      padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                      border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: 'var(--sds-color-background-default-default)',
                      minWidth: '200px'
                    }}
                  />
                  <div className="filter-tags">
                    <button className="tag-button active" style={{
                      background: 'var(--sds-color-background-brand-tertiary)',
                      color: 'var(--sds-color-text-brand-default)',
                      border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-brand-default)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                      font: 'var(--sds-font-body-small)'
                    }}>All</button>
                    <button className="tag-button" style={{
                      background: 'transparent',
                      color: 'var(--sds-color-text-default-secondary)',
                      border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                      font: 'var(--sds-font-body-small)'
                    }}>Popular</button>
                    <button className="tag-button" style={{
                      background: 'transparent',
                      color: 'var(--sds-color-text-default-secondary)',
                      border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                      font: 'var(--sds-font-body-small)'
                    }}>New</button>
                  </div>
                </div>
              </div>
              
              <div className="product-grid">
                {[
                  { name: 'Design System Kit', price: '$49', rating: 4.8, icon: <IconAperture size="32" /> },
                  { name: 'Icon Library Pro', price: '$29', rating: 4.9, icon: <IconStar size="32" /> },
                  { name: 'Color Palettes', price: '$19', rating: 4.7, icon: <IconZap size="32" /> }
                ].map((product, i) => (
                  <div key={i} className="product-card">
                    <div className="product-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--sds-color-icon-brand-default)' }}>
                      {product.icon}
                    </div>
                    <div className="product-info">
                      <h4 style={{ font: 'var(--sds-font-subheading)' }}>{product.name}</h4>
                                              <div className="product-rating" style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-small)', display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-100)' }}>
                          <span style={{ color: 'var(--sds-color-icon-warning-default)' }}>
                            <IconStar size="16" />
                          </span>
                          {product.rating} (50+ reviews)
                        </div>
                      <div className="product-footer">
                        <span className="product-price" style={{ font: 'var(--sds-font-heading)', color: 'var(--sds-color-text-brand-default)' }}>
                          {product.price}
                        </span>
                        <button className="button button-size-small button-variant-primary">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FAQ Section */}
          {selectedComponents.includes('faqs') && (
            <section className="component-example faq-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>Frequently Asked Questions</h2>
                <p style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-base)' }}>
                  Find answers to common questions about design system theming
                </p>
              </div>
              
              <div className="faq-list">
                {[
                  {
                    question: 'How do I customize design tokens?',
                    answer: 'Use the controls on the left to adjust colors, typography, and spacing tokens. Changes are applied in real-time to all components.'
                  },
                  {
                    question: 'Can I export my custom theme?',
                    answer: 'Yes! Click the "Export CSS" button to download your customized theme file, or "Export JSON" for Figma integration.'
                  },
                  {
                    question: 'Does this work with dark mode?',
                    answer: 'Absolutely. The design system includes automatic dark mode support using CSS media queries and custom properties.'
                  },
                  {
                    question: 'How do I integrate with Figma?',
                    answer: 'Export the JSON token file and use the SDS scripts to import your custom tokens back into Figma variables.'
                  }
                ].map((faq, i) => (
                  <details key={i} className="faq-item">
                    <summary style={{ font: 'var(--sds-font-subheading)', cursor: 'pointer' }}>
                      {faq.question}
                    </summary>
                    <div className="faq-answer" style={{ font: 'var(--sds-font-body-base)', color: 'var(--sds-color-text-default-secondary)' }}>
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Card Examples */}
          {selectedComponents.includes('cards') && (
            <section className="component-example cards-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>Card Components</h2>
                <p style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-base)' }}>
                  Various card layouts and styles for different content types
                </p>
              </div>
              
              <div className="cards-showcase">
                {/* Basic Cards */}
                <div className="card-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Basic Cards</h3>
                  <div className="card-grid">
                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical">
                      <div className="card-content">
                        <h4 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-200)' }}>
                          Simple Card
                        </h4>
                        <p style={{ font: 'var(--sds-font-body-base)', color: 'var(--sds-color-text-default-secondary)' }}>
                          A basic card with title and description. Perfect for simple content presentation.
                        </p>
                        <div className="button-group">
                          <button className="button button-size-small button-variant-primary">
                            Action
                          </button>
                          <button className="button button-size-small button-variant-subtle">
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="card card-variant-brand card-padding-600 card-direction-vertical">
                      <div className="card-content">
                        <h4 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-200)' }}>
                          Brand Card
                        </h4>
                        <p style={{ font: 'var(--sds-font-body-base)' }}>
                          This card uses the brand variant styling with enhanced visual prominence.
                        </p>
                        <span className="tag tag-neutral" style={{ marginTop: 'var(--sds-size-space-400)' }}>New</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Cards */}
                <div className="card-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Feature Cards</h3>
                  <div className="card-grid">
                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-asset" style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-brand-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{ color: 'var(--sds-color-icon-brand-default)' }}><IconAperture size="24" /></span>
                      </div>
                      <div className="card-content">
                        <h4 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-200)' }}>
                          Design System
                        </h4>
                        <p style={{ font: 'var(--sds-font-body-base)', color: 'var(--sds-color-text-default-secondary)', textAlign: 'center' }}>
                          Comprehensive design tokens and components for consistent UI development.
                        </p>
                      </div>
                    </div>

                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-asset" style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-positive-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{ color: 'var(--sds-color-icon-positive-default)' }}><IconZap size="24" /></span>
                      </div>
                      <div className="card-content">
                        <h4 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-200)' }}>
                          Performance
                        </h4>
                        <p style={{ font: 'var(--sds-font-body-base)', color: 'var(--sds-color-text-default-secondary)', textAlign: 'center' }}>
                          Optimized components and tokens for fast loading and smooth interactions.
                        </p>
                      </div>
                    </div>

                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-asset" style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-warning-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{ color: 'var(--sds-color-icon-warning-default)' }}><IconShield size="24" /></span>
                      </div>
                      <div className="card-content">
                        <h4 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-200)' }}>
                          Accessibility
                        </h4>
                        <p style={{ font: 'var(--sds-font-body-base)', color: 'var(--sds-color-text-default-secondary)', textAlign: 'center' }}>
                          Built with WCAG guidelines for inclusive and accessible user experiences.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="card-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Statistics Cards</h3>
                  <div className="stats-grid">
                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-content">
                        <div style={{
                          font: 'var(--sds-font-heading)',
                          fontSize: 'var(--sds-typography-scale-06)',
                          color: 'var(--sds-color-text-brand-default)',
                          marginBottom: 'var(--sds-size-space-200)'
                        }}>
                          1,234
                        </div>
                        <div style={{
                          font: 'var(--sds-font-body-base)',
                          color: 'var(--sds-color-text-default-secondary)'
                        }}>
                          Total Users
                        </div>
                      </div>
                    </div>

                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-content">
                        <div style={{
                          font: 'var(--sds-font-heading)',
                          fontSize: 'var(--sds-typography-scale-06)',
                          color: 'var(--sds-color-text-positive-default)',
                          marginBottom: 'var(--sds-size-space-200)'
                        }}>
                          89%
                        </div>
                        <div style={{
                          font: 'var(--sds-font-body-base)',
                          color: 'var(--sds-color-text-default-secondary)'
                        }}>
                          Satisfaction Rate
                        </div>
                      </div>
                    </div>

                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical card-align-center">
                      <div className="card-content">
                        <div style={{
                          font: 'var(--sds-font-heading)',
                          fontSize: 'var(--sds-typography-scale-06)',
                          color: 'var(--sds-color-text-warning-default)',
                          marginBottom: 'var(--sds-size-space-200)'
                        }}>
                          24/7
                        </div>
                        <div style={{
                          font: 'var(--sds-font-body-base)',
                          color: 'var(--sds-color-text-default-secondary)'
                        }}>
                          Support Available
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonial Cards */}
                <div className="card-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Testimonial Cards</h3>
                  <div className="testimonial-grid">
                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical">
                      <div className="card-content">
                        <div style={{
                          fontSize: '48px',
                          color: 'var(--sds-color-text-brand-default)',
                          lineHeight: '1',
                          marginBottom: 'var(--sds-size-space-200)'
                        }}>
                          "
                        </div>
                        <p style={{
                          font: 'var(--sds-font-body-base)',
                          color: 'var(--sds-color-text-default-default)',
                          marginBottom: 'var(--sds-size-space-400)',
                          fontStyle: 'italic'
                        }}>
                          This design system has transformed our development workflow. The consistency and quality are outstanding.
                        </p>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--sds-size-space-300)'
                        }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--sds-color-background-brand-default)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--sds-color-text-brand-on-brand)',
                            font: 'var(--sds-font-body-base)'
                          }}>
                            JD
                          </div>
                          <div>
                            <div style={{ font: 'var(--sds-font-body-base)', fontWeight: '500' }}>
                              John Doe
                            </div>
                            <div style={{ font: 'var(--sds-font-body-small)', color: 'var(--sds-color-text-default-secondary)' }}>
                              Senior Designer at TechCorp
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card card-variant-stroke card-padding-600 card-direction-vertical">
                      <div className="card-content">
                        <div style={{
                          fontSize: '48px',
                          color: 'var(--sds-color-text-positive-default)',
                          lineHeight: '1',
                          marginBottom: 'var(--sds-size-space-200)'
                        }}>
                          "
                        </div>
                        <p style={{
                          font: 'var(--sds-font-body-base)',
                          color: 'var(--sds-color-text-default-default)',
                          marginBottom: 'var(--sds-size-space-400)',
                          fontStyle: 'italic'
                        }}>
                          The token-based approach makes theming so much easier. We can customize everything while maintaining consistency.
                        </p>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--sds-size-space-300)'
                        }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--sds-color-background-positive-default)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--sds-color-text-positive-on-positive)',
                            font: 'var(--sds-font-body-base)'
                          }}>
                            AS
                          </div>
                          <div>
                            <div style={{ font: 'var(--sds-font-body-base)', fontWeight: '500' }}>
                              Alice Smith
                            </div>
                            <div style={{ font: 'var(--sds-font-body-small)', color: 'var(--sds-color-text-default-secondary)' }}>
                              Frontend Developer at StartupXYZ
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Dialog Example */}
          {selectedComponents.includes('dialogs') && (
            <section className="component-example dialog-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>Dialog Component</h2>
                <p style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-base)' }}>
                  Confirmation dialog showing proper SDS spacing and styling
                </p>
              </div>
              
              <div className="dialog-showcase" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                background: 'var(--sds-color-background-default-secondary)',
                borderRadius: 'var(--sds-size-radius-200)',
                padding: 'var(--sds-size-space-600)'
              }}>
                <div className="dialog dialog-type-card" style={{
                  position: 'relative',
                  transform: 'none'
                }}>
                  <button 
                    className="dialog-close"
                    style={{
                      position: 'absolute',
                      top: 'var(--sds-size-space-200)',
                      right: 'var(--sds-size-space-200)',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--sds-color-text-default-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '24px',
                      height: '24px'
                    }}
                  >
                    <IconX size="16" />
                  </button>
                  <div className="dialog-title" style={{ 
                    font: 'var(--sds-font-heading)',
                    color: 'var(--sds-color-text-default-default)',
                    paddingLeft: 'var(--sds-size-space-800)',
                    paddingRight: 'var(--sds-size-space-800)'
                  }}>
                    Confirm Action
                  </div>
                  <div className="dialog-description" style={{
                    font: 'var(--sds-font-body-base)',
                    color: 'var(--sds-color-text-default-secondary)',
                    paddingLeft: 'var(--sds-size-space-800)',
                    paddingRight: 'var(--sds-size-space-800)',
                    marginTop: 'var(--sds-size-space-200)'
                  }}>
                    Are you sure you want to proceed with this action? This cannot be undone.
                  </div>
                  <div className="button-group" style={{
                    display: 'flex',
                    gap: 'var(--sds-size-space-300)',
                    justifyContent: 'flex-end',
                    paddingLeft: 'var(--sds-size-space-800)',
                    paddingRight: 'var(--sds-size-space-800)',
                    marginTop: 'var(--sds-size-space-600)'
                  }}>
                    <button className="button button-size-medium button-variant-neutral">
                      Cancel
                    </button>
                    <button className="button button-size-medium button-variant-primary">
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Comprehensive Primitives Showcase */}
          {selectedComponents.includes('components') && (
            <section className="component-example primitives-section">
              <div className="section-header">
                <h2 style={{ font: 'var(--sds-font-heading)' }}>All Primitive Components</h2>
                <p style={{ color: 'var(--sds-color-text-default-secondary)', font: 'var(--sds-font-body-base)' }}>
                  Complete showcase of all 26 primitive components from the Figma Simple Design System
                </p>
              </div>
              
              <div className="primitives-showcase">
                {/* Buttons & Actions */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Buttons & Actions</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Button Variants</h4>
                    <div className="button-grid">
                      <button className="button button-size-medium button-variant-primary">Primary</button>
                      <button className="button button-size-medium button-variant-neutral">Neutral</button>
                      <button className="button button-size-medium button-variant-subtle">Subtle</button>
                      <button className="button button-size-medium button-variant-danger-primary">Danger</button>
                      <button className="button button-size-medium button-variant-danger-subtle">Danger Subtle</button>
                      <button className="button button-size-medium button-variant-primary" disabled>Disabled</button>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Icon Buttons</h4>
                    <div className="icon-button-grid">
                      <button className="button button-size-medium button-variant-primary" style={{ width: '40px', height: '40px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconHeart size="20" />
                      </button>
                      <button className="button button-size-medium button-variant-neutral" style={{ width: '40px', height: '40px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconStar size="20" />
                      </button>
                      <button className="button button-size-medium button-variant-subtle" style={{ width: '40px', height: '40px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconLink size="20" />
                      </button>
                      <button className="button button-size-medium button-variant-danger-primary" style={{ width: '40px', height: '40px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconTrash size="20" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Form Controls */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Form Controls</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Text Inputs</h4>
                    <div className="input-grid">
                      <input 
                        type="text" 
                        placeholder="Text input" 
                        style={{
                          font: 'var(--sds-font-body-base)',
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-200)',
                          background: 'var(--sds-color-background-default-default)',
                          color: 'var(--sds-color-text-default-default)',
                          width: '100%'
                        }}
                      />
                      <input 
                        type="email" 
                        placeholder="Email input" 
                        style={{
                          font: 'var(--sds-font-body-base)',
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-200)',
                          background: 'var(--sds-color-background-default-default)',
                          color: 'var(--sds-color-text-default-default)',
                          width: '100%'
                        }}
                      />
                      <textarea 
                        placeholder="Textarea" 
                        rows={3}
                        style={{
                          font: 'var(--sds-font-body-base)',
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-200)',
                          background: 'var(--sds-color-background-default-default)',
                          color: 'var(--sds-color-text-default-default)',
                          width: '100%',
                          resize: 'vertical'
                        }}
                      />
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Search & Select</h4>
                    <div className="select-grid">
                      <input 
                        type="search" 
                        placeholder="Search..." 
                        style={{
                          font: 'var(--sds-font-body-base)',
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-200)',
                          background: 'var(--sds-color-background-default-default)',
                          color: 'var(--sds-color-text-default-default)',
                          width: '100%'
                        }}
                      />
                      <select style={{
                        font: 'var(--sds-font-body-base)',
                        padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                        border: 'var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-default-default)',
                        color: 'var(--sds-color-text-default-default)',
                        width: '100%'
                      }}>
                        <option>Select option...</option>
                        <option>Option 1</option>
                        <option>Option 2</option>
                        <option>Option 3</option>
                      </select>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Choice Controls</h4>
                    <div className="choice-grid">
                      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-200)', font: 'var(--sds-font-body-base)' }}>
                        <input type="checkbox" />
                        Checkbox Option
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-200)', font: 'var(--sds-font-body-base)' }}>
                        <input type="checkbox" checked />
                        Checked Option
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-200)', font: 'var(--sds-font-body-base)' }}>
                        <input type="radio" name="radio-group" />
                        Radio Option 1
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-200)', font: 'var(--sds-font-body-base)' }}>
                        <input type="radio" name="radio-group" checked />
                        Radio Option 2
                      </label>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Toggles & Sliders</h4>
                    <div className="toggle-grid">
                      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--sds-size-space-300)', font: 'var(--sds-font-body-base)' }}>
                        Switch Control
                        <input type="checkbox" style={{ transform: 'scale(1.5)' }} />
                      </label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sds-size-space-200)' }}>
                        <label style={{ font: 'var(--sds-font-body-base)' }}>Slider Control</label>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          defaultValue="50"
                          style={{ width: '100%' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Media & Content */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Media & Content</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Avatars & Images</h4>
                    <div className="media-grid">
                      <div className="avatar-group">
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'var(--sds-color-background-brand-default)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--sds-color-text-brand-on-brand)',
                          font: 'var(--sds-font-body-base)',
                          fontWeight: '600'
                        }}>
                          JD
                        </div>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: 'var(--sds-color-background-positive-default)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--sds-color-text-positive-on-positive)',
                          font: 'var(--sds-font-body-small)',
                          fontWeight: '600'
                        }}>
                          AS
                        </div>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: 'var(--sds-color-background-warning-default)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--sds-color-text-warning-on-warning)',
                          font: 'var(--sds-font-body-small)',
                          fontWeight: '600',
                          fontSize: '10px'
                        }}>
                          M
                        </div>
                      </div>
                      <div style={{
                        width: '120px',
                        height: '80px',
                        border: '1px solid var(--sds-color-border-default-default)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-default-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--sds-color-text-default-secondary)',
                        font: 'var(--sds-font-body-small)'
                      }}>
                        Image Placeholder
                      </div>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Icons & Links</h4>
                    <div className="icon-link-grid">
                      <div className="icon-examples">
                        <span style={{ color: 'var(--sds-color-icon-default-default)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconHome size="24" />
                        </span>
                        <span style={{ color: 'var(--sds-color-icon-default-default)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconSettings size="24" />
                        </span>
                        <span style={{ color: 'var(--sds-color-icon-default-default)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconBarChart size="24" />
                        </span>
                        <span style={{ color: 'var(--sds-color-icon-default-default)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconMessageCircle size="24" />
                        </span>
                      </div>
                      <div className="link-examples">
                        <a href="#" style={{ color: 'var(--sds-color-text-brand-default)', textDecoration: 'underline', font: 'var(--sds-font-body-base)' }}>
                          Primary Link
                        </a>
                        <a href="#" style={{ color: 'var(--sds-color-text-default-secondary)', textDecoration: 'none', font: 'var(--sds-font-body-base)' }}>
                          Secondary Link
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags & Labels */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Tags & Labels</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Status Tags</h4>
                    <div className="tag-grid">
                      <span className="tag tag-brand">Brand</span>
                      <span style={{
                        padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                        borderRadius: 'var(--sds-size-radius-100)',
                        background: 'var(--sds-color-background-positive-tertiary)',
                        color: 'var(--sds-color-text-positive-default)',
                        font: 'var(--sds-font-body-small)',
                        border: '1px solid var(--sds-color-border-positive-tertiary)'
                      }}>
                        Success
                      </span>
                      <span style={{
                        padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                        borderRadius: 'var(--sds-size-radius-100)',
                        background: 'var(--sds-color-background-warning-tertiary)',
                        color: 'var(--sds-color-text-warning-default)',
                        font: 'var(--sds-font-body-small)',
                        border: '1px solid var(--sds-color-border-warning-tertiary)'
                      }}>
                        Warning
                      </span>
                      <span style={{
                        padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                        borderRadius: 'var(--sds-size-radius-100)',
                        background: 'var(--sds-color-background-danger-tertiary)',
                        color: 'var(--sds-color-text-danger-default)',
                        font: 'var(--sds-font-body-small)',
                        border: '1px solid var(--sds-color-border-danger-tertiary)'
                      }}>
                        Error
                      </span>
                      <span style={{
                        padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                        borderRadius: 'var(--sds-size-radius-100)',
                        background: 'var(--sds-color-background-neutral-tertiary)',
                        color: 'var(--sds-color-text-neutral-default)',
                        font: 'var(--sds-font-body-small)',
                        border: '1px solid var(--sds-color-border-neutral-tertiary)'
                      }}>
                        Neutral
                      </span>
                    </div>
                  </div>
                </div>

                {/* Navigation & Structure */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Navigation & Structure</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Tabs</h4>
                    <div className="tab-example">
                      <div style={{ 
                        display: 'flex', 
                        borderBottom: '1px solid var(--sds-color-border-default-default)',
                        marginBottom: 'var(--sds-size-space-400)'
                      }}>
                        <button style={{
                          background: 'transparent',
                          border: 'none',
                          padding: 'var(--sds-size-space-300) var(--sds-size-space-400)',
                          borderBottom: '2px solid var(--sds-color-border-brand-default)',
                          color: 'var(--sds-color-text-brand-default)',
                          font: 'var(--sds-font-body-base)',
                          cursor: 'pointer'
                        }}>
                          Active Tab
                        </button>
                        <button style={{
                          background: 'transparent',
                          border: 'none',
                          padding: 'var(--sds-size-space-300) var(--sds-size-space-400)',
                          borderBottom: '2px solid transparent',
                          color: 'var(--sds-color-text-default-secondary)',
                          font: 'var(--sds-font-body-base)',
                          cursor: 'pointer'
                        }}>
                          Inactive Tab
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Pagination</h4>
                    <div className="pagination-example">
                      <div style={{ display: 'flex', gap: 'var(--sds-size-space-200)', alignItems: 'center' }}>
                        <button style={{
                          background: 'transparent',
                          border: '1px solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-100)',
                          padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <IconChevronLeft size="16" />
                        </button>
                        <button style={{
                          background: 'var(--sds-color-background-brand-default)',
                          color: 'var(--sds-color-text-brand-on-brand)',
                          border: 'none',
                          borderRadius: 'var(--sds-size-radius-100)',
                          padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                          font: 'var(--sds-font-body-small)',
                          minWidth: '32px'
                        }}>
                          1
                        </button>
                        <button style={{
                          background: 'transparent',
                          border: '1px solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-100)',
                          padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                          font: 'var(--sds-font-body-small)',
                          minWidth: '32px',
                          cursor: 'pointer'
                        }}>
                          2
                        </button>
                        <button style={{
                          background: 'transparent',
                          border: '1px solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-100)',
                          padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                          font: 'var(--sds-font-body-small)',
                          minWidth: '32px',
                          cursor: 'pointer'
                        }}>
                          3
                        </button>
                        <button style={{
                          background: 'transparent',
                          border: '1px solid var(--sds-color-border-default-default)',
                          borderRadius: 'var(--sds-size-radius-100)',
                          padding: 'var(--sds-size-space-100) var(--sds-size-space-200)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <IconChevronRight size="16" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notifications & Feedback */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Notifications & Feedback</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Notifications</h4>
                    <div className="notification-grid">
                      <div style={{
                        padding: 'var(--sds-size-space-300) var(--sds-size-space-400)',
                        border: '1px solid var(--sds-color-border-positive-tertiary)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-positive-tertiary)',
                        borderLeft: '4px solid var(--sds-color-border-positive-default)'
                      }}>
                        <div style={{ font: 'var(--sds-font-body-base)', fontWeight: '600', color: 'var(--sds-color-text-positive-default)', marginBottom: 'var(--sds-size-space-100)' }}>
                          Success
                        </div>
                        <div style={{ font: 'var(--sds-font-body-small)', color: 'var(--sds-color-text-positive-secondary)' }}>
                          Your action was completed successfully.
                        </div>
                      </div>
                      
                      <div style={{
                        padding: 'var(--sds-size-space-300) var(--sds-size-space-400)',
                        border: '1px solid var(--sds-color-border-warning-tertiary)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-warning-tertiary)',
                        borderLeft: '4px solid var(--sds-color-border-warning-default)'
                      }}>
                        <div style={{ font: 'var(--sds-font-body-base)', fontWeight: '600', color: 'var(--sds-color-text-warning-default)', marginBottom: 'var(--sds-size-space-100)' }}>
                          Warning
                        </div>
                        <div style={{ font: 'var(--sds-font-body-small)', color: 'var(--sds-color-text-warning-secondary)' }}>
                          Please review your input before proceeding.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Tooltips</h4>
                    <div className="tooltip-example">
                      <button 
                        className="button button-size-medium button-variant-neutral"
                        title="This is a tooltip example"
                        style={{ position: 'relative' }}
                      >
                        Hover for Tooltip
                      </button>
                    </div>
                  </div>
                </div>

                {/* Data Display */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Data Display</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Table</h4>
                    <div className="table-example">
                      <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        border: '1px solid var(--sds-color-border-default-default)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        overflow: 'hidden'
                      }}>
                        <thead style={{ background: 'var(--sds-color-background-default-secondary)' }}>
                          <tr>
                            <th style={{ padding: 'var(--sds-size-space-300)', textAlign: 'left', font: 'var(--sds-font-body-base)', fontWeight: '600', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              Name
                            </th>
                            <th style={{ padding: 'var(--sds-size-space-300)', textAlign: 'left', font: 'var(--sds-font-body-base)', fontWeight: '600', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              Status
                            </th>
                            <th style={{ padding: 'var(--sds-size-space-300)', textAlign: 'left', font: 'var(--sds-font-body-base)', fontWeight: '600', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{ padding: 'var(--sds-size-space-300)', font: 'var(--sds-font-body-base)', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              John Doe
                            </td>
                            <td style={{ padding: 'var(--sds-size-space-300)', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              <span style={{
                                padding: 'var(--sds-size-space-050) var(--sds-size-space-200)',
                                borderRadius: 'var(--sds-size-radius-100)',
                                background: 'var(--sds-color-background-positive-tertiary)',
                                color: 'var(--sds-color-text-positive-default)',
                                font: 'var(--sds-font-body-small)'
                              }}>
                                Active
                              </span>
                            </td>
                            <td style={{ padding: 'var(--sds-size-space-300)', borderBottom: '1px solid var(--sds-color-border-default-default)' }}>
                              <button className="button button-size-small button-variant-subtle">Edit</button>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ padding: 'var(--sds-size-space-300)', font: 'var(--sds-font-body-base)' }}>
                              Jane Smith
                            </td>
                            <td style={{ padding: 'var(--sds-size-space-300)' }}>
                              <span style={{
                                padding: 'var(--sds-size-space-050) var(--sds-size-space-200)',
                                borderRadius: 'var(--sds-size-radius-100)',
                                background: 'var(--sds-color-background-neutral-tertiary)',
                                color: 'var(--sds-color-text-neutral-default)',
                                font: 'var(--sds-font-body-small)'
                              }}>
                                Pending
                              </span>
                            </td>
                            <td style={{ padding: 'var(--sds-size-space-300)' }}>
                              <button className="button button-size-small button-variant-subtle">Edit</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Menu & List</h4>
                    <div className="menu-example">
                      <div style={{
                        border: '1px solid var(--sds-color-border-default-default)',
                        borderRadius: 'var(--sds-size-radius-200)',
                        background: 'var(--sds-color-background-default-default)',
                        padding: 'var(--sds-size-space-200)',
                        minWidth: '200px'
                      }}>
                        <div style={{
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          font: 'var(--sds-font-body-base)',
                          cursor: 'pointer',
                          borderRadius: 'var(--sds-size-radius-100)',
                          backgroundColor: 'var(--sds-color-background-brand-tertiary)',
                          color: 'var(--sds-color-text-brand-default)'
                        }}>
                          Selected Item
                        </div>
                        <div style={{
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          font: 'var(--sds-font-body-base)',
                          cursor: 'pointer'
                        }}>
                          Menu Item 2
                        </div>
                        <div style={{
                          padding: 'var(--sds-size-space-200) var(--sds-size-space-300)',
                          font: 'var(--sds-font-body-base)',
                          cursor: 'pointer'
                        }}>
                          Menu Item 3
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Typography Samples */}
                <div className="primitive-group">
                  <h3 style={{ font: 'var(--sds-font-subheading)', marginBottom: 'var(--sds-size-space-400)' }}>Typography</h3>
                  
                  <div className="primitive-subgroup">
                    <h4 style={{ font: 'var(--sds-font-body-base)', marginBottom: 'var(--sds-size-space-300)', fontWeight: '600' }}>Text Hierarchy</h4>
                    <div className="typography-showcase">
                      <h1 style={{ font: 'var(--sds-font-title-page)', margin: '0 0 var(--sds-size-space-200) 0' }}>
                        Page Title
                      </h1>
                      <h2 style={{ font: 'var(--sds-font-heading)', margin: '0 0 var(--sds-size-space-200) 0' }}>
                        Section Heading
                      </h2>
                      <h3 style={{ font: 'var(--sds-font-subheading)', margin: '0 0 var(--sds-size-space-200) 0' }}>
                        Subsection Heading
                      </h3>
                      <p style={{ font: 'var(--sds-font-body-base)', margin: '0 0 var(--sds-size-space-200) 0' }}>
                        Body text demonstrates how typography tokens affect readability and visual hierarchy in the design system.
                      </p>
                      <p style={{ font: 'var(--sds-font-body-small)', color: 'var(--sds-color-text-default-secondary)', margin: '0' }}>
                        Small text for captions, metadata, and secondary information.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
          
        </div>
      </div>
    </div>
  );
};

// Basic CSS for preview components (this would be enhanced with SDS styles)
const previewCSS = `
.component-preview {
  padding: 20px;
  background: var(--sds-color-background-default-default, #ffffff);
  border-radius: var(--sds-size-radius-200, 0.5rem);
  border: 1px solid var(--sds-color-border-default-default, #d9d9d9);
}

.component-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.component-group {
  padding: 16px;
  border: 1px solid var(--sds-color-border-default-default, #d9d9d9);
  border-radius: var(--sds-size-radius-100, 0.25rem);
}

.component-group h4 {
  margin: 0 0 12px 0;
  font: var(--sds-font-subheading, 500 1.25rem "Inter", sans-serif);
  color: var(--sds-color-text-default-default, #1e1e1e);
}

.button-examples, .form-examples, .card-examples {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card {
  border: 1px solid var(--sds-color-border-default-default, #d9d9d9);
  border-radius: var(--sds-size-radius-200, 0.5rem);
  overflow: hidden;
}

.card-header {
  padding: 16px;
  background: var(--sds-color-background-default-secondary, #f5f5f5);
  border-bottom: 1px solid var(--sds-color-border-default-default, #d9d9d9);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-body {
  padding: 16px;
}

.card-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.tag {
  padding: 4px 8px;
  border-radius: var(--sds-size-radius-100, 0.25rem);
  font: var(--sds-font-body-small, 400 0.875rem "Inter", sans-serif);
}

.tag-brand {
  background: var(--sds-color-background-brand-tertiary, #f5f5f5);
  color: var(--sds-color-text-brand-default, #2c2c2c);
}

.typography-examples {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.color-swatch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
}

.color-swatch {
  height: 60px;
  border-radius: var(--sds-size-radius-100, 0.25rem);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font: var(--sds-font-body-small, 400 0.875rem "Inter", sans-serif);

}

/* Card Examples Styles - Using Official SDS Classes */
.cards-showcase {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-800);
}

.card-group {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-400);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--sds-size-space-400);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--sds-size-space-400);
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--sds-size-space-400);
}

/* Mobile responsive card grids */
@media (max-width: 768px) {
  .card-grid,
  .stats-grid,
  .testimonial-grid {
    grid-template-columns: 1fr;
  }
}

/* Official SDS Dialog Styles - Exact match to figma/sds */
.dialog-container {
  align-items: center;
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  z-index: var(--global-stack-dialog-container);
}

.dialog-backdrop {
  backdrop-filter: var(--sds-effects-backdrop-filter-blur-overlay);
  background: var(--sds-color-background-utilities-scrim);
  bottom: 0;
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  z-index: var(--global-stack-dialog-backdrop);
}

.dialog {
  --dialog-padding-y: var(--sds-size-space-800);
  background: var(--sds-color-background-default-default);
  box-shadow: var(--sds-effects-shadows-drop-shadow-400);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding-bottom: var(--dialog-padding-y);
  padding-top: var(--dialog-padding-y);
  position: relative;
}

.dialog:focus {
  outline: none;
}

.dialog .dialog-close {
  position: absolute;
  top: var(--sds-size-space-200);
  right: var(--sds-size-space-200);
}

.dialog-type-card {
  border-radius: var(--sds-size-radius-200);
  border: var(--sds-size-stroke-border) solid var(--sds-color-border-default-default);
  max-width: var(--global-dialog-max-width);
  width: calc(100% - var(--sds-size-space-400) * 2);
}

.dialog-type-sheet {
  align-self: flex-end;
  border-top: var(--sds-size-stroke-border) solid var(--sds-color-border-default-default);
  max-width: 100%;
  width: 100%;
  padding-left: calc((100% - min(var(--global-container-max-width), 100%)) / 2);
  padding-right: calc((100% - min(var(--global-container-max-width), 100%)) / 2);
}

.dialog-title,
.dialog-description,
.dialog .button-group,
.dialog-body {
  padding-left: var(--sds-size-space-800);
  padding-right: var(--sds-size-space-800);
}

.dialog-body-bleed {
  margin-left: calc(-1 * var(--sds-size-space-800));
  margin-right: calc(-1 * var(--sds-size-space-800));
  --table-gutter-inset: var(--sds-size-space-800);
}

.dialog .button-group {
  margin-top: var(--sds-size-space-600);
}

.dialog-body {
  margin-top: var(--sds-size-space-600);
}

.dialog-description {
  margin-top: var(--sds-size-space-200);
}

/* Comprehensive Primitives Showcase Styles */
.primitives-showcase {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-1200, 3rem);
}

.primitive-group {
  background: var(--sds-color-background-default-default, #ffffff);
  border: 1px solid var(--sds-color-border-default-default, #d9d9d9);
  border-radius: var(--sds-size-radius-300, 0.75rem);
  padding: var(--sds-size-space-600, 1.5rem);
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-600, 1.5rem);
}

.primitive-subgroup {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-300, 0.75rem);
}

/* Button and Action Grids */
.button-grid,
.icon-button-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sds-size-space-300, 0.75rem);
}

.icon-button-grid {
  gap: var(--sds-size-space-200, 0.5rem);
}

/* Form Control Grids */
.input-grid,
.select-grid,
.choice-grid,
.toggle-grid {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-400, 1rem);
}

.choice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--sds-size-space-300, 0.75rem);
}

.toggle-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--sds-size-space-400, 1rem);
  align-items: start;
}

/* Media and Content Grids */
.media-grid {
  display: flex;
  align-items: center;
  gap: var(--sds-size-space-600, 1.5rem);
  flex-wrap: wrap;
}

.avatar-group {
  display: flex;
  gap: var(--sds-size-space-300, 0.75rem);
  align-items: center;
}

.icon-link-grid {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-400, 1rem);
}

.icon-examples {
  display: flex;
  gap: var(--sds-size-space-400, 1rem);
}

.link-examples {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-200, 0.5rem);
}

/* Tag Grid */
.tag-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sds-size-space-300, 0.75rem);
}

/* Navigation Elements */
.tab-example,
.pagination-example {
  display: flex;
  justify-content: flex-start;
}

/* Notification Grid */
.notification-grid {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-400, 1rem);
}

/* Tooltip Example */
.tooltip-example {
  display: flex;
  justify-content: flex-start;
}

/* Table and Menu Examples */
.table-example,
.menu-example {
  overflow-x: auto;
}

/* Typography Showcase */
.typography-showcase {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-300, 0.75rem);
}

/* Mobile Responsive Adjustments for Primitives */
@media (max-width: 768px) {
  .primitives-showcase {
    gap: var(--sds-size-space-800, 2rem);
  }
  
  .primitive-group {
    padding: var(--sds-size-space-400, 1rem);
    gap: var(--sds-size-space-400, 1rem);
  }
  
  .primitive-subgroup {
    gap: var(--sds-size-space-200, 0.5rem);
  }
  
  .button-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: var(--sds-size-space-200, 0.5rem);
  }
  
  .icon-button-grid {
    justify-content: flex-start;
  }
  
  .choice-grid {
    grid-template-columns: 1fr;
  }
  
  .toggle-grid {
    grid-template-columns: 1fr;
  }
  
  .media-grid {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sds-size-space-400, 1rem);
  }
  
  .icon-examples {
    gap: var(--sds-size-space-300, 0.75rem);
  }
  
  .tag-grid {
    gap: var(--sds-size-space-200, 0.5rem);
  }
}

/* Missing SDS Card CSS Classes */
.card {
  --border-radius: var(--sds-size-radius-200);
  background: var(--sds-color-background-default-default);
  border-radius: var(--border-radius);
  gap: var(--sds-size-space-600);
  display: flex;
  position: relative;
}

.card.card-direction-vertical {
  flex-direction: column;
}

.card.card-direction-horizontal {
  flex-direction: row;
}

.card.card-variant-stroke {
  box-shadow:
    inset 0 0 0 var(--sds-size-stroke-border)
      var(--sds-color-border-default-default),
    var(--sds-effects-shadows-drop-shadow-300);
}

.card.card-variant-brand {
  background: var(--sds-color-background-brand-default);
  box-shadow:
    inset 0 0 0 var(--sds-size-stroke-brand)
      var(--sds-color-border-default-default),
    var(--sds-effects-shadows-drop-shadow-300);
  color: var(--sds-color-text-brand-on-brand);
}

.card.card-variant-brand .text-list {
  color: inherit;
}

.card.card-padding-600 {
  padding: var(--sds-size-space-600);
}

.card.card-padding-800 {
  padding: var(--sds-size-space-800);
}

.card.card-align-start {
  --content-align: start;
}

.card.card-align-center {
  --content-align: center;
}

.card.card-align-end {
  --content-align: end;
}

.card-content {
  align-items: var(--content-align, start);
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-600);
  grid-area: content;
}

.card-content > * {
  width: 100%;
}

.card:has(.card-interaction[data-hovered]:not([data-focus-visible])) {
  background: var(--sds-color-background-default-default-hover);
}

/* Missing SDS Flex CSS Classes */
.flex {
  --flex-gap: 0px;
  align-items: var(--flex-align-secondary, start);
  display: flex;
  flex-direction: var(--flex-direction, row);
  gap: var(--flex-gap);
  justify-content: var(--flex-align-primary, start);
}

.flex.flex-direction-column {
  --flex-direction: column;
}

.flex.flex-direction-row {
  --flex-direction: row;
}

.flex.flex-align-primary-start {
  --flex-align-primary: start;
}

.flex.flex-align-primary-center {
  --flex-align-primary: center;
}

.flex.flex-align-primary-stretch {
  --flex-align-primary: stretch;
}

.flex.flex-align-secondary-start {
  --flex-align-secondary: start;
}

.flex.flex-align-secondary-center {
  --flex-align-secondary: center;
}

.flex.flex-type-auto {
  --flex-type: auto;
}

.flex.flex-gap-200 {
  --flex-gap: var(--sds-size-space-200);
}

/* Missing SDS Text CSS Classes */
.text-heading {
  font: var(--sds-font-heading);
  color: var(--sds-color-text-default-default);
}

.text-title-page {
  font: var(--sds-font-title-page);
  color: var(--sds-color-text-default-default);
}

.text-body-base {
  font: var(--sds-font-body-base);
  color: var(--sds-color-text-default-default);
}

.text-list {
  display: flex;
  flex-direction: column;
  gap: var(--sds-size-space-300);
  list-style: none;
  margin: 0;
  padding: 0;
}

.text-list.text-list-density-default {
  gap: var(--sds-size-space-300);
}

.text-list-item {
  font: var(--sds-font-body-base);
  color: var(--sds-color-text-default-default);
}

/* Card brand variant text inheritance */
.card.card-variant-brand .text-heading,
.card.card-variant-brand .text-title-page,
.card.card-variant-brand .text-body-base,
.card.card-variant-brand .text-list-item {
  color: inherit;
}
`;

// Inject the preview CSS
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = previewCSS;
  document.head.appendChild(styleElement);
} 