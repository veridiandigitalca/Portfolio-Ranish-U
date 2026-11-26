import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './components/portfolio/portfolio';
import { portfolioConfig } from './lib/portfolio-config';
import './styles.css';
const host = document.getElementById('root');
if (host) createRoot(host).render(<React.StrictMode><Portfolio /></React.StrictMode>);
if (portfolioConfig.canonicalUrl) {
 const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = portfolioConfig.canonicalUrl; document.head.appendChild(canonical);
}
const person = document.createElement('script'); person.type = 'application/ld+json';
person.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: portfolioConfig.name, description: 'Student, developer, entrepreneur, and aspiring mechanical/mechatronics engineer.', sameAs: [portfolioConfig.links.linkedin, portfolioConfig.links.github] }); document.head.appendChild(person);
