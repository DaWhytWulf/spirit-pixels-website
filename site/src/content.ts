/**
 * Every word on the page. Copy is condensed from the live Spirit Pixels site;
 * nothing here is invented. Image paths are relative to public/.
 */

export const brand = {
  name: 'Spirit Pixels',
  wordmark: 'SPIRIT PIXELS',
  email: 'himanshu@spiritpixels.in',
  formKey: '3f22e2cc-3cb9-4f2d-a7ae-b97fb0cab488', // Web3Forms public key, same one the live site uses.
};

// Section ids match the live site's, so links from the inner pages keep working.
export const nav = [
  {label: 'Process', href: '#our-process'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'Clients', href: '#clients'},
  {label: 'Contact', href: '#contact'},
];

export const hero = {
  eyebrow: 'Creative & Performance Studio',
  lineA: 'Stories that cut',
  lineB: 'through the',
  word: 'noise.',
  sub: 'Connecting with your audience with clutter-breaking stories.',
  tags: ['Shareable, relatable, platform-first', 'Storytelling-fuel', 'Performance-ready'],
  cta: 'See our work',
  video: 'Images/Homepage-HeroSection.mp4',
};

export const work = {
  eyebrow: 'Our work',
  heading: 'Work that gets results.',
  body: 'Human-led creativity, AI-powered strategy. From emerging startups to global icons, here are some of our proudest moments.',
  all: {label: 'Explore all projects', href: 'Project-All.html'},
  items: [
    {tag: 'Social Media', title: 'The Great Indian Gin', body: 'Full social media management for a premium craft gin, with a sophisticated and witty narrative.', image: 'Projects_Images/Project-GIG1.jpg', href: 'Project-GIG.html'},
    {tag: 'Brand Identity', title: 'Disco Panda', body: 'A vibrant, energetic social media identity for a unique alcobev brand.', image: 'Projects_Images/Project-DiscoPanda1.jpg', href: 'Project-Disco Panda.html'},
    {tag: 'Brand Launch', title: 'Hyfit Gyms', body: 'The entire digital and content launch, building their online presence from scratch.', image: 'Projects_Images/Project-Hyfit1.jpg', href: 'Project-Hyfit Gyms.html'},
    {tag: 'YouTube', title: 'Kingfisher Ultra "Cheers"', body: 'Grew the "Cheers" YouTube channel to over 1 million subscribers.', image: 'Projects_Images/Project-Kingfisher 1.jpg', href: 'Project-KF Cheers.html'},
    {tag: 'Video Production', title: 'Cult "Unbound Championship"', body: 'YouTube strategy, production and a highly engaged fan community.', image: 'Projects_Images/Project-cult1.jpg', href: 'Project-CultFit.html'},
    {tag: 'Campaign', title: 'Kingfisher "Apna City Rap"', body: 'A high-impact IPL 2019 campaign: five city-specific raps.', image: 'Images/OurProject-ApnaRap.jpg', href: 'Project-Kingfisher.html'},
  ],
};

/** The five working principles, drawn one after another. */
export const process = {
  eyebrow: 'Our process',
  heading: 'How we build memorable work.',
  more: {label: 'See the full process', href: 'Our Process.html'},
  steps: [
    {title: 'Story-first', body: 'Nobody remembers a banner ad. They remember a feeling, a plot twist. We start with a narrative that has a real emotional core, so the format becomes its stage.'},
    {title: 'Speed with craft', body: 'Reusable systems and clear sprints cut the grunt work, so our time goes to creative breakthroughs and polish.'},
    {title: 'Outcomes over outputs', body: 'A beautiful design that does not perform is a pretty wallflower. We chase lower CAC, longer watch-time and better LTV.'},
    {title: 'Collaborative partnership', body: 'No client-vendor wall. Radical transparency and shared ownership make us an extension of your team.'},
    {title: 'Data-informed creativity', body: 'Intuition starts the idea; data guides it. Analytics refine the path based on real behaviour.'},
  ],
};

