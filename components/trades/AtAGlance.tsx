import { SITE } from '@/lib/site';
import { GlanceBox } from '@/components/seo/GlanceBox';

export const TRADES_LAST_UPDATED = '2026-12-16';
/** /home-service-marketing changed when HVAC was added. */
export const HUB_LAST_UPDATED = '2026-12-21';

export interface Glance {
  forWhom: string;
  included: string;
  price: string;
  timeline: string;
}

/** Trade-page summary box: the shared GlanceBox with the trade fields and contact details. */
export function AtAGlance({ glance, updated = TRADES_LAST_UPDATED }: { glance: Glance; updated?: string }) {
  return (
    <GlanceBox
      updated={updated}
      rows={[
        ['Who it is for', glance.forWhom],
        ['What is included', glance.included],
        ['Price', glance.price],
        ['Timeline', glance.timeline],
        ['Contact', `${SITE.email} or WhatsApp ${SITE.phone}`],
      ]}
    />
  );
}
