import React, { useEffect, useState } from 'react';
import { ANNOUNCEMENT, isAnnouncementActive, type Announcement } from '../lib/announcement';
import { requestIframeResize } from '../lib/request-iframe-resize';

export function AnnouncementContent({ announcement }: { announcement: Announcement }) {
  return (
    <section
      aria-label="Announcement"
      data-announcement
      className="mb-8 w-full max-w-3xl rounded-xl bg-white px-5 py-4 text-center shadow-xl sm:px-6"
    >
      <h2 className="text-base font-bold leading-snug text-slate-950 font-display sm:text-lg">{announcement.title}</h2>
      <div className="mt-2 space-y-2 text-left text-sm leading-relaxed text-slate-600 font-body">
        {announcement.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="mt-3 text-sm font-bold text-slate-950 font-body">{announcement.deadline}</p>
      <div className="mt-3 flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-center sm:gap-3">
        {announcement.links.map(link => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            className={`inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              link.primary
                ? 'bg-primary text-white hover:bg-primary-hover'
                : 'border border-slate-300 bg-white text-primary hover:bg-slate-50'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}

export default function AnnouncementBanner() {
  // The page is prerendered at build time, so the expiry has to be checked in the browser.
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(isAnnouncementActive(ANNOUNCEMENT));
  }, []);

  useEffect(() => {
    if (isVisible) requestIframeResize();
  }, [isVisible]);

  if (!ANNOUNCEMENT || !isVisible) return null;
  return <AnnouncementContent announcement={ANNOUNCEMENT} />;
}
