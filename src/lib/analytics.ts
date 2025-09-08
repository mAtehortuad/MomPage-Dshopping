// Placeholder para Google Analytics y otros servicios de tracking

export interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

export const trackEvent = ({ action, category, label, value }: AnalyticsEvent) => {
  // En producción aquí iría Google Analytics, Mixpanel, etc.
  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics Event:', { action, category, label, value });
  }
  
  // Ejemplo para GA4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

export const trackPageView = (path: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Page View:', path);
  }
  
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', import.meta.env.VITE_GA_TRACKING_ID, {
      page_path: path,
    });
  }
};

// Eventos específicos del e-commerce
export const trackPurchase = (items: any[], value: number, currency = 'CRC') => {
  trackEvent({
    action: 'purchase',
    category: 'ecommerce',
    value,
  });
};

export const trackAddToCart = (itemName: string, price: number) => {
  trackEvent({
    action: 'add_to_cart',
    category: 'ecommerce',
    label: itemName,
    value: price,
  });
};

export const trackNewsletterSignup = (email: string) => {
  trackEvent({
    action: 'newsletter_signup',
    category: 'engagement',
    label: email,
  });
};

// Declaración de tipos para GA
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}