export const skills = {
  eyebrow: 'Skills',
  heading: 'What we do.',
  all: {label: 'View all skills', href: 'Skill-View All Skills.html'},
  items: [
    {title: 'Creative Strategy', body: 'Big ideas turned into data-backed plans that deliver on your business goals.', href: 'Skill-Creative Strategy.html'},
    {title: 'Social Media', body: 'Vibrant, loyal communities, one engaging post at a time.', href: 'Skill-Social Media.html'},
    {title: 'Performance Marketing', body: 'Your ad spend, supercharged. Every click optimised for return.', href: 'Skill-Performance Marketing.html'},
    {title: 'Product Photography', body: 'Scroll-stopping visuals that make products irresistible.', href: 'Skill-Product Photography.html'},
    {title: 'Video Shoots', body: 'Cinematic brand stories, from the first shot to the final cut.', href: 'Skill-Video Shoots.html'},
    {title: 'Influencer Marketing', body: 'Authentic voices that build trust and captivate new audiences.', href: 'Skill-Influencer Marketing.html'},
    {title: 'Graphic Designing', body: 'Standout visuals, from iconic logos to unforgettable identities.', href: 'Skill-Graphic Designing.html'},
    {title: 'Website Development', body: 'Laser-focused landing pages and microsites built to convert.', href: 'Skill-Website Development.html'},
  ],
};

export const clients = {
  eyebrow: 'Our clients',
  heading: 'Brands that trust us.',
  logos: [
    ['4Play', '4Play.jpg'], ['Adidas', 'Adidas.jpg'], ['Amstel', 'Amstel.jpg'], ['Apollo 24|7', 'Apollo 24-7.jpg'],
    ['Bain & Company', 'bain & company.jpg'], ['Cheers', 'Cheers.jpg'], ['Colgate Nigeria', 'Colgate Nigeria.jpg'],
    ['Cult.fit', 'Cultfit.jpg'], ['Disco Panda', 'DP.jpg'], ['Epigamia', 'Epigamia.jpg'], ['Firefox', 'Firefox.jpg'],
    ['The Great Indian Gin', 'GIG.jpg'], ['HCL', 'HCL2.jpg'], ['Heineken', 'Heineken.jpg'], ['Hyfit', 'HYFIT.jpg'],
    ['Indobevs', 'Indobevs.jpg'], ["Kellogg's Nigeria", 'Kelloggs Nigeria.jpg'], ['Kingfisher Storm', 'KF-Storm.jpg'],
    ['Kingfisher Ultra', 'KF-Ultra.jpg'], ['Kingfisher', 'Kingfisher.jpg'], ['Medusa', 'Medusa.jpg'],
    ['Motilal Oswal', 'Motilal Oswal.jpg'], ['Munchit', 'Munchit.jpg'], ['Nivea', 'Nivea.jpg'],
    ['Ola Electric', 'Ola Electric.jpg'], ['Rotary', 'Rotary.jpg'], ['Royal Enfield', 'Royal Enfield.jpg'],
    ['ShareChat', 'Sharechat.jpg'], ['Woodland', 'Woodland.jpg'],
  ].map(([name, file]) => ({name, src: `Client Logo/${file}`})),
};

export const about = {
  eyebrow: 'About us',
  heading: 'A decade of mastery in every pixel.',
  blocks: [
    {title: 'Who we are', body: 'Spirit Pixels is a new force in digital marketing, built on over a decade of in-the-trenches experience. Our strategists and creatives have spent years building household-name brands and scaling global giants.'},
    {title: 'Part human. Part algorithm. All in.', body: 'We do not just use AI tools, we make them your unfair advantage: content and strategy supercharged to amplify your reach and deliver measurable results.'},
    {title: 'Why choose us', body: 'The firepower and seasoned talent of a big agency, without the bureaucratic drag and bloated costs. Radical transparency, a hands-on approach, and brilliant results faster than you thought possible.'},
  ],
};

export const contact = {
  eyebrow: 'Contact',
  heading: 'Say hi.',
  body: 'Tell us about your brand and what you need. We will take it from there.',
};
