import Link from 'next/link';
import { ArrowRight, Gift, Hammer, Award, Building2, Check } from 'lucide-react';

export const metadata = {
  title: 'Business & Corporate Engraving',
  description:
    'Branded client gifts, employee awards, and engraving for local makers. Veteran-owned TNDS Laser Engraving serves businesses in St. Augustine, St. Johns County, and Jacksonville, FL.',
};

const OFFERS = [
  {
    icon: Gift,
    title: 'Client & Employee Gifts',
    body: 'Your logo on tumblers, coasters, cutting boards, keychains and more. Thank-yous, closing gifts, and holiday gifts your clients actually keep.',
  },
  {
    icon: Award,
    title: 'Awards & Recognition',
    body: 'Plaques, signs, and keepsakes for milestones, retirements, teams, and events, engraved with names and dates.',
  },
  {
    icon: Hammer,
    title: 'Engraving for Makers',
    body: 'You build it, we brand it. Logos and custom designs engraved on your boards, signs, and products, billed per job or monthly.',
  },
  {
    icon: Building2,
    title: 'Branded Business Items',
    body: 'Metal business cards, signage, and branded pieces for your counter, office, or booth.',
  },
];

const STEPS = [
  { n: '01', title: 'Tell us what you need', body: 'Item, quantity, your logo, and when you need it.' },
  { n: '02', title: 'Get a quote & proof', body: 'Clear per-piece pricing and a digital proof within 24 hours. Nothing is made until you approve it.' },
  { n: '03', title: 'We produce & deliver', body: 'Engraved in St. Augustine and ready for local pickup or shipped. We invoice your business.' },
];

const WHY = [
  'Veteran-owned and operated in St. Augustine, FL',
  'Small runs welcome. No giant minimums',
  'Your logo set up once and kept on file for reorders',
  'One point of contact from quote to delivery',
];

export default function BusinessPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 lg:px-8" style={{ background: '#0A0A0B' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.06,
            backgroundImage: 'radial-gradient(circle, rgba(188,131,24,0.8) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="tac-label block mb-4">For Business</span>
          <h1
            className="font-heading font-black text-brand-text leading-tight mb-5"
            style={{ fontSize: 'clamp(34px, 5vw, 60px)', letterSpacing: '-0.02em' }}
          >
            Branded Gifts &amp; Engraving<br />
            <span className="gold-text">for Local Businesses</span>
          </h1>
          <p className="font-body text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Client gifts, employee recognition, and engraving for makers, for businesses in
            St. Augustine, St. Johns County, and Jacksonville. Your logo, done right, every time.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/custom-order?product=business-bulk" className="btn-gold">
              Request a Business Quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href="mailto:tndslaserengraving@gmail.com?subject=Business%20order%20inquiry" className="btn-outline">
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="section-rule" />
        <span className="tac-label">What We Make</span>
        <h2
          className="font-heading font-black text-brand-text mt-2 mb-10"
          style={{ fontSize: 'clamp(24px, 3vw, 34px)', letterSpacing: '-0.01em' }}
        >
          Built for Your Brand
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFERS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="p-6 rounded-lg"
              style={{ background: '#111214', border: '1px solid rgba(188,131,24,0.12)' }}
            >
              <div
                className="flex items-center justify-center rounded-full mb-4"
                style={{ width: 40, height: 40, background: 'rgba(188,131,24,0.1)', border: '1px solid rgba(188,131,24,0.3)', color: '#BC8318' }}
              >
                <Icon size={18} aria-hidden="true" />
              </div>
              <h3 className="font-heading font-black text-brand-text mb-2" style={{ fontSize: 18 }}>{title}</h3>
              <p className="font-body text-white/50 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#111214', borderTop: '1px solid rgba(188,131,24,0.12)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="section-rule" />
          <span className="tac-label">How It Works</span>
          <h2
            className="font-heading font-black text-brand-text mt-2 mb-10"
            style={{ fontSize: 'clamp(24px, 3vw, 34px)', letterSpacing: '-0.01em' }}
          >
            Quote to Delivery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div key={s.n}>
                <div className="gold-text font-heading font-black mb-2" style={{ fontSize: 34 }}>{s.n}</div>
                <h3 className="font-heading font-black text-brand-text mb-2" style={{ fontSize: 18 }}>{s.title}</h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us + CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="section-rule" />
          <span className="tac-label">Why TNDS</span>
          <h2
            className="font-heading font-black text-brand-text mt-2 mb-6"
            style={{ fontSize: 'clamp(24px, 3vw, 34px)', letterSpacing: '-0.01em' }}
          >
            A Local Partner, Not a Catalog
          </h2>
          <ul className="flex flex-col gap-3">
            {WHY.map((w) => (
              <li key={w} className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center flex-shrink-0 rounded-full"
                  style={{ width: 20, height: 20, background: 'rgba(188,131,24,0.1)', border: '1px solid rgba(188,131,24,0.3)', color: '#BC8318' }}
                >
                  <Check size={11} aria-hidden="true" />
                </div>
                <span className="font-body font-semibold text-white/60" style={{ fontSize: 14 }}>{w}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-xl text-center" style={{ background: '#111214', border: '1px solid rgba(188,131,24,0.2)' }}>
          <h3 className="font-heading font-black text-brand-text mb-3" style={{ fontSize: 24 }}>
            Have a project or a deadline?
          </h3>
          <p className="font-body text-white/55 text-sm leading-relaxed mb-6">
            Tell us the item, the quantity, and when you need it. We&apos;ll come back with pricing
            and a proof within 24 hours.
          </p>
          <Link href="/custom-order?product=business-bulk" className="btn-gold">
            Request a Business Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="font-body text-white/35 text-xs mt-4">
            Or email <a href="mailto:tndslaserengraving@gmail.com" className="text-gold no-underline">tndslaserengraving@gmail.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
