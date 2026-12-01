// All portfolio content lives here. Edit this file to change text, projects or links.

export const profile = {
  name: 'Kasmithan',
  fullName: 'Kasmithan.S',
  roles: ['Full Stack Developer', 'UI/UX Designer', 'IT Undergraduate'],
  intro:
    'I turn bold ideas into seamless digital experiences — where clean frontends meet solid backends, and motion makes technology feel human.',
  quote: ['Code is my craft.', 'Impact is my goal.'],
  location: 'Sri Lanka',
  email: 'kasmithan15@gmail.com',
  github: 'https://github.com/Kasmithan15',
  linkedin: '', // paste your LinkedIn profile URL here to show the link
  resume: '', // put your CV in /public (e.g. /resume.pdf) and set '/resume.pdf'
}

export const about = {
  paragraphs: [
    "I'm <b>Kasmithan</b>, an Information Technology undergraduate at <b>SLIIT</b> in Sri Lanka. I build full-stack web products — from animated, 3D-driven interfaces to the APIs and databases behind them.",
    "I care about how thoughtful design makes technology easier to use. Every project is a chance to learn something new, ship something real, and make the next one better.",
  ],
}

export const projects = [
  {
    title: 'Invitely',
    category: 'Full Stack · Event Platform',
    description:
      'E-Invitation Management System. Admins create animated invitations from five reusable designs — wedding, birthday, engagement, anniversary and corporate — each with a unique link where guests RSVP, while customers track replies and statistics.',
    tags: ['React', 'Framer Motion', 'Three.js', 'Express', 'PostgreSQL'],
    metrics: [
      ['Platform', 'Web · Admin + Customer portals'],
      ['Frontend', 'React · Vite · three.js'],
      ['Backend', 'Node + Express API'],
      ['Data', 'PostgreSQL · Supabase Storage'],
    ],
    repo: 'https://github.com/Kasmithan15/invitely',
    live: 'https://kasmithan15.github.io/invitely/',
    liveLabel: 'Live demo',
  },
  {
    title: 'Sip & Soul Café',
    category: 'Full Stack · Ordering Platform',
    description:
      'A premium café website with a 3D coffee-bean intro and a cappuccino pour, online ordering for pickup or delivery, live order tracking, and an admin panel to manage orders, menu and site content.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'React Three Fiber', 'NestJS', 'Prisma'],
    metrics: [
      ['Frontend', 'React 19 · TypeScript · R3F'],
      ['Backend', 'NestJS REST API'],
      ['Data', 'Prisma · PostgreSQL'],
      ['Auth', 'Accounts · password reset'],
    ],
    repo: 'https://github.com/Kasmithan15/sip-and-soul',
    live: 'https://kasmithan15.github.io/sip-and-soul/',
  },
  {
    title: 'Zinorah',
    category: 'Business Website · Jewelry & Clothing',
    description:
      'Official website for ZINORAH, Trincomalee — one fast site for both the jewelry and clothing departments, with product filters, WhatsApp enquiries, wishlists, customer accounts and an admin dashboard.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    metrics: [
      ['Hosting', 'GitHub Pages · zero cost'],
      ['Backend', 'Firebase Auth + Firestore'],
      ['Features', 'Filters · Wishlist · WhatsApp'],
      ['Status', 'Live'],
    ],
    repo: 'https://github.com/Kasmithan15/zinorah-jewelry',
    live: 'https://kasmithan15.github.io/zinorah-jewelry/',
  },
  {
    title: 'Scoop & Swirl',
    category: 'Interactive Website · Ice Cream Shop',
    description:
      'An interactive oceanfront ice cream shop — a shipping-container shop on a beach at sunset. Tap the serving window for the menu, the sign for the story, and repaint the container in any colour.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    metrics: [
      ['Concept', 'Explorable illustrated scene'],
      ['Build', 'Vanilla JS · no build step'],
      ['Backend', 'Firebase Auth + Firestore'],
      ['Roles', 'Customer + Admin login'],
      ['Status', 'Live'],
    ],
    repo: 'https://github.com/Kasmithan15/scoop-and-swirl',
    live: 'https://kasmithan15.github.io/scoop-and-swirl/',
  },
  {
    title: 'Smart Service Finder',
    category: 'Frontend · Recommendation Engine',
    description:
      "A responsive website that recommends suitable business software based on an industry's needs, problems and selected features, through a guided discovery flow.",
    tags: ['React', 'Vite', 'JavaScript', 'CSS'],
    metrics: [
      ['Frontend', 'React · Vite'],
      ['Flow', 'Guided problem discovery'],
      ['Hosting', 'Vercel'],
      ['Status', 'Live'],
    ],
    repo: 'https://github.com/Kasmithan15/smart-service-finder-',
    live: 'https://smart-service-finder-nine.vercel.app',
  },
  {
    title: 'Hostel Management System',
    category: 'Full Stack · Academic Project',
    description:
      'Manages student accommodation end to end — room allocation, bookings, payments, complaints and notices — with a backend API and separate interfaces for administrators and students.',
    tags: ['REST API', 'Web App', 'Admin Dashboard'],
    metrics: [
      ['Modules', 'Rooms · Bookings · Payments'],
      ['Support', 'Complaints · Notices'],
      ['Architecture', 'Backend API + Frontend'],
      ['Users', 'Admins + Students'],
    ],
    repo: 'https://github.com/Kasmithan15/hostel_managment_system-main',
  },
  {
    title: 'Driving School',
    category: 'Java Web App · Academic Project',
    description:
      'A Java web application for a driving school with login and registration, lesson booking, inquiries, course listings, password recovery, and admin and user pages.',
    tags: ['Java', 'JSP', 'Servlets', 'Tomcat'],
    metrics: [
      ['Stack', 'JSP · Servlets · Jakarta'],
      ['Server', 'Apache Tomcat'],
      ['Flows', 'Booking · Inquiry · Services'],
      ['Users', 'Admin + Learner'],
    ],
    repo: 'https://github.com/Kasmithan15/Driving-School',
  },
  {
    title: 'Crust & Ember',
    category: 'Website · Pizza Restaurant',
    description:
      'A website for a wood-fired pizza shop — a warm, appetite-first design built to showcase the menu and bring customers through the door.',
    tags: ['HTML', 'CSS', 'Responsive'],
    metrics: [
      ['Build', 'Static HTML + CSS'],
      ['Focus', 'Brand & menu showcase'],
      ['Layout', 'Fully responsive'],
      ['Status', 'Live'],
    ],
    repo: 'https://github.com/Kasmithan15/crust-and-ember',
    live: 'https://kasmithan15.github.io/crust-and-ember/',
  },
  {
    title: 'Smart Tourist Guide',
    category: 'Web Application · Academic Project',
    description:
      'A concept for helping travellers explore Sri Lankan destinations, compare tour packages, and discover local guides.',
    tags: ['Java', 'React', 'Web Development'],
    metrics: [
      ['Domain', 'Tourism · Sri Lanka'],
      ['Features', 'Destinations · Packages · Guides'],
      ['Stack', 'Java + React'],
    ],
    repo: 'https://github.com/Kasmithan15',
  },
]

