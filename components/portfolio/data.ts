export const PORTFOLIO_DATA = {
  personalInfo: {
    name: 'Atiq Rehman',
    intro: "Hello, I'm Atiq Rehman, a",
    resumeUrl: '/atiqCv.pdf',
    title: 'MERN Stack & React Native Developer',
    tagline: 'Building Web & Mobile Apps.',
    email: 'atiqu555@gmail.com',
    linkedin: 'https://www.linkedin.com/in/atiq-ur-rehman-692559176/',
    github: 'https://github.com/atiqurrehman123',
    upwork: 'https://www.upwork.com/freelancers/atiqu3',
    fiverr: 'https://www.fiverr.com/atiq_ur_rehman6',
    // International format, digits only (no +, spaces or dashes) for wa.me links.
    whatsapp: '923165244023',
    whatsappMessage:
      "Hi Atiq, I saw your portfolio and I'd like to discuss a project.",
    summary:
      'I have 6+ years of experience building full-stack applications with the MERN stack (MongoDB, Express, React, Node.js) and Next.js, plus cross-platform mobile apps with React Native. From RESTful APIs and scalable backends to pixel-perfect, performant UIs on web and mobile, I deliver end-to-end products that work flawlessly across every device.',
    avatarUrl: '/profile-photo.png',
    stats: [
      { value: '5+', label: 'Years Experience' },
      { value: '30+', label: 'Projects Delivered' },
      { value: '15+', label: 'Happy Clients' },
      { value: '100%', label: 'Job Success' },
    ],
  },
  navigation: {
    logo: '<AR />',
    links: [
      { name: 'About', href: '#about' },
      { name: 'Experience', href: '#experience' },
      { name: 'Projects', href: '#projects' },
      { name: 'Skills', href: '#skills' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Contact', href: '#contact-form' },
    ],
  },
  hero: {
    visible: true,
    // Outcome-led headline. Clients buy results, not job titles.
    headline: 'I build web & mobile apps that',
    rotatingWords: [
      'ship on time.',
      'scale to thousands.',
      'convert visitors.',
      'just work.',
    ],
    subheadline:
      'Full-stack MERN & React Native developer with 6+ years shipping production apps   from REST APIs and scalable backends to polished UIs on web and mobile.',
    trustBadges: [
      '100% Job Success on Upwork',
      '5.0 average rating',
      'Trusted by 15+ clients worldwide',
    ],
    exploreProjectsButton: {
      text: 'Explore Projects',
      href: '#projects',
    },
    contactButton: {
      text: 'Contact Me',
      href: 'https://calendly.com/atiqu555/30min',
    },
  },
  sections: {
    projects: {
      visible: true,
      id: 'projects',
      number: '02',
      title: 'Key Projects Showcase',
    },
    experience: {
      visible: true,
      id: 'experience',
      number: '03',
      title: 'Professional Experience',
    },
    skills: {
      visible: true,
      id: 'skills',
      number: '04',
      title: 'Core Technical Expertise',
    },
    testimonials: {
      visible: true,
      id: 'testimonials',
      number: '05',
      title: 'What Clients Say',
    },
    contact: {
      visible: true,
      id: 'contact-form',
      number: '06',
      title: "Let's Talk About Your Project",
    },
  },
  footer: {
    visible: true,
    id: 'contact',
    label: '05. Ready to Connect?',
    title: "Let's Build Something Great.",
    description:
      "I'm available for full-stack MERN and React Native projects   from building scalable APIs and backends to shipping cross-platform web and mobile apps. Whether you have a specific opportunity or a complex technical problem to solve, I'm available for a discussion.",
    ctaLabel: 'Schedule a Call',
    ctaHref: 'https://calendly.com/atiqu555/30min',
  },
  skills: [
    { name: 'React Native', icon: 'Smartphone', color: 'text-cyan-500' },
    { name: 'Expo', icon: 'Smartphone', color: 'text-violet-500' },
    { name: 'ReactJS', icon: 'Code', color: 'text-blue-400' },
    { name: 'Next.js', icon: 'Zap', color: 'text-pink-500' },
    { name: 'Node.js', icon: 'Server', color: 'text-green-500' },
    { name: 'Express.js', icon: 'Server', color: 'text-gray-500' },
    { name: 'MongoDB', icon: 'Database', color: 'text-green-400' },
    { name: 'Mongoose', icon: 'Database', color: 'text-red-400' },
    { name: 'TypeScript', icon: 'Type', color: 'text-blue-500' },
    { name: 'JavaScript (ES6+)', icon: 'ScrollText', color: 'text-yellow-500' },
    { name: 'Redux Toolkit', icon: 'Box', color: 'text-purple-400' },
    { name: 'Tailwind CSS', icon: 'LayoutGrid', color: 'text-cyan-500' },
    { name: 'REST & GraphQL APIs', icon: 'Link', color: 'text-pink-400' },
    { name: 'JWT Auth', icon: 'Key', color: 'text-amber-500' },
    { name: 'PostgreSQL', icon: 'Database', color: 'text-sky-400' },
    { name: 'Prisma', icon: 'Database', color: 'text-gray-500' },
    { name: 'Docker', icon: 'Box', color: 'text-blue-500' },
    { name: 'Git', icon: 'GitBranch', color: 'text-orange-600' },
  ],
  experience: [
    {
      company: 'Simplicity Technologies',
      role: 'Senior MERN & React Native Developer',
      period: '06/2024 - Present',
      location: 'Islamabad, PAK',
      achievements: [
        'Led the launch of Dubbing Video Editor, improving user experience and project visibility.',
        'Enhanced user engagement via PTCL Audio Portal by ensuring seamless feature integration.',
        'Developed reusable React components for the Lab Patient Management System, reducing load times.',
      ],
    },
    {
      company: 'Code Hub System (UK Based)',
      role: 'Senior Full-Stack Developer (MERN)',
      period: '08/2023 - 07/2024',
      location: 'Islamabad, PAK',
      achievements: [
        'Developed the IReport multi-tenant blog application, enabling user content management across all tenants.',
        'Built an AI Chat integrated with IReport, capable of generating responses in PDF/DOC formats.',
        'Created the Sphere management system to streamline organizational efficiency.',
      ],
    },
    {
      company: 'Code Minimalist Technologies',
      role: 'Full-Stack Developer (React & Node.js)',
      period: '06/2022 - 11/2023',
      location: 'Islamabad, PAK',
      achievements: [
        "Built 'Photo ID', a comprehensive real estate web app for property showcasing.",
        'Created NCR Dashboard with bulk user import and interactive visualizations.',
        'Developed an enterprise-level drag-and-drop Workflow Builder similar to WordPress.',
      ],
    },
    {
      company: 'Simplicity Technologies',
      role: 'Junior React Developer',
      period: '06/2021 - 06/2022',
      location: 'Islamabad, PAK',
      achievements: [
        'Developed a dynamic table listing for the Employee Management System, enabling efficient browsing and sorting of employee records.',
      ],
    },
    {
      company: 'Softoo Technologies',
      role: 'Backend Developer (Node.js, AWS)',
      period: '09/2020 - 02/2021',
      location: 'Islamabad, PAK',
      achievements: [
        'Developed a Slack Bot Attendance System within 3 months, leveraging AWS Lambda and API Gateway to automate attendance tracking and improve efficiency.',
      ],
    },
  ],
  projects: [
    {
      name: 'Botsmith',
      category: 'AI / No-Code',
      icon: 'Cpu',
      description:
        'A no-code AI Chatbot Builder where anyone can create, customize, and publish a branded AI support bot in minutes. Start from ready-made templates (Support, Sales, HR) or a blank bot, design its personality with a system prompt, tone and creativity (temperature) controls, and build a knowledge base by uploading documents that get chunked & embedded (a simulated RAG pipeline). Chat replies stream in word-by-word like a real LLM. Brand every pixel   custom colors, avatar, launcher icon and per-bot light/dark themes   then share via a public chat link, iframe, or copy-paste widget snippet. Includes analytics & transcripts (conversations, resolution rate, top questions) and a confetti "You\'re live!" celebration on publish. The AI is simulated on the frontend for the demo but is architected to plug straight into a real RAG backend.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind v4',
        'Zustand',
        'Framer Motion',
        'Recharts',
        'AI Chatbot',
        'No-Code',
      ],
      link: 'https://ai-chatbot-builder-three.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882710/CHT2_in71hz.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT6_kssful.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT4_bm33bx.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT3_kxvjio.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT5_x1dtld.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT7_udajxm.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT8_cvmwm0.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1788882711/CHT_p9w8l9.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1788882729/video-56315783-a6ef8ae8a0b36373eb5d865009fa6883_ylcboo.mp4',
      ],
    },
    {
      name: 'Rent A Property',
      category: 'Real Estate',
      icon: 'Monitor',
      description:
        'A full Property Finder-style real estate platform with a MERN backend. Map-based property search & filters (buy/rent/commercial), community & developer profile pages with reviews, off-plan/new project listings, and role-based accounts (home seekers, agents, admins) each with a tailored dashboard. Agents manage listings, leads, transactions and saved-search alerts; admins oversee the platform. Includes built-in tools   mortgage calculator, rent-vs-buy calculator, and commute estimator   plus saved favorites, market history, a blog for SEO, and secure auth with email verification & password reset.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Node.js',
        'Express 5',
        'MongoDB',
        'Redux Toolkit',
        'Leaflet',
        'MERN',
      ],
      link: 'https://real-estate-frontend-rouge.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817342/rent1_ixcs0d.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817343/rent2_wzccsi.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817344/rent4_oadhvd.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817341/rent3_rfkpjh.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817340/rent5_fgsub6.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817339/rent6_eimqbo.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817339/rent10_fqwg37.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817339/rent9_qx6t83.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817339/rent7_aaijrq.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1782817338/rent8_jzfpss.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1782817343/rent_vue6ap.mp4',
      ],
    },
    {
      name: 'TemplateForge',
      category: 'SaaS Marketplace',
      icon: 'Monitor',
      description:
        'A curated marketplace of fully-built, production-grade websites and web apps. Browse a catalog with live demos and full feature lists, buy the complete TypeScript source with one secure Stripe payment (no subscriptions), and download instantly to customize and deploy in minutes. Includes effortless rebranding from a single source of truth, lifetime updates, commercial licensing, customer accounts, and a full admin dashboard (products, orders, taxonomy, testimonials).',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'PostgreSQL',
        'Drizzle ORM',
        'Stripe',
        'Auth.js',
        'Tailwind v4',
      ],
      link: 'https://templateforge-eta.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783898/themfroge_rfseue.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783898/themfroge1_unxrma.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783897/themfroge3_blbbkc.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783897/themfroge4_z1jv8o.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783898/themfroge5_vqc8du.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783898/themfroge2_nusmup.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783899/themfroge7_p08bvg.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781783899/themfroge8_odo5dv.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1781784722/TemplateForge_Premium_Next.js_website_templates_source_code_wvnlzs.mp4',
      ],
    },
    {
      name: 'Ivory Salon',
      category: 'Company Website',
      icon: 'Monitor',
      description:
        'A modern, content-driven website for a luxury beauty & hair salon. A polished, fully responsive homepage showcase with an immersive 3D animated hero (floating orbs & mouse parallax), interactive 3D tilt service cards, animated stat counters, an auto-advancing testimonials carousel, an editorial gallery mosaic, and a light/dark luxury theme. Fully accessible and SEO-ready (sitemap, robots, JSON-LD), statically exported to deploy anywhere   100% frontend with content powered by a single JSON file.',
      tags: [
        'Next.js 16',
        'TypeScript',
        'Tailwind CSS',
        'Three.js',
        'React Three Fiber',
        'Framer Motion',
        'shadcn/ui',
      ],
      link: 'https://ivory-salon-iota.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781768130/salon_dqohak.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781768131/salon1_n4dxod.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781768131/salon3_qeionn.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781768130/salon4_yegqfv.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781768129/salon5_blgmd3.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1781768186/Senses_Salon_Dubai_Dubai_nyltpx.mp4',
      ],
    },
    {
      name: 'BookEase',
      category: 'Booking Platform',
      icon: 'Monitor',
      description:
        'A full-stack, Booking.com-style appointment platform for service businesses (clinics, salons, healthcare, freelancers). Real-time availability with zero double-bookings enforced at the database level, provider search/filter/sort by rating, price & specialty, ratings & reviews on completed appointments, a full admin dashboard (providers, services, schedules, blocked dates & calendar views), light/dark mode, and automated email confirmations.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Tailwind v4',
        'Zod',
      ],
      link: 'https://booking-app-nine-smoky.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766266/booking_i3oboo.jpg',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766267/booking1_du4ggs.jpg',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766267/booking1_jraxkj.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766268/booking2_ah7cyn.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766260/booking3_bahvq1.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766261/booking4_provzb.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766261/booking5_q3cim8.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766261/booking6_lczrv7.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766262/booking7_dupksi.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766263/booking8_hiwn7f.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766263/booking9_vdrcpo.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766264/booking10_cxeqga.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781766265/booking11_zufwle.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1781766287/BookEase_Appointment_Booking_aozwh5.mp4',
      ],
    },
    {
      name: 'SpendWise',
      category: 'FinTech',
      icon: 'Monitor',
      description:
        'A personal finance app that makes budgeting effortless: track income & expenses in seconds, smart budgets that warn you before you overspend, savings goals with real progress, recurring transactions, clean dashboards & reports, secure auth with email password reset, plus CSV import/export and multi-currency support.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'MongoDB',
        'NextAuth',
        'Tailwind CSS',
        'MERN',
      ],
      link: 'https://spend-wise-liart-sigma.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759197/spendwise1_jbk8fy.jpg',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759196/spendwise2_kvqrid.jpg',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759197/spendwise5_vzecy4.jpg',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759197/spendwise6_ptzede.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759197/spendwise3_iekhg8.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759196/spendwise4_zex5fk.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759196/spendwise7_qiyjon.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1781759196/spendwise8_psvy3z.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1781764075/SpendWise_Personal_expense_tracker_1_pultt9.mp4',
      ],
    },
    {
      name: 'Aurex Permium Watches',
      category: 'Healthcare',
      icon: 'Monitor',
      description:
        'Modern e-commerce platform built with  featuring a full storefront (catalog, cart, checkout, order tracking) and an admin dashboard (analytics, product & order management, user roles) .',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'MERN',
        'Supabase',
        'Server Side Rendering',
        'Tailwind CSS',
      ],
      link: 'https://e-commerce-sigma-lyart.vercel.app/checkout',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967599/ecomefront_mecccw.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967607/ecomefront2_nbj5ps.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967589/ecomefront3_bifbrf.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967589/ecomefront3_bifbrf.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967610/ecommerdashbaord_cdbrjb.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967565/ecommerdashbaord2_acjwsz.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765967625/AUREX_-_Premium_Watches_E-Commerce_Platform_zrfq9d.mp4',
      ],
    },
    {
      name: 'Clinic Management System',
      category: 'Healthcare',
      icon: 'Monitor',
      description:
        'A production-ready clinic website and management system with doctor, receptionist, patient, and admin dashboards plus online appointments and full medical record tracking.',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'MongoDB',
        'MERN',
        'Server Side Rendering',
      ],
      link: 'https://al-raas-private-clinic.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765286626/p2_uxqowr.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765286614/health1_cm9wnu.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765286616/health3_rs6jxf.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765286616/health5_fd6faj.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765286615/health7_o0hfqm.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765286571/HCA_Healthcare_UK_-_Quality_Healthcare_Services_j2kavq.mp4',
      ],
    },
    {
      name: 'IMS Inventory Online',
      category: 'POS',
      icon: 'Monitor',
      description:
        'A web based inventory management system designed to help small and medium businesses get real-time visibility into their stock and operations. With IMS Inventory Online.',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'SUPABASE',
        'MERN',
        'POSTGRESQL',
      ],
      link: 'https://ims-inventory-online-58cq.vercel.app/login',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287345/pos2_gowuvy.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287344/pos1_jlyqwa.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287344/pos5_wls4zu.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287344/pos3_at0syv.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287344/pos4_yd4u6u.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765287344/pos6_su8sfj.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765287829/POS_System_-_Inventory_Management_oymamf.mp4',
      ],
    },
    {
      name: 'Echo9.ai Voice Editor',
      category: 'AI / Multimedia',
      icon: 'Zap',
      description:
        'An advanced AI voice and dubbing platform with millisecond-precise voice synthesis, frame-level subtitle and dubbing control, and tone/humor adaptation for natural, culturally accurate multilingual content.',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'AI Voice',
        'Dubbing',
      ],
      link: 'https://app.echo9.ai/sign-in?redirectUrl=/project',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/fl_preserve_transparency/v1765285132/echo91_qwpgg4.jpg?_s=public-apps',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765285131/echo2_x4bsda.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765285132/echo3_x02lap.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765285059/Echo9.ai___AI_Dubbing_Subtitle_Studio_vipqyc.mp4',
      ],
    },
    {
      name: 'Sales Dashboard',
      category: 'SaaS Dashboard',
      icon: 'Monitor',
      description:
        '🚀 Real-time sales dashboards: Track revenue vs targets, forecast scenarios, and identify trends—driving 15-25% revenue growth. Segment customers by CLV, predict churn risks, optimize products—reducing ',
      tags: ['Next.js 15', 'TypeScript', 'Shadcn UI', 'Tailwind v4'],
      link: 'https://sales-dashboard-seven-sandy.vercel.app/sales-dashboard/overview',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394389/sales7_kn9wgv.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394390/sales1_mklt5u.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394390/sales6_zdrrn7.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394390/sales8_m9vzp7.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394391/sales2_kly1nx.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394391/sales3_otjsnn.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394391/sales4_emkrie.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1771394392/sales5_vvmzb5.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1771394357/Sales_Dashboard_Overview_1_zgcxar.mp4',
      ],
    },
    {
      name: 'MagicVest Dashboard',
      category: 'SaaS Dashboard',
      icon: 'Monitor',
      description:
        'A modern Next.js 15 + TypeScript dashboard template for managing multiple stores and payments in one place, with stats for 10+ stores, sales tracking, and analytics at a glance.',
      tags: ['Next.js 15', 'TypeScript', 'Clerk', 'Shadcn UI', 'Tailwind v4'],
      link: 'https://nextjs-clerk-dashboard-template.vercel.app/auth/sign-in',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293919/magic3_bdldng.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293918/magic1_ujxfeg.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293919/magic_yjmufv.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293920/magic2_sygrqh.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293920/magic9_xgslcl.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293919/magic5_uiau3v.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293922/magic6_nn5dys.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293922/magic10_chfnmj.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293921/magic4_fvogzh.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765293922/magic12_kounqf.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765294792/Authentication___Sign_In_nj2e2f.mp4',
      ],
    },

    {
      name: 'AI Chat App',
      category: 'AI/Generative',
      icon: 'Cpu',
      description:
        'Integrated AI chat for IReport, fetching blog data and generating formatted responses (PDF/DOC) on demand.',
      tags: ['Next.js', 'OpenAI', 'Serverless'],
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298614/irchat3_ti7k09.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298614/irchat3_ti7k09.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298610/irchat_dg2wlr.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298612/irchat4_zx1kch.png',
      ],
      videos: ['https://www.loom.com/embed/b7a1aa04bd1c4bc0b09c26a6c3d942fe'],
    },
    {
      name: 'NCR Workflow Builder',
      category: 'Enterprise',
      icon: 'Layers',
      description:
        'An enterprise-level drag-and-drop platform for customizing and automating complex business workflows.',
      tags: ['Drag & Drop', 'Automation', 'TypeScript'],
      images: [],
      videos: [],
    },
    {
      name: 'IReport Blog App',
      category: 'Multi-tenant',
      icon: 'Star',
      description:
        'Scalable, multi-tenant blog application enabling creation and management of content across different tenant instances.',
      tags: ['Next.js', 'Multi-tenancy', 'Redux'],
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765299221/ireport1_nnrm4f.png',
      ],
      videos: ['https://www.loom.com/embed/f340867d96774539841d9b8188e4058f'],
    },
    {
      name: 'Photo ID',
      category: 'Real Estate',
      icon: 'ExternalLink',
      description:
        'A professional real estate web application focused on high-quality property showcasing and gallery management.',
      tags: ['React', 'Gallery', 'UX'],
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765299846/uscope_sxzarw.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765299853/uscope1_o2cqgo.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765299849/uscope3_hq4uij.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765300259/uscopevideo2_snubvc.mp4',
        'https://res.cloudinary.com/chat-app-work/video/upload/v1765300259/uscopevideo1_z2hflq.mp4',
      ],
    },
    {
      name: 'Code Vista',
      category: 'Company Website',
      icon: 'Monitor',
      description:
        'A company website for Code Vista, a software development company.',
      link: 'https://codevista-studio.vercel.app/',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],

      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1767617368/codevista1_pnk1nx.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1767617369/codevista2_cgc4cq.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1767617367/codevista_pgyuxo.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1767617525/CodeVista_Studio_-_Modern_Software_Development_Agency_eyv4yd.mp4',
      ],
    },
    {
      name: 'PTCL Audio Portal',
      category: 'Enterprise',
      icon: 'Monitor',
      description:
        'Led development for this audio portal, integrating complex features to enhance operational efficiency and user engagement.',
      tags: ['React', 'Audio', 'Portal'],
      images: [],
      videos: [],
    },
  ],
  /*
   * Real client reviews. Quotes are verbatim.
   *   Upwork: https://www.upwork.com/freelancers/atiqu3
   *   Fiverr: https://www.fiverr.com/atiq_ur_rehman6
   *
   * `badges` are the "Endorsed by client" skill tags Upwork shows on a job.
   * The first Upwork quote is truncated on the public profile behind a
   * "See more" link   open the full review and paste the complete text here.
   */
  testimonials: [
    {
      quote:
        'Working with Atiq ur Rehman on our Next.js dashboard was an excellent experience. The project was delivered with clean, well-structured code and a strong focus on performance and scalability.',
      name: 'Upwork Client',
      role: 'Dashboard UI · Next.js, TypeScript, Tailwind',
      rating: 5,
      project: 'Dashboard UI',
      source: 'Upwork',
      badges: [
        'Clear Communicator',
        'Reliable',
        'Detail Oriented',
        'Committed to Quality',
        'Collaborative',
      ],
    },
    {
      quote:
        'Built the admin panel for our SaaS AI crypto analysis platform. A two-month engagement delivered end to end.',
      name: 'Upwork Client',
      role: 'SaaS AI Crypto Analysis · React',
      rating: 5,
      project: 'SaaS Admin Panel',
      source: 'Upwork',
      badges: ['Committed to Quality'],
    },
    {
      quote:
        'He works really fast and does a good job. He was able to help me when I run into some trouble. I will work again with him :D',
      name: 'claudiagodo',
      role: 'Chile',
      rating: 5,
      project: 'Coding Lessons',
      source: 'Fiverr',
      badges: [],
    },
    {
      quote: 'Amazing like always, always a pleasure to work with.',
      name: 'jamesogunsanwo',
      role: 'United Kingdom',
      rating: 5,
      project: 'Ongoing collaboration',
      source: 'Fiverr',
      badges: [],
    },
    {
      quote: 'Good english, and can host long tutoring sessions.',
      name: 'tms512',
      role: 'Saudi Arabia',
      rating: 5,
      project: 'Coding Lessons',
      source: 'Fiverr',
      badges: [],
    },
    {
      quote: 'Great! Knowledgable teacher!',
      name: 'maryanm',
      role: 'United Kingdom',
      rating: 5,
      project: 'Coding Lessons',
      source: 'Fiverr',
      badges: [],
    },
  ],
  contact: {
    /*
     * TO ACTIVATE THE FORM:
     *   1. Sign up free at https://formspree.io and create a new form.
     *   2. Formspree gives you an endpoint like https://formspree.io/f/abcdwxyz
     *   3. Paste ONLY the ID part (abcdwxyz) below.
     *
     * While this is empty the form still renders, but shows a friendly notice
     * and falls back to a mailto: link instead of submitting.
     */
    formspreeId: '',
    heading: 'Tell me what you are building',
    description:
      "Share a few details and I'll reply with how I'd approach it, a rough timeline, and a ballpark cost   usually within a few hours. No obligation.",
    budgetOptions: [
      'Not sure yet',
      'Under $1,000',
      '$1,000 – $5,000',
      '$5,000 – $15,000',
      '$15,000+',
    ],
    responseNote: 'I read every message personally and reply within 24 hours.',
  },
  leaveReview: {
    /*
     * Reviews submitted here are emailed to you for approval   they are NOT
     * published automatically. Publishing straight to the page would let
     * anyone post anything under your name.
     *
     * Reuses contact.formspreeId by default. To send reviews to a separate
     * Formspree form instead, put that form's ID here.
     */
    formspreeId: '',
    heading: 'Worked with me before?',
    description:
      'If we have worked together, a short review means a lot   and helps the next client know what to expect. I read every one before it goes on the site.',
    ratingLabels: [
      'Poor',
      'Fair',
      'Good',
      'Great',
      'Excellent',
    ],
  },

} as const
