import Image from 'next/image';
import { Check } from 'lucide-react';

export default function VeteranStory() {
  const values = [
    'Military-grade precision on every piece',
    'Satisfaction guaranteed, no exceptions',
    'Veteran-owned, American-operated',
  ];

  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8"
      style={{ background: '#111214', borderTop: '1px solid rgba(188,131,24,0.12)' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Copy */}
        <div>
          <div className="section-rule" />
          <span className="tac-label block mb-3">Our Story</span>
          <h2
            className="font-heading font-black text-brand-text leading-tight mb-6"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
          >
            Built on Service.<br />
            <span className="gold-text">Crafted with Pride.</span>
          </h2>
          <p className="font-body text-white/50 text-base leading-relaxed mb-4">
            TNDS is my name: TN Dickinson Scholfield. After 23 years in the U.S. Army, I brought
            the same discipline, attention to detail, and commitment to excellence into every
            piece I engrave here in St. Augustine. If it carries my initials, it&apos;s top notch.
          </p>
          <p className="font-body text-white/50 text-base leading-relaxed mb-8">
            Whether it&apos;s a personalized gift for a loved one, an engraving on something you
            already own, or a batch of branded gifts for your clients and team, every order is
            treated with the care it deserves.
          </p>

          {/* Values checklist */}
          <ul className="flex flex-col gap-3">
            {values.map((v) => (
              <li key={v} className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center flex-shrink-0 rounded-full"
                  style={{
                    width: 20,
                    height: 20,
                    background: 'rgba(188,131,24,0.1)',
                    border: '1px solid rgba(188,131,24,0.3)',
                    color: '#BC8318',
                  }}
                >
                  <Check size={11} aria-hidden="true" />
                </div>
                <span className="font-body font-semibold text-white/50" style={{ fontSize: 13 }}>
                  {v}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Owner photo */}
        <div className="relative">
          <div
            className="bracket-box rounded-lg overflow-hidden"
            style={{
              aspectRatio: '4/5',
              border: '1px solid rgba(188,131,24,0.15)',
              position: 'relative',
            }}
          >
            <Image
              src="/owner.jpg"
              alt="TN Dickinson Scholfield, owner of TNDS Laser Engraving"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Gold accent bar */}
          <div
            className="absolute rounded-sm"
            style={{
              bottom: -10,
              left: 24,
              right: 24,
              height: 3,
              background: 'linear-gradient(90deg, #6B4509, #BC8318, transparent)',
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
