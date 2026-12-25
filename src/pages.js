/* =========================================================
   Site pages: URL, menu key, browser-tab title and search description.
   Used by the app (React Router) AND by vite.config.js, which writes a
   real folder per page at build time (about/index.html …) so that
   opening or refreshing /about works on the server without rewrite rules.
   Plain JS (no JSX) so vite.config.js can import it.
   ========================================================= */
export const pages = [
  {
    path: '/', page: 'home',
    title: 'Base Root Construction | Building & Home Renovations UK',
    description: 'Base Root Construction transforms UK homes with house rebuilds, renovations, kitchens, bathrooms, roofing, gardens and repairs. Request a free quote today.',
  },
  {
    path: '/about', page: 'about',
    title: 'About Us | Base Root Construction',
    description: 'Meet Base Root Construction. We provide building, renovation and property improvement services that turn your house into a home that works for you.',
  },
  {
    path: '/projects', page: 'projects',
    title: 'Our Projects | Base Root Construction',
    description: 'Explore building, renovation, kitchen, bathroom, roofing, loft and garden ideas, and see how Base Root Construction can help transform your home.',
  },
  /* Service pages: page 'services' highlights "Services" in the menu; `slug` picks the content in servicePages (data/site.jsx) */
  {
    path: '/services/building-renovations', page: 'services', slug: 'building-renovations',
    title: 'House Rebuilds & Renovations | Base Root Construction',
    description: 'Complete house rebuilds and home renovations designed around your needs and lifestyle. Talk to Base Root Construction and request a free quote.',
  },
  {
    path: '/services/kitchen-bathroom', page: 'services', slug: 'kitchen-bathroom',
    title: 'Kitchen & Bathroom Renovations | Base Root Construction',
    description: 'Practical, stylish kitchen and bathroom renovations designed around the way you live. Request a free quote from Base Root Construction.',
  },
  {
    path: '/services/roofing-loft', page: 'services', slug: 'roofing-loft',
    title: 'Roofing & Loft Solutions | Base Root Construction',
    description: 'Protect your home and make the most of unused space with roofing services and loft storage installations. Request a free quote today.',
  },
  {
    path: '/services/gardens-driveways', page: 'services', slug: 'gardens-driveways',
    title: 'Gardens & Driveways | Base Root Construction',
    description: 'Improve your outdoor space and kerb appeal with garden improvements and driveway installations from Base Root Construction. Request a free quote.',
  },
  {
    path: '/services/windows-installation', page: 'services', slug: 'windows-installation',
    title: 'Window Installation | Base Root Construction',
    description: 'Refresh the look, comfort and practicality of your home with window installation and replacement from Base Root Construction. Request a free quote.',
  },
  {
    path: '/services/repairs-maintenance', page: 'services', slug: 'repairs-maintenance',
    title: 'Property Repairs & Maintenance | Base Root Construction',
    description: 'Keep your home in good condition with general property repairs and ongoing maintenance from Base Root Construction. Request a free quote today.',
  },
  {
    path: '/blog', page: 'blog',
    title: 'Blog: Home Improvement Tips | Base Root Construction',
    description: 'Read practical home improvement guides from Base Root Construction, with simple advice on planning renovations, kitchens, roofing and home care.',
  },
  /* Blog articles: `post` picks the content in data/blog.jsx */
  {
    path: '/blog/prepare-for-home-renovation', page: 'blog', post: 'prepare-for-home-renovation',
    title: 'How to Prepare for a Home Renovation | Base Root Construction',
    description: 'Planning a home renovation? Set your priorities and budget, check permissions early and get your home ready before work starts with this simple guide.',
  },
  {
    path: '/blog/planning-a-kitchen', page: 'blog', post: 'planning-a-kitchen',
    title: 'Planning a Kitchen That Works | Base Root Construction',
    description: 'Plan a kitchen that works every day. Simple advice on layout, storage, sockets, lighting and finishes, and the right order to decide on them.',
  },
  {
    path: '/blog/signs-your-roof-needs-attention', page: 'blog', post: 'signs-your-roof-needs-attention',
    title: 'Signs Your Roof Needs Attention | Base Root Construction',
    description: 'Learn how to spot roof problems early, from slipped tiles and damp ceilings to blocked gutters, and what to do safely if you find one at home.',
  },
  {
    path: '/privacy-policy', page: 'privacy',
    title: 'Privacy Policy | Base Root Construction',
    description: 'How Base Root Construction collects, uses and protects your personal information when you use our website or contact us about your project.',
  },
  {
    path: '/terms-conditions', page: 'terms',
    title: 'Terms & Conditions | Base Root Construction',
    description: 'The terms that apply when you use the Base Root Construction website or request a quote for building, renovation or improvement work.',
  },
  {
    path: '/contact', page: 'contact',
    title: 'Contact Us & Free Quotes | Base Root Construction',
    description: 'Contact Base Root Construction to discuss your building, renovation or repair project. Call +44 7395 671627 or request a free, no-obligation quote.',
  },
];

/* Shown for any address not listed above. Kept out of `pages` so it gets no folder or sitemap entry. */
export const notFoundPage = {
  page: '404',
  title: 'Page Not Found | Base Root Construction',
  description: 'Sorry, we could not find that page. Return to the Base Root Construction homepage or contact us for help with your project.',
};

export const pageByPath = (pathname) => {
  const p = pathname.replace(/\/+$/, '') || '/';
  return pages.find((x) => x.path === p) || (p === '/index.html' ? pages[0] : notFoundPage);
};
