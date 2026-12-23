'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/utils/analytics';

/**
 * One delegated listener for every WhatsApp, email and phone link on the site, including ones written
 * inside article HTML. Only the page path and where the link sits are sent: never the address, number
 * or pre-filled message.
 */
function linkLocation(a: Element): string {
  const marked = a.closest<HTMLElement>('[data-link-location]');
  if (marked?.dataset.linkLocation) return marked.dataset.linkLocation;
  if (a.closest('footer')) return 'footer';
  if (a.closest('header')) return 'header';
  return a.closest('section[id]')?.id || 'page_body';
}

export function LinkTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const event = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)
        ? 'whatsapp_click'
        : href.startsWith('mailto:')
          ? 'email_click'
          : href.startsWith('tel:')
            ? 'phone_click'
            : null;
      if (event) trackEvent(event, { page_path: window.location.pathname, link_location: linkLocation(a) });
    };
    // Capture phase, so a component that stops propagation cannot hide the click.
    document.addEventListener('click', onClick, true);
    // Middle-click opens the link in a new tab and fires auxclick instead of click.
    const onAux = (e: MouseEvent) => e.button === 1 && onClick(e);
    document.addEventListener('auxclick', onAux, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('auxclick', onAux, true);
    };
  }, []);
  return null;
}
