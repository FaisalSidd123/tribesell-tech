import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const projectsData = [
  {
    id: 1,
    title: "The Lawyers",
    subtitle: "Top Law Firm in Pakistan",
    image: "/the_lawyers.png",
    description: "Top law firm platform in Pakistan handling company registration, NTN & sales tax registration, income tax filing, SECP compliance, and business licensing.",
    detailedDescription: [
      "The Lawyers is a premier legal services digital platform built for one of Pakistan's leading law firms. The platform streamlines legal consultations, corporate compliance, tax filing, and business registration processes for clients across the country.",
      "Built with React, Tailwind CSS, Framer Motion, and Lenis smooth scrolling, the website delivers a highly professional, interactive, and responsive user experience.",
      "Clients can easily navigate through legal services including company incorporation, NTN and Sales Tax registration, annual income tax return filing, SECP compliance, and regulatory business licensing with dedicated contact and consultation channels."
    ],
    features: [
      "Comprehensive corporate & tax legal service catalogue",
      "Company registration & SECP compliance guidance workflow",
      "NTN & Sales Tax registration & annual income tax filing portal",
      "Smooth scroll integration with Lenis & high-performance Framer Motion animations",
      "Interactive consultation request system & direct lawyer contact options",
      "Fully responsive mobile-first UI with modern aesthetic and smooth micro-interactions"
    ],
    tags: ["React", "Tailwind CSS", "Framer Motion", "Lenis", "LegalTech"],
    liveLink: "https://www.thelawyers.com.pk/",
    githubUrl: "https://github.com",
    category: "WEB",
    color: "#eab308",
    gradient: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
    sliceOffsets: [6, -5, 7, -4, 5],
    client: "The Lawyers Pakistan",
    year: "2026",
    scope: "LegalTech Web Platform & Motion UI",
    metrics: "> status: LIVE_NOW // compliance_inquiries: +250%"
  },
  {
    id: 2,
    title: "Pizza Arbish",
    subtitle: "100% Halal Gourmet Pizzeria & WhatsApp Ordering",
    image: "/pizza arbish.png",
    description: "Serves 100% Halal certified pizzas, stuffed seekh kabab crust, gourmet pastas in North Karachi. Fired fresh & delivered late until 3:00 AM with direct WhatsApp cart ordering.",
    detailedDescription: [
      "Pizza Arbish is an online food ordering platform built for a premier pizzeria in North Karachi, serving 100% Halal certified fresh-fired pizzas, signature stuffed seekh kabab crusts, and gourmet pastas with late-night delivery until 3:00 AM.",
      "The website is built using React, Tailwind CSS, Framer Motion, and smooth animations. It features interactive food menu categories, real-time item customizable cart management, and seamless instant WhatsApp order integration.",
      "When customers select their favorite pizzas and deals, the dynamic cart compiles the complete itemized order and directly connects them to the restaurant's WhatsApp message stream for instant fulfillment."
    ],
    features: [
      "Interactive food menu with dynamic category filtering (Pizzas, Crusts, Pastas, Deals)",
      "Smart reactive shopping cart holding selected items and customized options",
      "Direct WhatsApp cart integration - sends formatted order straight to restaurant WhatsApp",
      "Late night order tracking & operational hours showcase (delivered until 3:00 AM)",
      "Comprehensive About info, location maps, and instant contact channels",
      "Framer Motion micro-animations with responsive mobile-optimized UI"
    ],
    tags: ["React", "Tailwind CSS", "Framer Motion", "WhatsApp API", "E-commerce"],
    liveLink: "https://pizzaarbish.com/",
    githubUrl: "https://github.com",
    category: "APP",
    color: "#ff4757",
    gradient: "linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)",
    sliceOffsets: [-5, 7, -6, 8, -4],
    client: "Pizza Arbish North Karachi",
    year: "2026",
    scope: "Food Ordering Web App & WhatsApp Integration",
    metrics: "> status: LIVE_NOW // whatsapp_orders: 1k+/mo"
  },
  {
    id: 3,
    title: "QuranVision",
    subtitle: "Islamic Knowledge Platform",
    image: "/QuranVision.PNG",
    description: "A comprehensive digital platform bringing Islamic knowledge to users worldwide with modern technology and intuitive design.",
    detailedDescription: [
      "QuranVision is a feature-rich web application providing seamless access to Quranic verses with multiple translations, tafsir (exegesis), and audio recitations. The platform includes an extensive Hadith library with detailed explanations and scholarly commentary.",
      "The application implements role-based authentication with Google Sign-In, allowing users to save their favorite verses and hadiths to personalized collections. Registered users gain access to premium features including an integrated e-commerce system for purchasing Islamic books and subscription plans.",
      "The admin dashboard provides comprehensive analytics on user activity, purchases, and content engagement, enabling administrators to manage content, plans, and user accounts efficiently."
    ],
    features: [
      "Complete Quran with 10+ translations and tafsir sources",
      "Hadith collection from Sahih Bukhari, Muslim and other authentic books",
      "Audio recitations by multiple Qaris with synchronized highlighting",
      "User collections with tagging and categorization",
      "E-commerce system for books and subscription plans",
      "Google authentication with role-based access control",
      "Admin dashboard with user analytics and content management",
      "Responsive design with mobile-first approach"
    ],
    tags: ["React", "Next.js", "Firebase", "E-commerce"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "APP",
    color: "#5227ff",
    gradient: "linear-gradient(135deg, #5227ff 0%, #bd00ff 100%)",
    sliceOffsets: [8, -6, 7, -5, 4],
    client: "QuranVision Team",
    year: "2026",
    scope: "Full-Stack Web App Development",
    metrics: "> active_users: 5k+ // collections_created: 12k+"
  },
  {
    id: 4,
    title: "DreamFragrance",
    subtitle: "E-commerce Perfume Store",
    image: "/DreamFragrance.jpg",
    description: "An elegant e-commerce platform for perfumes with smooth animations, modern design, admin portal, and all essential online shopping features.",
    detailedDescription: [
      "DreamFragrance is a visually captivating perfume e-commerce website designed with a focus on luxury aesthetics and a delightful user experience. The homepage features engaging animations, smooth transitions, and an intuitive navigation flow to immerse visitors in the shopping experience.",
      "The platform provides a full-fledged e-commerce system with product listings, detailed product pages, user profiles, shopping cart, and order history. Customers can securely sign up, log in via Firebase authentication, and manage their accounts effortlessly.",
      "An admin portal is integrated for managing products and orders. Admins can oversee available perfumes, track inventory, and process customer orders efficiently, ensuring smooth store operations.",
      "PostgreSQL is used for structured product, order, and user data management, while Firebase ensures seamless and secure authentication."
    ],
    features: [
      "Visually stunning homepage with exciting animations and smooth transitions",
      "Store component showcasing perfumes with filtering and sorting options",
      "Detailed product pages with descriptions, images, and reviews",
      "Shopping cart, secure checkout, and order management",
      "Firebase authentication with secure sign-in and sign-up",
      "PostgreSQL database for products, users, and orders",
      "Deal page highlighting promotions and exclusive offers",
      "Admin portal for managing products and orders",
      "Fully responsive, optimized for mobile devices"
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Firebase", "E-commerce", "Animations", "Admin Portal"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "WEB",
    color: "#00ff9d",
    gradient: "linear-gradient(135deg, #00ff9d 0%, #00f3ff 100%)",
    sliceOffsets: [-6, 8, -4, 6, -5],
    client: "DreamFragrance Ltd",
    year: "2025",
    scope: "E-Commerce & DB Administration",
    metrics: "> online_sales: +140% // cart_conversion: 4.8%"
  },
  {
    id: 5,
    title: "SoleHub",
    subtitle: "E-commerce Shoes Store",
    image: "/SoleHub.jpg",
    description: "A stylish e-commerce platform for shoes with a modern interface, smooth shopping experience, and essential online store features.",
    detailedDescription: [
      "SoleHub is a sleek and modern e-commerce website dedicated to footwear, built with a focus on performance, responsiveness, and an engaging user experience. The homepage highlights trending shoes and collections with visually appealing layouts and smooth transitions.",
      "The platform includes all core e-commerce features: product listings, detailed product pages with images and specifications, a shopping cart, secure checkout, and order tracking. Customers can create accounts, manage their profiles, and access order history easily.",
      "PostgreSQL is used as the database for managing products, user accounts, and orders, ensuring reliability and scalability."
    ],
    features: [
      "Modern and responsive homepage highlighting trending shoe collections",
      "Store component showcasing shoes with filtering and sorting options",
      "Detailed product pages with specifications, multiple images, and reviews",
      "Shopping cart, secure checkout, and order tracking",
      "User profile with order history and account details",
      "PostgreSQL database for structured product, user, and order data"
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "E-commerce"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "WEB",
    color: "#00f3ff",
    gradient: "linear-gradient(135deg, #00f3ff 0%, #5227ff 100%)",
    sliceOffsets: [-8, 7, -6, 8, -5],
    client: "SoleHub Retail",
    year: "2025",
    scope: "Frontend & REST APIs development",
    metrics: "> response_time: 45ms // cart_abandonment: -15%"
  },
  {
    id: 6,
    title: "Anonymous",
    subtitle: "Anonymous Messaging Platform",
    image: "/Anonymous.png",
    description: "A full-stack anonymous messaging platform where users receive messages through a unique shareable link with AI-powered message suggestions.",
    detailedDescription: [
      "AnonMsg is a full-stack anonymous messaging web application built with Next.js and MongoDB, where users can receive anonymous messages through a unique personalized shareable link. The platform focuses on privacy, security, and an engaging user experience.",
      "The authentication system is built using NextAuth.js with JWT-based signup and login, ensuring secure access to user accounts. Zod is used for robust input validation throughout the application, while Resend handles email services for account verification.",
      "The user dashboard allows users to view all received anonymous messages, toggle whether they want to accept new messages, and easily share their unique message link. AI-powered message suggestions are integrated using NVIDIA NIM (LLaMA 3.1), providing dynamic question prompts."
    ],
    features: [
      "Unique shareable link for each user to receive anonymous messages",
      "AI-powered message suggestions using NVIDIA NIM (LLaMA 3.1)",
      "JWT-based secure authentication using NextAuth.js",
      "Input validation with Zod for reliable data handling",
      "Email verification and notifications via Resend",
      "User dashboard to manage and view anonymous messages",
      "Toggle to enable or disable incoming message acceptance"
    ],
    tags: ["Next.js", "MongoDB", "NextAuth.js", "Zod", "Resend", "NVIDIA NIM", "Tailwind CSS"],
    liveLink: "#",
    githubUrl: "https://github.com/FaisalSidd123/Anonymous",
    category: "APP",
    color: "#6366f1",
    gradient: "linear-gradient(135deg, #6366f1 0%, #5227ff 100%)",
    sliceOffsets: [8, -7, 6, -6, 5],
    client: "Anon Network Group",
    year: "2026",
    scope: "NextJS 14 App Router & JWT Security",
    metrics: "> anonymous_messages: 50k+ // nim_ai_latency: 90ms"
  },
  {
    id: 7,
    title: "Opti-Manage",
    subtitle: "Brand Management Platform",
    image: "/OptiManage.PNG",
    description: "A professional brand website showcasing digital marketing and influencer management services.",
    detailedDescription: [
      "Opti-Manage is a sleek, modern brand website designed to showcase the company's expertise in influencer management, sports marketing, and digital brand strategy. The platform highlights the company's services, values, and success stories through an engaging user interface.",
      "The website features a clean, performance-optimized design with smooth animations and responsive layouts. Key sections include service offerings, client testimonials, case studies, and a contact management system for lead generation."
    ],
    features: [
      "Service showcase with interactive elements",
      "Company values and mission presentation",
      "Responsive design with mobile optimization",
      "Contact form with automated responses",
      "Performance-optimized assets and loading",
      "SEO-optimized content structure"
    ],
    tags: ["React", "UI/UX", "Responsive Design"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "DESIGN",
    color: "#7cff67",
    gradient: "linear-gradient(135deg, #7cff67 0%, #10b981 100%)",
    sliceOffsets: [-8, 6, -5, 8, -4],
    client: "OptiManage Corp",
    year: "2025",
    scope: "Design System & Frontend Development",
    metrics: "> brand_presence: 100% // load_speed: 0.6s"
  },
  {
    id: 8,
    title: "MYP (Manage Your Priorities)",
    subtitle: "Contact & Client Management System",
    image: "/MYP.png",
    description: "A full-stack contact & client management system featuring an AI-based contact parser using LLaMA 3.1.",
    detailedDescription: [
      "MYP is a full-stack contact & client management system built using Next.js, Supabase, and Tailwind CSS. The application implements secure JWT-based authentication and role-based access for robust operations.",
      "It incorporates an advanced AI-based contact parser using LLaMA 3.1 (meta/llama-3.1-8b-instruct) to translate unstructured text records into cleanly formatted database values.",
      "Developed with a feature-rich workspace dashboard containing contact tracking, visual Kanban task management, appointment scheduling, and real-time WebSocket notifications."
    ],
    features: [
      "AI-based contact parsing using LLaMA 3.1 models",
      "Full-stack client management dashboard with task logs",
      "Visual Kanban workflow board for tracking projects",
      "Secure JWT-based authentication and role-based access",
      "Real-time notifications and task scheduling"
    ],
    tags: ["Next.js", "Supabase", "LLaMA 3.1", "CRM", "Kanban"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "APP",
    color: "#ff007f",
    gradient: "linear-gradient(135deg, #ff007f 0%, #bd00ff 100%)",
    sliceOffsets: [-5, 8, -6, 7, -4],
    client: "Priority Labs",
    year: "2026",
    scope: "AI Integrations & Full-Stack Development",
    metrics: "> ai_parser_accuracy: 98% // db_latency: 8ms"
  },
  {
    id: 9,
    title: "UrbanEdge",
    subtitle: "Editorial Real Estate Showcase",
    image: "/Urban Edge.png",
    description: "A premium real estate showcase website highlighting luxury property galleries, agency services, team profiles, and smooth motion layouts.",
    detailedDescription: [
      "UrbanEdge is an editorial real estate web portal designed to showcase high-end architecture and luxury properties with high-contrast visual design and smooth motion.",
      "The platform features core agency showcase sections including curated property image galleries, company services, dedicated team profiles, client testimonials, and interactive contact channels."
    ],
    features: [
      "Elite property listings showcase with high-res galleries",
      "Corporate services & architectural offerings overview",
      "Dedicated agency team & leadership profiles",
      "Interactive contact inquiry forms & company info",
      "Smooth scroll integration with Lenis scrolling & GSAP animations"
    ],
    tags: ["React", "Tailwind CSS", "Lenis", "GSAP", "Framer Motion"],
    liveLink: "#",
    githubUrl: "https://github.com/FaisalSidd123/Real_State",
    category: "WEB",
    color: "#ec4899",
    gradient: "linear-gradient(135deg, #ec4899 0%, #ff007f 100%)",
    sliceOffsets: [-7, 8, -5, 6, -4],
    client: "UrbanEdge Properties",
    year: "2026",
    scope: "Lenis Smooth Motion & Tailwind Layouts",
    metrics: "> property_views: +310% // scroll_smoothness: 60fps"
  },
  {
    id: 10,
    title: "AutoVault – Car Inventory System",
    subtitle: "Dealership Operations & Public Portal",
    image: "/CMS.png",
    description: "A comprehensive car inventory management system featuring a public vehicle showroom and customer portal alongside a full-featured Dealership Operations Dashboard.",
    detailedDescription: [
      "AutoVault combines a customer-facing public showcase website with a powerful Dealership Operations Admin Dashboard. The public site enables clients to browse available vehicle stock, inspect detailed specs, read customer reviews, and submit inquiries.",
      "The admin portal provides dealership administrators with comprehensive operational tools: adding and managing car inventory, tracking purchases and reservations, handling payment allocations & escrow settlements, managing client records, assigning dedicated sales agents to clients, generating invoices for reservations, and storing car-related legal & registration documentation.",
      "Features a real-time Dealership Operations Dashboard with key business metrics including total sales value, dealer net profit, active holds, agent performance leaderboards, and a unified platform activity feed."
    ],
    features: [
      "Public Showroom: Browse vehicle inventory, view specs & customer reviews, submit inquiries",
      "Inventory Management: Add, update, and manage vehicle stock listings with photos & specs",
      "Purchases & Reservations: Track vehicle holds, purchase requests, and booking statuses",
      "Payment Allocations: Handle, record, and store payment allocations & escrow settlements",
      "Client & Agent Management: Manage client profiles and assign sales agents to clients",
      "Invoice Generator: Automated invoice generation for vehicle holds & completed reservations",
      "Document Management: Upload, store, and manage car-related documents & titles",
      "Operations Dashboard: Net profit figures, active holds counter, agent leaderboards, and activity feeds"
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Dashboard", "Admin Portal", "Financial Tracking"],
    liveLink: "#",
    githubUrl: "https://github.com",
    category: "APP",
    color: "#38bdf8",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)",
    sliceOffsets: [7, -4, 6, -7, 5],
    client: "Automotive Dealership Network",
    year: "2026",
    scope: "Full-Stack Dealership CMS & Showroom",
    metrics: "> inventory_managed: 500+ // deal_throughput: +185%"
  },
  {
    id: 11,
    title: "Simon Game",
    subtitle: "Classic Memory Challenge",
    image: "/Simon Game.png",
    description: "An interactive browser-based version of the classic Simon memory game. Players must repeat increasingly complex sequences of colors and sounds.",
    detailedDescription: [
      "Simon Game is a sleek, browser-native memory challenge utilizing semantic HTML elements, custom CSS variables, and raw JavaScript DOM event loops.",
      "Features interactive keypress listeners, synthesised retro sound effects, score tracking, and automated failure checking."
    ],
    features: [
      "Automated pattern sequence generation",
      "Synchronized color flashing and synthesized sound plays",
      "Best score local persistence tracking",
      "Strict pattern repetition validator"
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
    liveLink: "https://github.com/FaisalSidd123/Simon-Game",
    githubUrl: "https://github.com/FaisalSidd123/Simon-Game",
    category: "DESIGN",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff007f 100%)",
    sliceOffsets: [-6, 7, -5, 6, -4],
    client: "Simon Memory Games",
    year: "2024",
    scope: "Audio Synthesis & Memory Game Mechanics",
    metrics: "> user_engagement: 15m avg // audio_sync: 100%"
  }
];

// Reusable image component with elegant fallback
function ProjectMedia({ src, alt, gradient, color, className = '' }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const safeSrc = src ? encodeURI(src) : '';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#18181b] ${className}`}>
      {!hasError && safeSrc ? (
        <img
          src={safeSrc}
          alt={alt}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center select-none group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          draggable="false"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative select-none"
          style={{ background: gradient || 'linear-gradient(135deg, #18181b 0%, #09090b 100%)' }}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base mb-2 shadow-lg backdrop-blur-md border border-white/20 relative z-10"
            style={{
              backgroundColor: color ? `${color}28` : 'rgba(255,255,255,0.1)',
              color: color || '#ffffff',
            }}
          >
            {alt ? alt.slice(0, 2).toUpperCase() : 'PR'}
          </div>
          <span className="font-display font-semibold text-white/90 text-sm line-clamp-1 relative z-10">
            {alt}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 mt-1 relative z-10">
            Project Showcase
          </span>
        </div>
      )}
    </div>
  );
}

// Shared animation constants
const ease = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.15 };

const CATEGORIES = ['ALL', 'WEB', 'APP', 'DESIGN'];

export default function Portfolio() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (selectedId !== null) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const handleEscape = (e) => {
        if (e.key === 'Escape') setSelectedId(null);
      };
      window.addEventListener('keydown', handleEscape);
      return () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        window.removeEventListener('keydown', handleEscape);
      };
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }, [selectedId]);

  const selectedProject = projectsData.find((p) => p.id === selectedId);

  const filteredProjects =
    activeCategory === 'ALL'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="pt-24 pb-20 md:pt-32 md:pb-24 bg-[#0F0F10] relative z-10 overflow-hidden">
      {/* Ambient glowing wash shape */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* --- HEADING & SUBHEADING --- */}
        <div className="flex flex-col items-center mb-10 md:mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-brand-red tracking-wide uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Curated Portfolio
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight"
          >
            Our Project Showcase.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="mt-4 text-neutral-400 text-sm md:text-base max-w-2xl"
          >
            Explore our enterprise web platforms, scalable applications, and refined brand experiences built with cutting-edge engineering.
          </motion.p>
        </div>

        {/* --- CATEGORY FILTER TABS --- */}
        <div className="flex justify-center mb-10 md:mb-14">
          <div className="inline-flex items-center p-1 rounded-full bg-[#161618] border border-white/10">
            {CATEGORIES.map((category) => {
              const count =
                category === 'ALL'
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterPill"
                      className="absolute inset-0 bg-brand-red rounded-full shadow-[0_0_15px_rgba(225,77,69,0.35)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {category}
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? 'bg-black/30 text-white'
                          : 'bg-white/10 text-neutral-400'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* --- GRID LAYOUT --- */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              const hasLive = project.liveLink && project.liveLink !== '#';
              const hasRepo =
                project.githubUrl &&
                project.githubUrl !== '#' &&
                project.githubUrl !== 'https://github.com';

              return (
                <motion.div
                  key={project.id}
                  layoutId={isReducedMotion ? undefined : `card-${project.id}`}
                  onClick={() => setSelectedId(project.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={viewport}
                  transition={{ duration: 0.5, ease, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer bg-[#161618] border border-white/5 rounded-2xl overflow-hidden hover:border-brand-red/30 hover:shadow-[0_20px_50px_rgba(225,77,69,0.08)] transition-all duration-300 flex flex-col h-full relative"
                >
                  {/* Image Container with Zoom effect & Fallback */}
                  <div className="w-full aspect-[16/10] overflow-hidden bg-neutral-900 relative">
                    <ProjectMedia
                      src={project.image}
                      alt={project.title}
                      gradient={project.gradient}
                      color={project.color}
                    />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 bg-[#161618]/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-neutral-200 uppercase tracking-wider flex items-center gap-1.5 shadow-md z-10">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: project.color || '#e14d45' }}
                      />
                      {project.category}
                    </div>

                    {/* Quick Link Icons (Live & Github) */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                      {hasLive && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Visit Live Site"
                          className="bg-[#161618]/90 backdrop-blur-md border border-white/10 p-2 rounded-full text-neutral-300 hover:text-white hover:border-white/30 hover:scale-105 transition-all shadow-md"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {hasRepo && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="View Repository"
                          className="bg-[#161618]/90 backdrop-blur-md border border-white/10 p-2 rounded-full text-neutral-300 hover:text-white hover:border-white/30 hover:scale-105 transition-all shadow-md"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {/* Hover Overlay "View Project" */}
                    <div className="absolute inset-0 bg-[#0F0F10]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 pointer-events-none hidden sm:flex">
                      <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 bg-brand-red text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-xl">
                        View Details <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Details Content */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-lg sm:text-xl font-display font-semibold text-white mb-1 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="text-xs text-brand-red/90 font-medium mb-3 line-clamp-1">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-5 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Technologies Pills */}
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium text-neutral-300 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-[10px] font-medium text-neutral-500 bg-white/5 border border-white/5 px-2 py-1 rounded-md">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* --- MODAL OVERLAY --- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-5 md:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              layoutId={isReducedMotion ? undefined : `card-${selectedProject.id}`}
              initial={isReducedMotion ? { opacity: 0, scale: 0.95, y: 20 } : undefined}
              animate={isReducedMotion ? { opacity: 1, scale: 1, y: 0 } : undefined}
              exit={isReducedMotion ? { opacity: 0, scale: 0.95, y: 20 } : undefined}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="w-full max-w-3xl max-h-[90vh] bg-[#121214] border border-white/10 rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col relative z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 md:w-10 md:h-10 bg-black/60 hover:bg-brand-red backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white transition-all duration-200 cursor-pointer shadow-lg hover:scale-105"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              {/* Scrollable Modal Content */}
              <div
                className="flex-1 overflow-y-auto flex flex-col w-full custom-scrollbar"
                data-lenis-prevent="true"
              >
                {/* Hero Media Section */}
                <div className="w-full h-[200px] sm:h-[240px] md:h-[270px] shrink-0 relative bg-neutral-900">
                  <ProjectMedia
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    gradient={selectedProject.gradient}
                    color={selectedProject.color}
                  />

                  {/* Gradient Overlay linking media to modal background */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/40 to-transparent" />

                  {/* Category Chip */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-brand-navy/90 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-neutral-200 uppercase tracking-wider shadow-lg flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: selectedProject.color || '#e14d45' }}
                    />
                    {selectedProject.category}
                  </div>
                </div>

                {/* Modal Body */}
                <div className="px-6 py-6 sm:px-8 sm:py-8 flex flex-col flex-1 shrink-0 relative z-10">
                  {/* Title & Subtitle */}
                  <div className="mb-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-white leading-tight">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.subtitle && (
                      <p className="text-sm sm:text-base text-brand-red font-medium mt-1">
                        {selectedProject.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Metadata Info Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 mb-6 text-xs">
                    {selectedProject.client && (
                      <div>
                        <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-wider mb-0.5">
                          Client
                        </span>
                        <span className="text-white font-medium truncate block">
                          {selectedProject.client}
                        </span>
                      </div>
                    )}
                    {selectedProject.year && (
                      <div>
                        <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-wider mb-0.5">
                          Year
                        </span>
                        <span className="text-white font-medium">
                          {selectedProject.year}
                        </span>
                      </div>
                    )}
                    {selectedProject.category && (
                      <div>
                        <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-wider mb-0.5">
                          Category
                        </span>
                        <span className="text-white font-medium">
                          {selectedProject.category}
                        </span>
                      </div>
                    )}
                    {selectedProject.scope && (
                      <div>
                        <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-wider mb-0.5">
                          Scope
                        </span>
                        <span className="text-white font-medium truncate block" title={selectedProject.scope}>
                          {selectedProject.scope}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Metrics Badge */}
                  {selectedProject.metrics && (
                    <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-neutral-300 mb-6">
                      <span className="text-emerald-400 font-bold">❯</span>
                      <span className="truncate">{selectedProject.metrics}</span>
                    </div>
                  )}

                  {/* Detailed Description */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      About The Project
                    </h4>
                    <div className="space-y-3">
                      {(Array.isArray(selectedProject.detailedDescription)
                        ? selectedProject.detailedDescription
                        : [selectedProject.description]
                      ).map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-neutral-300 text-sm md:text-base leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  {selectedProject.features && selectedProject.features.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                        Key Features & Capabilities
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-neutral-300">
                        {selectedProject.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded-xl"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                            <span className="leading-snug">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Used */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      Tech Stack & Ecosystem
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-brand-red bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions / CTA Links */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap sm:flex-nowrap gap-3 mt-auto">
                    {selectedProject.liveLink && selectedProject.liveLink !== '#' ? (
                      <a
                        href={selectedProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-red hover:bg-brand-red/90 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(225,77,69,0.3)] hover:scale-[1.01]"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Visit Live Platform
                      </a>
                    ) : (
                      <div className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 text-neutral-400 text-xs sm:text-sm font-semibold rounded-xl select-none">
                        <span>Client Infrastructure Demo</span>
                      </div>
                    )}

                    {selectedProject.githubUrl &&
                      selectedProject.githubUrl !== '#' &&
                      selectedProject.githubUrl !== 'https://github.com' && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 hover:scale-[1.01]"
                        >
                          <GithubIcon className="w-4 h-4" />
                          View Source Code
                        </a>
                      )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
