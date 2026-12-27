import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AnnouncementContent } from '../components/AnnouncementBanner';
import { isAnnouncementActive, type Announcement } from '../lib/announcement';

const announcement: Announcement = {
  title: 'Test title',
  paragraphs: ['First paragraph', 'Second paragraph'],
  deadline: 'Test deadline',
  links: [
    { label: 'Form', href: 'https://example.com/form' },
    { label: 'TOR', href: 'https://example.com/tor' },
  ],
  expiresAt: '2027-01-23T12:00:00Z',
};

describe('announcement banner', () => {
  it('is active until it expires', () => {
    expect(isAnnouncementActive(announcement, Date.parse('2027-01-23T11:59:59Z'))).toBe(true);
    expect(isAnnouncementActive(announcement, Date.parse('2027-01-23T12:00:00Z'))).toBe(false);
    expect(isAnnouncementActive(null)).toBe(false);
  });

  it('stays hidden when the expiry date is invalid', () => {
    expect(isAnnouncementActive({ ...announcement, expiresAt: 'not a date' })).toBe(false);
  });

  it('shows all the wording and opens every link safely in a new tab', () => {
    const html = renderToStaticMarkup(<AnnouncementContent announcement={announcement} />);
    for (const text of [...announcement.paragraphs, announcement.deadline]) expect(html).toContain(text);
    const links = [...html.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
    expect(links).toHaveLength(2);
    links.forEach((link, index) => {
      expect(link).toContain(`href="${announcement.links[index].href}"`);
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener noreferrer"');
    });
  });
});