export const skills = [
  {
    kicker: 'Core pillar',
    title: 'Frontend Architecture',
    text: 'Responsive, component-driven interfaces that feel fast and look sharp on every screen.',
    tags: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
    wide: true,
  },
  {
    kicker: 'Server side',
    title: 'Backend & APIs',
    text: 'REST APIs, authentication and role-based access.',
    tags: ['Node.js', 'Express', 'NestJS', 'Java', 'JSP / Servlets'],
  },
  {
    kicker: 'Persistence',
    title: 'Data Platforms',
    text: 'Relational and realtime data, modelled cleanly.',
    tags: ['PostgreSQL', 'Prisma', 'Firebase', 'Supabase'],
  },
  {
    kicker: 'Experience',
    title: 'Motion & 3D',
    text: 'Animation and 3D scenes that tell a story as you scroll — from invitation reveals to coffee pours.',
    tags: ['Framer Motion', 'Three.js', 'React Three Fiber', 'CSS Animation'],
    wide: true,
  },
  {
    kicker: 'Design',
    title: 'UI / UX',
    text: 'Clear, useful experiences with a strong visual identity.',
    tags: ['Brand systems', 'Responsive design', 'Prototyping'],
  },
  {
    kicker: 'Delivery',
    title: 'Tools & Deploy',
    text: 'From commit to live URL.',
    tags: ['Git', 'GitHub', 'Vercel', 'GitHub Pages', 'Tomcat'],
  },
]

export const journey = [
  {
    date: 'Nov 2026',
    title: 'Invitely — E-Invitation System',
    org: 'Full-stack project',
    text: 'Admin and customer portals, five animated 3D invitation designs and guest RSVP on React, Express and PostgreSQL.',
  },
  {
    date: 'Nov 2026',
    title: 'Business websites',
    org: 'Zinorah · Sip & Soul · Scoop & Swirl · Crust & Ember',
    text: 'Designed and built websites for jewelry, café, ice cream and pizza brands — including ordering, logins and admin panels.',
  },
  {
    date: 'Oct 2026',
    title: 'Smart Service Finder & portfolio',
    org: 'React · Vercel',
    text: 'Shipped a recommendation web app and my first portfolio, both deployed live on Vercel.',
  },
  {
    date: 'Aug 2026',
    title: 'Java & full-stack systems',
    org: 'Academic projects',
    text: 'Built a Driving School web app with JSP and Servlets, and a Hostel Management System with a backend API.',
  },
  {
    date: 'Present',
    title: 'BSc in Information Technology',
    org: 'SLIIT · Sri Lanka',
    text: 'Studying software engineering, web development and design while building real projects alongside coursework.',
  },
]

// Stats are counted from the lists above, so they stay correct as you add projects.
export const stats = [
  { value: projects.length, suffix: '', label: 'Projects built' },
  { value: 20, suffix: '+', label: 'Technologies used' },
  { value: projects.filter((p) => p.live).length, suffix: '', label: 'Live deployments' },
  { text: 'BSc IT', label: 'SLIIT · In progress' },
]
