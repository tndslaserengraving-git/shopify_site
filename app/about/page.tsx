import { Shield, Star, Award } from 'lucide-react';
import VeteranBadge from '@/components/ui/VeteranBadge';

export const metadata = {
  title: 'About',
  description: 'Meet TN Dickinson Scholfield, a 23-year U.S. Army veteran and the maker behind TNDS Laser Engraving in St. Augustine, FL.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Hero card */}
      <div
        className="rounded-xl p-8 sm:p-12 mb-12 relative overflow-hidden"
        style={{ background: '#111214', border: '1px solid rgba(188,131,24,0.15)' }}
      >
        {/* Diagonal accent lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.04,
            backgroundImage:
              'repeating-linear-gradient(60deg, transparent, transparent 40px, rgba(188,131,24,0.8) 40px, rgba(188,131,24,0.8) 41px)',
          }}
          aria-hidden="true"
        />
        <div className="relative">
          <VeteranBadge className="mb-5" />
          <h1
            className="font-heading font-black text-brand-text leading-tight mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.02em' }}
          >
            Built on Service.<br />
            <span className="gold-text">Crafted with Pride.</span>
          </h1>
          <p className="font-body text-white/60 text-lg leading-relaxed max-w-2xl">
            TNDS Laser Engraving is run by TN Dickinson Scholfield, a 23-year U.S. Army
            veteran who brings the same precision, discipline, and commitment to excellence
            from service into every laser-engraved piece.
          </p>
        </div>
      </div>

      {/* Value pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        {[
          {
            icon: Shield,
            title: 'Veteran-Owned',
            body: 'Founded and run by a 23-year U.S. Army veteran. Service is in our DNA.',
          },
          {
            icon: Star,
            title: 'Precision Crafted',
            body: 'Every cut, every line, every engraving made with meticulous attention to detail.',
          },
          {
            icon: Award,
            title: 'Quality Guaranteed',
            body: "We're not satisfied until you are. Every piece leaves our studio with pride.",
          },
        ].map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="text-center p-6 rounded-lg"
            style={{ background: '#111214', border: '1px solid rgba(188,131,24,0.12)' }}
          >
            <Icon
              size={26}
              aria-hidden="true"
              style={{ color: '#BC8318', margin: '0 auto 12px' }}
            />
            <h3 className="font-heading font-bold text-brand-text text-base mb-2">{title}</h3>
            <p className="font-body text-white/45 text-sm leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      {/* Story */}
      <div>
        <div className="section-rule" />
        <span className="tac-label">Our Story</span>
        <h2
          className="font-heading font-black text-brand-text mt-2 mb-6"
          style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.01em' }}
        >
          The Name Behind the Name
        </h2>
        <div className="space-y-4 font-body text-white/50 text-base leading-relaxed">
          <p>
            TNDS are my initials: TN Dickinson Scholfield. When I started engraving, I wanted a
            name that stood for the standard I hold my work to, so I turned my initials into{' '}
            <strong className="text-white/80">Top Notch Design Studio</strong>. Today it&apos;s TNDS
            Laser Engraving, but the meaning hasn&apos;t changed. My name is on every piece that
            leaves my shop, and I don&apos;t put it on anything less than top notch.
          </p>
          <p>
            I served 23 years in the U.S. Army, where I learned that details matter and that you
            finish the job right. I bring that same precision and discipline into the workshop.
            What started as a hobby became a passion, and then a business built around meaningful,
            personalized pieces.
          </p>
          <p>
            I&apos;m based in St. Augustine, Florida, and I engrave wood, slate, acrylic, glass,
            leather and metal. I work with individuals, families and businesses across St. Johns
            County, Jacksonville and Northeast Florida, and you&apos;ll find me at local markets
            throughout the year.
          </p>
          <p>
            Whether it&apos;s a wedding gift, client gifts for your business, or a commemorative
            piece for a fellow veteran, you&apos;re working directly with me from first message to
            finished piece.
          </p>
        </div>
      </div>
    </div>
  );
}
