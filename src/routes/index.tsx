import { createFileRoute } from "@tanstack/react-router";
import Portfolio from '@/components/portfolio/portfolio';
import { portfolioConfig } from '@/lib/portfolio-config';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: 'Ranish Umasuthan — Designer, Developer & Aspiring Engineer' },
      { name: 'description', content: 'The personal portfolio of Ranish Umasuthan: self-taught developer, entrepreneur, and aspiring mechanical/mechatronics engineer in Mississauga, Ontario.' },
      { property: 'og:title', content: 'Ranish Umasuthan — Independent Mind. Multidisciplinary Approach.' },
      { property: 'og:description', content: 'Explore real projects, robotics experience, digital design, and the entrepreneurial journey behind Veridian Digital.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: portfolioConfig.canonicalUrl ? [{ rel: 'canonical', href: portfolioConfig.canonicalUrl }] : [],
  }),
  component: Index,
});

function Index() {
  return <><Portfolio /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: portfolioConfig.name, description: 'Student, self-taught developer, entrepreneur, and aspiring mechanical/mechatronics engineer.', sameAs: [portfolioConfig.links.linkedin, portfolioConfig.links.github, portfolioConfig.links.businessGithub], homeLocation: { '@type': 'Place', name: 'Mississauga, Ontario, Canada' } }) }} /></>;
}
