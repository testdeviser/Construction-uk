/* =========================================================
   BLOG: blog page (/blog), homepage section (#blog) and article pages (/blog/<slug>).

   To add a post: add an entry to `posts` below, then add its page
   (path, title, description, `post` = the slug) in src/pages.js.
   `card`: photo card on the homepage and the blog page. `hero`: banner of the article page.
   `sections`: each has an id (for the "On this page" links), a title and `blocks`.
   A block is a paragraph, { list: [...] }, { tip: '…' }, { warning: '…' } or { image, alt }.
   `service`: the related service page, shown beside the article. Text with links is an array:
   ['Read about our ', { label: 'roofing services', href: '/services/roofing-loft' }, '.']
   ========================================================= */

const img = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const blogLink = { label: 'Blog', href: '/blog' };   // breadcrumb: Home / Blog / …

export const blog = {
  eyebrow: 'Our Blog',
  title: 'Tips and Ideas for Your', accent: 'Home',
  text: 'Simple, practical advice to help you plan your next renovation, repair or home improvement project.',
};

// Blog page (/blog)
export const blogPage = {
  hero: {
    eyebrow: 'Blog',
    title: ['Tips and Advice', 'for Your Home'],
    text: 'Practical guides to help you plan, improve and look after your home.',
    image: img('1583847268964-b28dc8f51f92', 2000), alt: 'Renovated living room with a large window',
  },
  list: {
    eyebrow: 'All Articles',
    title: 'Read Our Latest', accent: 'Guides',
    text: 'From planning a renovation to spotting roof problems early, find simple advice you can use.',
  },
};

// Heading of the other posts, shown under an article
export const morePosts = {
  eyebrow: 'Keep Reading',
  title: 'More From Our', accent: 'Blog',
  text: 'More simple, practical advice for looking after and improving your home.',
};

// Closing call to action on every article
export const blogCta = {
  eyebrow: "Let's Get Started",
  title: 'Ready to Plan Your', accent: 'Project?',
  text: 'Tell us about your home and what you would like to change, and request a free, no-obligation quote.',
  primary: 'Get a Free Quote',
  secondary: 'Contact Us',
};

