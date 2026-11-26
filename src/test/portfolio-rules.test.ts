import { describe, expect, it } from 'vitest';
import { createContactMailto, portfolioConfig } from '@/lib/portfolio-config';

describe('Portfolio content rules', () => {
  it('features exactly the two approved deployed websites', () => {
    expect(portfolioConfig.projects.map(project => project.url)).toEqual([
      'https://www.blackdiamondmotors.ca/',
      'https://veridiandigitalca.github.io/Veridian-Digital/',
    ]);
  });
  it('keeps Carnatic percussion disabled by default', () => {
    expect(portfolioConfig.carnaticSectionEnabled).toBe(false);
  });
  it('keeps education in progress through June 2027', () => {
    expect(portfolioConfig.education).toEqual({ school: 'Glenforest Secondary School', start: 'September 2023', end: 'June 2027', status: 'in progress' });
  });
  it('does not invent a canonical portfolio domain', () => {
    expect(portfolioConfig.canonicalUrl).toBe('');
  });
  it('keeps both exact GitHub accounts', () => {
    expect(portfolioConfig.links.github).toBe('https://github.com/23Ranish');
    expect(portfolioConfig.links.businessGithub).toBe('https://github.com/veridiandigitalca');
  });
  it('composes a draft addressed to Ranish with properly encoded form data', () => {
    const draft = createContactMailto({ name: 'Alex & Co', email: 'alex@example.com', subject: 'Engineering & design', message: 'Let’s talk\nabout a project.' });
    expect(draft.startsWith('mailto:ranishumasuthan@gmail.com?')).toBe(true);
    const query = new URLSearchParams(draft.split('?')[1]);
    expect(query.get('subject')).toBe('Engineering & design');
    expect(query.get('body')).toBe('Let’s talk\nabout a project.\n\nFrom: Alex & Co\nEmail: alex@example.com');
  });
});