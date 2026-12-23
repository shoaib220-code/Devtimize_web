// GA4 Event Tracking Helper — Devtimize
// Usage: trackEvent('cta_click', { button: 'Get a Quote', page: 'homepage' })

declare global {
  interface Window { gtag: (...args: any[]) => void; }
}

export const trackEvent = (
  eventName: string,
  params?: Record<string, string | number | boolean>
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
};

// Pre-built tracking calls — import and use these directly in components

export const trackCTAClick = (buttonLabel: string, page: string) =>
  trackEvent('cta_click', { button_label: buttonLabel, page_location: page });

export const trackChatbotOpen = () =>
  trackEvent('chatbot_open', { engagement_type: 'devbot' });

export const trackChatbotLead = () =>
  trackEvent('chatbot_lead', { conversion: true });

/** Call only after a lead has actually been saved. Never pass names, emails, phone numbers or message text. */
export const trackLead = (source: 'contact_form' | 'devbot', projectType?: string) =>
  trackEvent('generate_lead', {
    lead_source: source,
    ...(projectType ? { project_type: projectType } : {}),
    page_path: window.location.pathname,
  });

export const trackProjectView = (projectName: string) =>
  trackEvent('project_view', { project_name: projectName });

export const trackBlogEngagement = (postTitle: string) =>
  trackEvent('blog_engagement', { post_title: postTitle, engaged: true });

export const trackServiceView = (serviceName: string) =>
  trackEvent('service_view', { service_name: serviceName });