export const posts = [
  {
    slug: 'prepare-for-home-renovation',
    category: 'Renovations', title: 'How to Prepare for a Home Renovation',
    card: {
      image: img('1768839725085-829e6ac7ac26', 1100), alt: 'Plasterer finishing an interior wall during a home renovation',
      text: "List your must-haves first, keep part of your budget aside for surprises, and decide early whether you'll stay at home during the work.",
    },
    hero: {
      parent: blogLink, eyebrow: 'Renovations',
      title: ['How to Prepare for', 'a Home Renovation'],
      text: 'A little planning before work starts can save you time, money and stress. Here is what to think about first.',
      image: img('1768839725085-829e6ac7ac26', 2000), alt: 'Plasterer finishing an interior wall during a home renovation',
    },
    intro: 'Most renovation problems start before the first tool comes out: an unclear plan, a tight budget or a permission nobody checked. Work through these steps early and the rest of the project will be much easier to manage.',
    service: '/services/building-renovations',
    keyPoints: [
      "Separate your must-haves from your nice-to-haves.",
      "Keep part of your budget aside for surprises.",
      "Check planning and Building Regulations rules before you set a date.",
    ],
    sections: [
      {
        id: 'priorities', title: 'Decide What Matters Most',
        blocks: [
          'Walk through your home and write down what does not work for you today. Is it a lack of storage, a cold room, or a layout that gets in the way? The problems you want to solve are a better starting point than colours and finishes.',
          'Then split your list into two groups:',
          { list: [
            'Must-haves: the changes the project would not be worth doing without.',
            'Nice-to-haves: the extras you would add if the budget allows.',
          ] },
          'If costs change later, you will already know what can wait.',
        ],
      },
      {
        id: 'budget', title: 'Set a Realistic Budget',
        blocks: [
          'Decide the most you are comfortable spending, then keep part of it aside. Older homes in particular can hide problems such as damp, worn wiring or uneven floors, and these often only appear once work begins.',
          { image: img('1674649207083-281c2517ab49', 1200), alt: 'Builders working on a house renovation' },
          'When you ask for quotes, give every company the same details so that you can compare them fairly. Check what is included, such as materials, waste removal and making good, and not only the final figure.',
        ],
      },
      {
        id: 'permissions', title: 'Check Permissions Early',
        blocks: [
          'Some projects need planning permission, Building Regulations approval, or both. They are separate things, and the rules depend on your property, where you live and the work you are planning. Your local council can tell you what applies.',
          'It is worth asking before you agree a start date if:',
          { list: [
            'you are extending, converting a loft or changing the outside of the house',
            'you plan to remove or alter a wall that may be supporting the structure',
            'your home is listed or in a conservation area',
            'the work affects a wall or boundary you share with a neighbour',
          ] },
          { warning: 'If your home was built before 2000, some materials may contain asbestos. Do not drill, sand or remove anything you are unsure about until it has been checked.' },
        ],
      },
      {
        id: 'living-arrangements', title: 'Plan Where You Will Live',
        blocks: [
          'For a single room, staying at home is usually manageable. For a full renovation you may be without a kitchen, bathroom, heating or water for some of the time, so staying elsewhere can be easier.',
          'If you stay, agree with your builder which rooms you will keep using, when water and power will be off, and where materials will be stored.',
          { tip: 'A kettle, microwave and small fridge in another room make a good temporary kitchen.' },
        ],
      },
      {
        id: 'before-day-one', title: 'Get Ready for Day One',
        blocks: [
          'In the week before work starts:',
          { list: [
            'Clear the rooms being worked on, including cupboards and wall hangings.',
            'Cover or move furniture nearby, as dust travels further than you expect.',
            'Tell your neighbours, especially if there will be noise, a skip or deliveries.',
            'Agree working hours, parking and access.',
            'Confirm who to speak to with questions, and how changes will be agreed and priced.',
          ] },
          ['If you are planning a larger project, take a look at our ', { label: 'building and renovation services', href: '/services/building-renovations' }, ' or ', { label: 'get in touch', href: '/contact' }, ' to talk it through.'],
        ],
      },
    ],
  },
  {
    slug: 'planning-a-kitchen',
    category: 'Kitchens', title: 'Planning a Kitchen That Works Every Day',
    card: {
      image: img('1617228069096-4638a7ffc906', 1100), alt: 'Modern kitchen with island and large window',
      text: 'Start with how you cook and move around the room. Then plan storage, sockets and lighting before you choose colours and finishes.',
    },
    hero: {
      parent: blogLink, eyebrow: 'Kitchens',
      title: ['Planning a Kitchen', 'That Works Every Day'],
      text: 'Good looks matter, but a kitchen has to work hard too. Get these decisions right before you choose the finishes.',
      image: img('1617228069096-4638a7ffc906', 2000), alt: 'Modern kitchen with island and large window',
    },
    intro: 'It is tempting to start with door colours and worktops. But the kitchens people enjoy for years are the ones planned around how they really use the room. Here is a sensible order to work in.',
    service: '/services/kitchen-bathroom',
    keyPoints: [
      "Plan around how you cook and move, not around colours.",
      "Decide on sockets, lighting and ventilation early.",
      "Choose worktops and finishes last.",
    ],
    sections: [
      {
        id: 'how-you-use-it', title: 'Start With How You Use It',
        blocks: [
          'Think about a normal day. Who cooks, and how often? Do children do homework at the table? Do you need space for a bin, a dog bed or a week of shopping bags?',
          'It also helps to note what annoys you about your current kitchen. If the dishwasher blocks a drawer or there is nowhere to put down a hot pan, that is something your new layout should fix.',
        ],
      },
      {
        id: 'layout', title: 'Get the Layout Right',
        blocks: [
          'Your sink, hob and fridge are the three places you use most. Keep them close enough to move between easily, without putting them all in one corner.',
          { list: [
            'Leave clear worktop next to the hob and the sink.',
            'Allow around a metre or more between facing units, so doors and drawers can open fully.',
            'Keep the main walkway through the room away from the hob.',
            'Check that an island leaves enough space on every side before you commit to one.',
          ] },
          { tip: 'Keeping the sink and appliances near their current positions can reduce the plumbing and electrical work needed.' },
        ],
      },
      {
        id: 'storage', title: 'Plan Storage Around Your Things',
        blocks: [
          'Make a quick list of what you own, including the awkward items such as baking trays, a mixer or tall bottles. Then give each group a home near where you use it: pans by the hob, and plates and glasses near the dishwasher.',
          { image: img('1600489000022-c2086d79f9d4', 1200), alt: 'Renovated kitchen with white and wood cabinets' },
          'Deep drawers are often easier to use than low cupboards, because you can see everything from above. Units that reach the ceiling are useful for things you only need now and then.',
        ],
      },
      {
        id: 'sockets-lighting', title: 'Think About Sockets, Lighting and Air',
        blocks: [
          'These are hard to change once the tiles are up, so decide on them early:',
          { list: [
            'Sockets: count the appliances that live on your worktop, then add a few spare.',
            'Lighting: combine general lighting with lights under the wall units, so you are not working in your own shadow.',
            'Ventilation: a good extractor helps to control steam, smells and condensation.',
          ] },
          { warning: 'Gas work must be done by a Gas Safe registered engineer, and electrical work should be done by a qualified electrician.' },
        ],
      },
      {
        id: 'finishes', title: 'Choose Finishes Last',
        blocks: [
          'Once the layout is settled, choose materials that suit your home life. Ask how each worktop copes with heat, stains and scratches, and how it should be cleaned. Matt and textured finishes can hide fingerprints better than high gloss.',
          'Look at samples in your own kitchen, in daylight and in the evening, before you decide.',
          ['When you are ready, see our ', { label: 'kitchen and bathroom services', href: '/services/kitchen-bathroom' }, ' or ', { label: 'request a quote', href: '/contact#quote' }, '.'],
        ],
      },
    ],
  },
  {
    slug: 'signs-your-roof-needs-attention',
    category: 'Roofing', title: 'Signs Your Roof May Need Attention',
    card: {
      image: img('1763665814965-b5c4b3547908', 1100), alt: 'New roof tiles being installed on a house',
      text: 'Look out for slipped or missing tiles, damp patches on upstairs ceilings and overflowing gutters. Small problems are easier to fix early.',
    },
    hero: {
      parent: blogLink, eyebrow: 'Roofing',
      title: ['Signs Your Roof', 'May Need Attention'],
      text: 'Small roof problems are easier to put right when you spot them early. Here is what to look for, inside and out.',
      image: img('1763665814965-b5c4b3547908', 2000), alt: 'New roof tiles being installed on a house',
    },
    intro: 'Your roof is easy to forget until water comes through the ceiling. A quick look a couple of times a year, and after stormy weather, can help you catch a problem while it is still small.',
    service: '/services/roofing-loft',
    keyPoints: [
      "Check your roof from the ground twice a year and after storms.",
      "Look inside too: damp patches and stains are early signs.",
      "Never climb onto the roof yourself.",
    ],
    sections: [
      {
        id: 'from-the-ground', title: 'What to Look for Outside',
        blocks: [
          'You do not need to climb up. Stand back from the house and use binoculars or the zoom on your phone. Look for:',
          { list: [
            'tiles or slates that are missing, cracked or out of line',
            'pieces of tile or mortar on the ground or in the gutters',
            'gaps or loose mortar along the ridge at the top of the roof',
            'lifted or damaged metal flashing around chimneys and where the roof meets a wall',
            'a roof line that dips or sags',
          ] },
          { warning: 'A sagging roof line can point to a problem with the structure, so have it checked promptly.' },
        ],
      },
      {
        id: 'inside', title: 'What to Look for Inside',
        blocks: [
          'Check upstairs ceilings and the tops of walls for brown stains, peeling paint or damp patches, especially after heavy rain. A stain is not always directly below the leak, as water can travel along timbers first.',
          'If you can get into your loft safely, look in daylight with the light off. Daylight in unexpected places, damp insulation, dark marks on timber or a musty smell are all worth following up.',
          { tip: 'Some small gaps in a loft are there on purpose for ventilation, so ask if you are unsure.' },
        ],
      },
      {
        id: 'gutters', title: 'Do Not Forget the Gutters',
        blocks: [
          'Blocked gutters can cause damp that looks like a roof leak. Leaves and moss stop water draining, so it spills over and runs down the wall.',
          'Watch your gutters during heavy rain. If water pours over the edge or drips from a joint, they need clearing or repair. A little moss on the roof is common and is not always a problem, but clumps falling into the gutters can block them.',
        ],
      },
      {
        id: 'what-to-do', title: 'What to Do if You Find a Problem',
        blocks: [
          { list: [
            'Stay off the roof. Falls from height are dangerous, and walking on tiles can break them.',
            'Take photos and note when you first noticed the problem.',
            'If water is coming in, move belongings, put a container underneath and keep away from any electrics that are getting wet.',
            'Check your home insurance if the damage followed a storm.',
            'Ask a roofer to inspect it and explain what is needed before you agree to any work.',
          ] },
        ],
      },
      {
        id: 'repair-or-replace', title: 'Repair or Replace?',
        blocks: [
          { image: img('1763665814538-8ba04597286c', 1200), alt: 'Roofers installing new roof tiles' },
          'A few damaged tiles or a section of flashing can often be repaired. If problems keep coming back in different places, or the materials are worn across the whole roof, replacing it may be better value over time.',
          'An inspection will tell you which makes sense for your home. Larger roofing work may also need Building Regulations approval, so ask about this before work starts.',
          ['Seen something that worries you? Read about our ', { label: 'roofing and loft services', href: '/services/roofing-loft' }, ' or ', { label: 'contact us', href: '/contact' }, '.'],
        ],
      },
    ],
  },
];
