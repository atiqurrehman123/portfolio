export const PORTFOLIO_DATA = {
  personalInfo: {
    name: 'Atiq Rehman',
    intro: "Hello, I'm Atiq Rehman, a",
    resumeUrl: '/atiqCv.pdf',
    title: 'Senior MERN Stack Engineer',
    tagline: 'Building Web & Mobile Apps.',
    email: 'atiqu555@gmail.com',
    linkedin: 'https://www.linkedin.com/in/atiq-ur-rehman-692559176',
    github: 'https://github.com/atiqurrehman123',
    upwork: 'https://www.upwork.com/freelancers/atiqu3',
    fiverr: 'https://www.fiverr.com/atiq_ur_rehman6',
    // International format, digits only (no +, spaces or dashes) for wa.me links.
    whatsapp: '923165244023',
    whatsappMessage:
      "Hi Atiq, I saw your portfolio and I'd like to discuss a project.",
    summary:
      'Senior MERN Stack Engineer with 6+ years of experience building full-stack web apps with MongoDB, Express, React, Node.js and Next.js.',
    avatarUrl: '/profile-photo.jpg',
    location: 'Islamabad, PK',
    availability: 'Open to new projects',
    // Short lines for the hero facts row.
    focus: 'SaaS platforms, dashboards and AI products',
    stackSummary: 'React · Next.js · Node.js · MongoDB',
    stats: [
      { value: '6+', label: 'Years experience' },
      { value: '15+', label: 'Clients worldwide' },
      { value: '100%', label: 'Job Success on Upwork' },
    ],
  },
  navigation: {
    logo: '<AR />',
    links: [
      { name: 'Work', href: '/#work' },
      { name: 'Experience', href: '/#experience' },
      { name: 'About', href: '/#about' },
    ],
  },
  hero: {
    visible: true,
    headline: 'I build fast, reliable MERN web apps with React, Next.js & Node.js.',
    // Shown in italic serif, in the accent colour.
    headlineAccent: 'fast, reliable',
    subheadline:
      'Senior MERN Stack Engineer with 6+ years of experience. I currently build echo9.ai, an AI dubbing platform, and have delivered full-stack apps for 15+ clients.',
    exploreProjectsButton: {
      text: 'Selected work',
      href: '#work',
    },
    contactButton: {
      text: 'Contact me',
      href: '#contact',
    },
  },
  sections: {
    projects: {
      visible: true,
      id: 'work',
      number: '02',
      title: 'Selected work',
      accent: 'work',
    },
    experience: {
      visible: true,
      id: 'experience',
      number: '03',
      title: "Where I've worked",
      accent: 'worked',
    },
    about: {
      visible: true,
      id: 'about',
      label: 'About',
      intro: "I've spent 6+ years turning ideas into working web products.",
      accent: 'working',
      paragraphs: [
        "Today I'm a Senior Software Engineer at Veyn AI, where I build echo9.ai, an AI dubbing platform. I also review code, mentor junior developers and help plan sprints.",
        'Since 2021 I have freelanced on Upwork, delivering MERN apps for 15+ clients: SaaS platforms, admin dashboards, booking, e-commerce, real estate and healthcare. I own the architecture, from MongoDB schemas and secure REST APIs to Docker and CI/CD.',
      ],
      photoCaption: 'Atiq Rehman, Islamabad',
    },
    skills: {
      visible: true,
      id: 'skills',
      number: '04',
      title: 'Skills',
    },
    testimonials: {
      visible: true,
      id: 'testimonials',
      number: '05',
      title: 'What clients say',
    },
    contact: {
      visible: true,
      id: 'contact',
      number: '06',
      title: "Let's Talk About Your Project",
    },
  },
  footer: {
    visible: true,
    id: 'contact',
    label: 'Ready to connect?',
    title: "Let's build something great.",
    accent: 'great',
    description:
      "Have a project or a role in mind? Book a quick call or send me a message.",
    ctaLabel: 'Schedule a 30-min call',
    ctaHref: 'https://calendly.com/atiqu555/30min',
  },
  // Matches the Technical Skills section of the CV.
  skillGroups: [
    {
      name: 'Frontend',
      items: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Material-UI'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'JWT Auth & RBAC'],
    },
    {
      name: 'Databases',
      items: ['MongoDB (schema design, indexing, aggregation)', 'PostgreSQL', 'Supabase', 'Prisma'],
    },
    {
      name: 'DevOps & Cloud',
      items: ['Docker', 'CI/CD pipelines', 'AWS Lambda & API Gateway', 'Vercel', 'Git'],
    },
  ],
  // Kept in sync with public/atiqCv.pdf. Update both together.
  experience: [
    {
      company: 'Veyn AI',
      summary: 'Building echo9.ai, an AI dubbing and subtitle platform, with React, Next.js and TypeScript.',
      role: 'Senior Software Engineer',
      period: 'Aug 2024 - Present',
      location: 'Islamabad, PAK',
      achievements: [
        'Build echo9.ai, an AI voice dubbing and subtitle platform for creators and businesses, with React.js, Next.js and TypeScript.',
        'Engineered millisecond-precise audio-video synchronization so dubbed audio and subtitles stay aligned with the source video.',
        'Integrated idiom-aware, culturally accurate translation into the dubbing workflow.',
        'Review code and mentor junior developers, and plan sprints, flagging technical risks early to keep delivery on track.',
        'Troubleshoot production issues and lead root-cause analysis to keep the platform stable.',
      ],
    },
    {
      company: 'Upwork',
      summary: 'MERN apps for 15+ clients worldwide, with a 100% Job Success Score.',
      role: 'Freelance Full-Stack Developer',
      period: 'Jan 2021 - Present',
      location: 'Remote',
      achievements: [
        'Delivered MERN applications for 15+ global clients with a 100% Job Success Score.',
        'Owned architecture decisions for APIs, data models and frontend structure on SaaS platforms, admin dashboards, booking, e-commerce, real estate and healthcare apps.',
        'Designed MongoDB schemas, indexes and aggregation pipelines to keep queries fast as data grew.',
        'Designed and secured REST APIs with Node.js and Express.js, including JWT authentication and role-based access control.',
        'Containerized applications with Docker, set up CI/CD pipelines, integrated Stripe payments and built AI features such as chatbot builders.',
      ],
    },
    {
      company: 'Code Hub Systems',
      summary: 'Built IReport, a multi-tenant blog app, and an AI chat app on top of it.',
      role: 'Frontend Developer',
      period: 'Aug 2023 - Jul 2024',
      location: 'Islamabad, PAK',
      achievements: [
        'Developed IReport, a multi-tenant blog application for efficient content management, using TypeScript and Material-UI.',
        'Built an AI Chat application that retrieves blog content and generates responses in multiple formats.',
        'Designed the Sphere management system to streamline internal organizational processes.',
      ],
    },
    {
      company: 'AlphaSquad',
      summary: 'Built the NCR Dashboard, NCR Training Portal and NCR Workflow Builder with React and Next.js.',
      role: 'Frontend Developer',
      period: 'May 2022 - Jul 2023',
      location: 'Islamabad, PAK',
      achievements: [
        'Built the NCR Dashboard, NCR Training Portal and NCR Workflow Builder.',
        'Developed and maintained responsive frontend features with React.js, Next.js and JavaScript.',
      ],
    },
    {
      company: 'Excellence Delivered (ExD) - Techlift Government Program',
      summary: 'Taught the MERN stack in hands-on sessions and mentored students.',
      role: 'MERN Stack Instructor (Part-time)',
      period: 'Apr 2023 - May 2023',
      location: 'Islamabad, PAK',
      achievements: [
        'Taught MongoDB, Express.js, React.js and Node.js through hands-on sessions for aspiring web developers.',
        'Mentored students on problem solving and building complete full-stack projects.',
      ],
    },
    {
      company: 'STech.ai',
      summary: 'Built sortable data tables for an employee management system.',
      role: 'Frontend Developer',
      period: 'Apr 2021 - Jun 2022',
      location: 'Islamabad, PAK',
      achievements: [
        'Built dynamic data tables with sorting for an Employee Management System, making employee records faster to browse and find.',
        'Worked with cross-functional teams to integrate frontend components with backend services.',
      ],
    },
    {
      company: 'SOFTOO',
      summary: 'Built a Slack attendance bot with Node.js, AWS Lambda and MongoDB.',
      role: 'Node.js Developer Intern',
      period: 'Aug 2020 - Jan 2021',
      location: 'Remote',
      achievements: [
        'Developed a Slack bot attendance system using Node.js, AWS Lambda, API Gateway and MongoDB.',
        'Implemented check-in/check-out, attendance history and customizable reminder notifications for team members.',
      ],
    },
  ],
  projects: [
    {
      name: 'echo9.ai',
      slug: 'echo9',
      category: 'AI Dubbing · Production (Veyn AI)',
      company: 'Veyn AI',
      role: 'Senior Software Engineer',
      dates: 'Aug 2024 – Present',
      // Case-study fields (all optional). Taken from the Veyn AI role in the CV.
      highlights: [
        {
          title: 'Millisecond-precise sync',
          text: 'Dubbed audio and subtitles stay aligned with the source video.',
        },
        {
          title: 'Culturally accurate translation',
          text: 'Idiom-aware translation with tone and humor adaptation, built into the dubbing workflow.',
        },
        {
          title: 'Frame-level control',
          text: 'Subtitle and dubbing edits down to the individual frame.',
        },
      ],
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
      name: 'RenewPal',
      slug: 'renewpal',
      category: 'Gym Membership & Fees · SaaS',
      summary:
        'Membership and fee software for a gym in Pakistan that replaces the paper register: it tracks when each fee runs out, shows who owes money, checks members in, makes receipts and sends WhatsApp reminders.',
      problem:
        'Most small gyms track fees in a notebook or a spreadsheet. Fees run out without anyone noticing, members keep training without paying, cash goes missing between shifts, and chasing people one by one on WhatsApp takes hours.',
      highlights: [
        {
          title: 'Automatic member status',
          text: 'Active, expiring, grace and expired are worked out from each end date in Pakistan time, with grace days set by the owner. Nobody marks anyone expired by hand.',
        },
        {
          title: 'Dues and WhatsApp reminders',
          text: 'One screen shows total dues, expired members and part-payments, with reminders in Roman Urdu, English or Urdu that open in the staff member’s own WhatsApp.',
        },
        {
          title: 'Front desk and owner roles',
          text: 'Door check-in, receipts, a void log and a “trained without paying” list, with the owner ticking exactly what each front-desk staff member can do.',
        },
      ],
      icon: 'Monitor',
      description:
        'RenewPal is membership and fee software for one gym in Pakistan, built to replace the paper register. It knows when each member’s fee runs out, shows who owes money, checks members in at the door, makes receipts and sends WhatsApp reminders in Roman Urdu, English or Urdu. A Today dashboard shows money collected, expired members, dues this week and check-ins, plus members who trained without paying and a void log of cancelled payments. One owner signs in with email and any number of front-desk staff sign in with a username, each with permissions the owner chooses. Amounts are in PKR, members import and export through Excel, and it works on a phone at the front desk, a tablet on the counter or the gym’s PC, and installs like an app.',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'MongoDB Atlas',
        'Cloudinary',
        'WhatsApp',
        'PWA',
        'RBAC',
      ],
      link: 'https://gym-software-peach.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/video/upload/so_18p,c_crop,w_1.0,h_0.853,y_0.072/v1796146463/video-58829786-2afcb1ee6a740e9f1276ffd5b66a4f98_czmvym.jpg',
        'https://res.cloudinary.com/chat-app-work/video/upload/so_8p,c_crop,w_1.0,h_0.853,y_0.072/v1796146463/video-58829786-2afcb1ee6a740e9f1276ffd5b66a4f98_czmvym.jpg',
        'https://res.cloudinary.com/chat-app-work/video/upload/so_55p,c_crop,w_1.0,h_0.853,y_0.072/v1796146463/video-58829786-2afcb1ee6a740e9f1276ffd5b66a4f98_czmvym.jpg',
        'https://res.cloudinary.com/chat-app-work/video/upload/so_80p,c_crop,w_1.0,h_0.853,y_0.072/v1796146463/video-58829786-2afcb1ee6a740e9f1276ffd5b66a4f98_czmvym.jpg',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1796146463/video-58829786-2afcb1ee6a740e9f1276ffd5b66a4f98_czmvym.mp4',
      ],
    },
    {
      name: 'GYM X',
      slug: 'gym-x',
      category: 'Gym Website · Client Website',
      summary:
        'A fast, mobile-friendly website for GYM X, a fully air-conditioned gym in Gulshan-e-Iqbal, Karachi, built to turn visitors into members, with every button opening WhatsApp so they can contact the gym in one tap.',
      problem:
        "The gym needed visitors to find its real photos, fees and timings in one place and contact it straight away, and the owner needed to keep prices, timings and offers up to date without touching code.",
      highlights: [
        {
          title: 'WhatsApp on every button',
          text: 'Each button opens WhatsApp with a ready-made message for its purpose: free visit, plan enquiry, trainer session, ladies’ timings and more.',
        },
        {
          title: 'Live open/closed status',
          text: 'A timeline in Karachi time shows whether the gym is open now and which session is running (morning, ladies-only, evening), plus Ramadan timings.',
        },
        {
          title: 'Owner edits without code',
          text: 'Prices, timings, menu, colours, sections and WhatsApp messages live in JSON settings files that are checked at build time, so a mistake is caught before it goes live.',
        },
      ],
      icon: 'Monitor',
      description:
        'A fast, mobile-friendly website for GYM X, a fully air-conditioned gym in Gulshan-e-Iqbal, Karachi. It puts the gym’s real photos, fees and timings in one place, and every button opens WhatsApp with a ready-made message. It shows six membership plans from Rs 2,500 to Rs 15,000 plus the registration fee and other services, a live open/closed timeline in Karachi time with Ramadan timings, a tour video that plays when it comes into view, member transformations, Facebook reviews, a coach profile, nutrition tips and a BMI calculator. All content lives in JSON settings files validated with Zod at build time, so the owner can change prices, timings, colours and sections, or hide and reorder sections, by editing one line. Most of the site is rendered on the server and ships no JavaScript; only the slider, gallery, live timetable, video and BMI calculator run in the browser. It is SEO-ready for local searches like "gym in Gulshan-e-Iqbal", with Google business data, and tested on screens from 320 px to 2560 px.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'Zod',
        'WhatsApp Integration',
        'SEO',
        'Responsive Design',
      ],
      link: 'https://gym-website-x.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204123/GYM_X___Fully_Air-Conditioned_Gym_in_Gulshan-e-Iqbal_Karachi_kjehhk.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204263/gym2_xhsqak.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204265/gym3_jjszuw.png',
      ],
      videos: [
        'https://awevideo.s3.amazonaws.com/video-58848872-2f40b6bad45df231aa9ec6934a61e6cc.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAJSCJQ2NM3XLFPVKA%2F20261202%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261202T093052Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=97173102829a1c0a28281d6426341cc18ea62db91a3b0d72cfc1c656854207ff',
      ],
    },
    {
      name: 'Northline Motors',
      slug: 'northline-motors',
      category: 'Car Dealership · Client Website',
      summary:
        'A premium website for a pre-owned performance, luxury and electric car dealer, built around one goal: turning visitors into test-drive bookings and inquiries.',
      problem:
        'A dealer selling high-value cars needs buyers to trust the stock and get in touch fast. Generic dealer templates bury the car behind clutter and send inquiries into a void.',
      highlights: [
        {
          title: 'Built to book test drives',
          text: 'A sticky header call to action, a sticky mobile bar (test drive, WhatsApp, call) and car-specific links that prefill the inquiry form with the vehicle and request type.',
        },
        {
          title: 'Filterable inventory',
          text: 'Inventory filters by body style, with a static detail page per car, a photo gallery, a payment calculator and WhatsApp messages prefilled with the car name and stock number.',
        },
        {
          title: 'Inquiries that really arrive',
          text: 'The form is validated with React Hook Form and Zod, delivered by email through Resend or to a CRM webhook, and protected by a honeypot field and a per-IP rate limit.',
        },
      ],
      icon: 'Monitor',
      description:
        'Northline Motors is a premium website for a pre-owned performance, luxury and electric car dealer, built around turning visitors into test-drive bookings and inquiries. It has a filterable inventory with a static page per car, a photo gallery, a payment calculator on every vehicle, and inquiry links that prefill the form with the car and the request type. A sticky header call to action and a sticky mobile bar keep test drive, WhatsApp and call one tap away. Inquiries go out by email through Resend or to a CRM webhook, with a honeypot field and a per-IP rate limit against spam. A live "showroom open / closed" indicator follows the dealer\'s hours and time zone, and JSON-LD for AutoDealer, FAQPage and Car helps search engines. The design uses a midnight-navy palette with a champagne accent and Archivo\'s width axis for expanded display type, with one orchestrated hero moment (the car slides in as light sweeps across the paint) and motion that respects reduced-motion settings. Stock, services, FAQ and contact details all live in plain data files, so adding a car means adding one object.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'shadcn/ui',
        'Motion',
        'React Hook Form',
        'Zod',
        'Resend',
      ],
      link: 'https://northline-eta-five.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206489/car1_n3zjia.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206489/car3_fjwvdo.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206485/car4_yfteai.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206486/car5_mhran9.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206486/car7_hxi7wx.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206486/car6_thoxin.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796206487/car2_ndfvn3.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1796205087/video-58849520-8bb2d636f942350bcdff31ffe7336eab_xkycce.mp4',
      ],
    },
    {
      name: 'EduManage',
      slug: 'edumanage',
      category: 'School Management · Multi-tenant SaaS',
      summary:
        'Web software for running a school, academy or tuition center: students, classes, attendance, fees, exams and a parent portal, with many schools on one installation and each seeing only its own data.',
      problem:
        'Small schools and tuition centers run admissions, attendance, fees and results across registers and spreadsheets. Fees slip, vouchers are written by hand, and parents have to call to ask how their child is doing.',
      highlights: [
        {
          title: 'Fees, vouchers and receipts',
          text: 'Generate monthly fees, record full or partial payments, and print receipts and three-copy bank vouchers with arrears and late fees. Totals are always recalculated from the recorded payments.',
        },
        {
          title: 'Exams and report cards',
          text: 'Marks go into a spreadsheet-style grid, grades come from an editable scale, and the system works out pass/fail, class positions, result sheets and printable report cards.',
        },
        {
          title: 'Many schools, strictly separated',
          text: 'Every record is tagged with its school and every query is limited to the signed-in user’s school and role, with Admin, Teacher, Accountant and read-only Parent access checked on the server.',
        },
      ],
      icon: 'Monitor',
      description:
        'EduManage is web software for running a school, academy or tuition center. Many schools share one installation and each only ever sees its own data. A dashboard shows students, teachers, classes, today’s attendance and pending fees, with charts for admissions and fee collection. Students can be added one by one, with automatic admission numbers, photo upload and a profile with attendance, fee and academic history, or bulk-imported by pasting from Excel or Google Sheets or uploading a CSV, with columns matched automatically and errors shown in a preview before saving. It handles classes and sections with capacity limits and class teachers, attendance (Present, Absent, Late or Leave, with one-click "mark everyone present"), monthly fees with partial payments, receipts and bank vouchers, and exams with a marks grid, grade scale, positions and report cards. Reports for admissions, attendance, fees and teachers are printable and export to CSV. Parents sign in with their phone number or email to see their children’s attendance, fees, vouchers and published results. Schools start on a 30-day trial and move to Starter, Growth or Pro plans priced per student, managed from a platform console. Passwords are hashed with scrypt, sessions live in an httpOnly cookie, and every change is validated again with Zod on the server.',
      tags: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'MongoDB',
        'Tailwind CSS',
        'React Hook Form',
        'Zod',
        'Recharts',
        'Multi-tenant',
        'RBAC',
      ],
      link: 'https://student-managment-system-alpha-roan.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796209229/school5_ajw46l.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796209230/school6_ltpcap.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796209231/school7_f0sdni.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796209233/school9_xcd0mv.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796209226/school1_uasx3l.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1796208048/video-58851074-05078abdf89062c0d457ad46db44d5bc_emg1bp.mp4',
      ],
    },
    {
      name: 'Rent A Property',
      slug: 'rent-a-property',
      category: 'Real Estate',
      summary:
        'A real estate marketplace on a MERN backend, with map-based search, dashboards for home seekers, agents and admins, and built-in mortgage and rent-vs-buy calculators.',
      highlights: [
        {
          title: 'Map-based search',
          text: 'Filter buy, rent and commercial listings on a live map.',
        },
        {
          title: 'Role-based dashboards',
          text: 'Agents manage listings, leads and transactions; admins oversee the platform.',
        },
        {
          title: 'Built-in tools',
          text: 'Mortgage, rent-vs-buy and commute calculators, plus saved-search alerts.',
        },
      ],
      icon: 'Monitor',
      description:
        'A full-featured real estate marketplace with a MERN backend. Map-based property search & filters (buy/rent/commercial), community & developer profile pages with reviews, off-plan/new project listings, and role-based accounts (home seekers, agents, admins) each with a tailored dashboard. Agents manage listings, leads, transactions and saved-search alerts; admins oversee the platform. Includes built-in tools: mortgage calculator, rent-vs-buy calculator, and commute estimator, plus saved favorites, market history, a blog for SEO, and secure auth with email verification & password reset.',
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
      name: 'Furniture Italia UK',
      slug: 'furniture-italia',
      category: 'Retail Showroom · Client Website',
      summary:
        'A showroom catalogue and enquiry site for an Italian-style furniture retailer with two London stores. No online checkout: every page drives shoppers to WhatsApp, a call, a store reservation or a visit.',
      problem:
        'Furniture Italia UK sells from two London showrooms, Wood Green and Lewisham, and wanted a site that shows off the range and turns browsers into store visits and enquiries rather than taking payments online.',
      highlights: [
        {
          title: 'Catalogue built for enquiries',
          text: 'Collections, category pages with colour, size and sort filters, and product pages with WhatsApp, call and reserve-in-store actions on every piece.',
        },
        {
          title: 'Reserve in store',
          text: 'A reservation form lets shoppers hold a piece at their chosen showroom and pick a visit date, with nothing to pay online.',
        },
        {
          title: 'Sale and showroom pages',
          text: 'A Black Friday offers page with was/now pricing and savings badges, plus store pages with addresses, opening hours, directions and click-to-call.',
        },
      ],
      icon: 'Monitor',
      description:
        'A showroom-style catalogue and enquiry website for Furniture Italia UK, an Italian-style furniture shop with two London stores (Wood Green and Lewisham). It does not take payments online: its job is to show off the range and get people to message on WhatsApp, call, reserve a piece or visit a store. Includes a video hero with seasonal sale banner, shop-by-room and shop-by-colour sections, collection and category pages with colour, size and sort filters, product pages with colour options, specifications and a reserve-in-store form, a sale page with was/now pricing, store pages with hours and directions, customer reviews, buying guides and a newsletter sign-up.',
      tags: [
        'Next.js',
        'React',
        'Tailwind CSS',
        'WhatsApp Integration',
        'Responsive Design',
        'SEO',
      ],
      link: 'https://furniture-woad-nine.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204503/furniture3_xp3qws.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204503/furniture1_cpcoza.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204502/furniture4_u2dpji.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1796204501/furniture2_q1qzds.png',
      ],
      videos: [
        'https://res.cloudinary.com/chat-app-work/video/upload/v1796146911/video-58830129-2ef473221d052fe15432c33b7a4a5caa_jawxig.mp4',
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
        'A modern, content-driven website for a luxury beauty & hair salon. A polished, fully responsive homepage showcase with an immersive 3D animated hero (floating orbs & mouse parallax), interactive 3D tilt service cards, animated stat counters, an auto-advancing testimonials carousel, an editorial gallery mosaic, and a light/dark luxury theme. Fully accessible and SEO-ready (sitemap, robots, JSON-LD), statically exported to deploy anywhere, 100% frontend with content powered by a single JSON file.',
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
        'A full-stack appointment booking platform for service businesses (clinics, salons, healthcare, freelancers). Real-time availability with zero double-bookings enforced at the database level, provider search/filter/sort by rating, price & specialty, ratings & reviews on completed appointments, a full admin dashboard (providers, services, schedules, blocked dates & calendar views), light/dark mode, and automated email confirmations.',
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
      name: 'Aurex Premium Watches',
      category: 'E-Commerce',
      icon: 'Monitor',
      description:
        'A premium e-commerce store built with Next.js and Supabase: a full storefront (catalog, cart, checkout, order tracking) plus an admin dashboard with sales analytics, product & order management, and role-based access.',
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
      link: 'https://e-commerce-sigma-lyart.vercel.app/',
      images: [
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967599/ecomefront_mecccw.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765967607/ecomefront2_nbj5ps.png',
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
        'A web-based inventory & point-of-sale system that gives small and medium businesses real-time visibility into stock, sales and operations: product & supplier management, low-stock alerts, purchase orders, and sales reports.',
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
      name: 'Sales Dashboard',
      category: 'SaaS Dashboard',
      icon: 'Monitor',
      description:
        'A real-time sales analytics dashboard: track revenue against targets, forecast scenarios and spot trends, segment customers by lifetime value, flag churn risks, and see which products drive growth, all in one clean, responsive interface.',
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
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298610/irchat_dg2wlr.png',
        'https://res.cloudinary.com/chat-app-work/image/upload/v1765298612/irchat4_zx1kch.png',
      ],
      videos: ['https://www.loom.com/embed/b7a1aa04bd1c4bc0b09c26a6c3d942fe'],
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
  ],
  /*
   * Real client reviews. Quotes are verbatim.
   *   Upwork: https://www.upwork.com/freelancers/atiqu3
   *   Fiverr: https://www.fiverr.com/atiq_ur_rehman6
   *
   * `badges` are the "Endorsed by client" skill tags Upwork shows on a job.
   * The first Upwork quote is truncated on the public profile behind a
   * "See more" link; open the full review and paste the complete text here.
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
      quote: 'Amazing like always, always a pleasure to work with.',
      name: 'jamesogunsanwo',
      role: 'United Kingdom',
      rating: 5,
      project: 'Ongoing collaboration',
      source: 'Fiverr',
      badges: [],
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
      "Share a few details and I'll reply with how I'd approach it, a rough timeline, and a ballpark cost, usually within a few hours. No obligation.",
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
     * Reviews submitted here are emailed to you for approval; they are NOT
     * published automatically. Publishing straight to the page would let
     * anyone post anything under your name.
     *
     * Reuses contact.formspreeId by default. To send reviews to a separate
     * Formspree form instead, put that form's ID here.
     */
    formspreeId: '',
    heading: 'Worked with me before?',
    description:
      'If we have worked together, a short review means a lot and helps the next client know what to expect. I read every one before it goes on the site.',
    ratingLabels: [
      'Poor',
      'Fair',
      'Good',
      'Great',
      'Excellent',
    ],
  },

} as const
