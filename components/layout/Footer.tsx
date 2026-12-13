import Link from 'next/link';
import { Camera, PlayCircle, Music2, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#07070A', borderTop: '1px solid rgba(201,162,39,0.15)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/tnds-logo.png"
              alt="TNDS Laser Engraving"
              width={665}
              height={447}
              className="mb-4"
              style={{ height: 56, width: 'auto' }}
            />
            <div className="flex items-center gap-2 mb-3">
              <Shield size={12} style={{ color: '#C9A227' }} aria-hidden="true" />
              <span className="tac-label" style={{ fontSize: 9 }}>Veteran-Owned &amp; Operated</span>
            </div>
            <p className="font-body text-white/40 text-sm leading-relaxed">
              Precision laser engraving from St. Augustine, FL, for gifts, your own items, and
              businesses across St. Johns County and Jacksonville.
            </p>
            <a
              href="mailto:tndslaserengraving@gmail.com"
              className="font-body text-sm text-white/55 hover:text-gold-light transition-colors duration-150 no-underline inline-block mt-3"
            >
              tndslaserengraving@gmail.com
            </a>
          </div>

          {/* Quick links */}
          <div>
            <p className="tac-label mb-4" style={{ fontSize: 9 }}>Quick Links</p>
            <ul className="flex flex-col gap-2">
              {[
                ['/shop', 'Shop'],
                ['/custom-order', 'Custom Orders'],
                ['/business', 'For Business'],
                ['/gallery', 'Gallery'],
                ['/videos', 'Videos'],
                ['/reviews', 'Reviews'],
                ['/about', 'About'],
                ['/contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-sm text-white/40 hover:text-gold-light transition-colors duration-150 no-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="tac-label mb-4" style={{ fontSize: 9 }}>Connect</p>
            <div className="flex gap-3">
              {[
                { href: 'https://www.instagram.com/tndslaserengraving', Icon: Camera, label: 'Instagram' },
                { href: 'https://www.youtube.com/@TNDSLaserEngraving', Icon: PlayCircle, label: 'YouTube' },{ href: 'https://www.tiktok.com/@tnds.laser.engrav', Icon: Music2, label: 'TikTok' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="font-body font-bold text-white/40 hover:text-gold transition-colors duration-150 flex items-center gap-1.5 no-underline"
                  style={{
                    fontSize: 11,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(201,162,39,0.15)',
                    padding: '6px 10px',
                    borderRadius: 4,
                    letterSpacing: '0.05em',
                  }}
                >
                  <Icon size={13} aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="font-body text-center text-xs text-white/25 pt-6"
          style={{ borderTop: '1px solid rgba(237,235,230,0.06)' }}
        >
          © {new Date().getFullYear()} TNDS Laser Engraving · St. Augustine, FL. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
