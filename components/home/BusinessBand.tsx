import Link from 'next/link';
import { ArrowRight, Gift, Wrench, Building2 } from 'lucide-react';

// Homepage: the three ways to work with TNDS.
const PATHS = [
  {
    icon: Gift,
    title: 'Personalized Gifts',
    body: 'Names, dates, and designs on ready-made pieces. Ornaments, cutting boards, coasters, keychains and more.',
    href: '/shop',
    cta: 'Shop gifts',
  },
  {
    icon: Wrench,
    title: 'Engrave Your Item',
    body: 'Bring us something you already own (tumblers, tools, knives, gear) and we engrave it.',
    href: '/custom-order?product=other',
    cta: 'Start a custom order',
  },
  {
    icon: Building2,
    title: 'For Your Business',
    body: 'Branded client and employee gifts, awards, and engraving for local makers. Small runs welcome.',
    href: '/business',
    cta: 'See business orders',
  },
];

export default function BusinessBand() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="section-rule" />
      <span className="tac-label">How We Can Help</span>
      <h2
        className="font-heading font-black text-brand-text mt-2 mb-10"
        style={{ fontSize: 'clamp(24px, 3vw, 34px)', letterSpacing: '-0.01em' }}
      >
        Three Ways to Work With Us
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PATHS.map(({ icon: Icon, title, body, href, cta }) => (
          <Link
            key={title}
            href={href}
            className="bracket-box p-6 rounded-lg no-underline flex flex-col"
            style={{ background: '#111214', border: '1px solid rgba(188,131,24,0.15)' }}
          >
            <div
              className="flex items-center justify-center rounded-full mb-4"
              style={{ width: 40, height: 40, background: 'rgba(188,131,24,0.1)', border: '1px solid rgba(188,131,24,0.3)', color: '#BC8318' }}
            >
              <Icon size={18} aria-hidden="true" />
            </div>
            <h3 className="font-heading font-black text-brand-text mb-2" style={{ fontSize: 20 }}>{title}</h3>
            <p className="font-body text-white/50 text-sm leading-relaxed mb-5 flex-1">{body}</p>
            <span
              className="font-body font-bold text-gold flex items-center gap-1.5"
              style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            >
              {cta} <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
