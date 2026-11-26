
import resume from '@/assets/Ranish_Umasuthan_Resume (1).pdf';
import blackDesktop from '@/assets/black-diamond-desktop.webp';
import blackMobile from '@/assets/black-diamond-mobile.webp';
import veridianDesktop from '@/assets/veridian-desktop.webp';
import veridianMobile from '@/assets/veridian-mobile.webp';

export const portfolioConfig = {
  name: 'Ranish Umasuthan',
  email: 'ranishumasuthan@gmail.com',
  location: 'Mississauga, Ontario',
  introEnabled: true,
  motionEnabled: true,
  carnaticSectionEnabled: false,
  canonicalUrl: '',
  contactEndpoint: '',
  resumeUrl: resume,

  links: {
    linkedin: 'https://ca.linkedin.com/in/ranish-umasuthan',
    github: 'https://github.com/23Ranish',
    businessGithub: 'https://github.com/veridiandigitalca',
    businessLinkedin: 'https://ca.linkedin.com/company/veridiandigital',
    business: 'https://veridiandigitalca.github.io/Veridian-Digital/',
  },

  education: {
    school: 'Glenforest Secondary School',
    start: 'September 2023',
    end: 'June 2027',
    status: 'in progress',
  },

  projects: [
    {
      id: '01',
      title: 'Black Diamond Motors',
      category: 'WEB DEVELOPMENT / AUTOMOTIVE',
      year: '2026',
      url: 'https://www.blackdiamondmotors.ca/',
      desktop: blackDesktop,
      mobile: blackMobile,
      description: 'A custom digital experience for a luxury automotive rental business. Premium visual presentation, responsive functionality, and a refined user experience — from concept to deployment.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive design', 'SEO'],
      contributions: [
        'Custom website design & front-end development',
        'Automotive-focused visual identity',
        'Performance optimization & SEO considerations',
        'Deployment & ongoing improvements',
      ],
    },
    {
      id: '02',
      title: 'Veridian Digital',
      category: 'ENTREPRENEURSHIP / DIGITAL CONSULTING',
      year: '2026',
      url: 'https://veridiandigitalca.github.io/Veridian-Digital/',
      desktop: veridianDesktop,
      mobile: veridianMobile,
      description: 'The digital home of my independent consulting business. A project that brings together custom development, digital identity, and the experience of building a business from the ground up.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Digital strategy', 'Brand identity'],
      contributions: [
        'Business development & digital identity',
        'Custom responsive website development',
        'Website strategy & SEO',
        'Client-focused solutions',
      ],
    },
  ],
};

export function createContactMailto(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return `mailto:${portfolioConfig.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`)}`;
}
