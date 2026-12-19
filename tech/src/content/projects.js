export const PROJECT_CATEGORIES = ['All', 'Dealership'];

export const PROJECTS = [
  {
    id: 'dealership-cms',
    featured: true,
    title: 'Car Dealership Management System & Website',
    subtitle: 'Admin Portal, Inventory, Documents, Invoices & Public Showroom',
    image: '/CMS.png',
    category: 'Dealership',
    client: 'Car dealership client',
    year: '2026',
    scope: 'Dealership Management System & Showroom',
    description:
      'A complete car dealership management system and public website built for a car rental and sales business — admin portal, inventory, customers, documents, invoices and live reporting.',
    detailedDescription: [
      'A full dealership operations system paired with a customer-facing public showroom. Buyers can browse available vehicle stock, check full specs, and send enquiries straight to the sales team.',
      'Behind the scenes, staff manage inventory, reservations, payment allocations, customer profiles, agent assignments, one-click invoices, and vehicle paperwork like titles and bills of sale.',
      'The operations dashboard keeps month-end numbers live — total sales value, net profit, active holds, and sales per agent.',
    ],
    features: [
      'Public showroom with live vehicle stock and buyer enquiries',
      'Vehicle inventory with purchase price, photos, specs, and status chips',
      'Customer records linked directly to every vehicle bought',
      'Document filing for titles, bills of sale, IDs, and registration papers',
      'One-click invoice generation and payment allocation tracking',
      'Team roles, agent assignments, and live sales reporting',
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Admin Portal', 'Showroom'],
    liveLink: '',
    githubUrl: '',
  },
  {
    id: 'yr-imports',
    title: 'YR Imports',
    subtitle: 'Luxury & Performance Car Importer Website',
    image: '/projects/yrimports.png',
    category: 'Dealership',
    client: 'YR Imports (Jamaica)',
    year: '2026',
    scope: 'Dealer Showroom Website',
    description:
      'A showroom website for a Jamaica-based luxury and performance car importer with certified JDM, Euro, and SUV listings and customs-clearance details.',
    detailedDescription: [
      'Built for a Jamaica-based luxury and performance car importer to showcase certified new and pre-owned JDM, Euro, and SUV stock.',
      'Buyers can filter vehicles by category, check Reserved and Available statuses, and read customs-clearance and import guidance.',
    ],
    features: [
      'Filterable showroom for JDM, Euro, and SUV inventory',
      'Clear status tags including Reserved and Available',
      'Vehicle details with year, mileage, and pricing',
      'Import and customs-clearance guidance for buyers',
    ],
    tags: ['React', 'Node.js', 'Tailwind CSS', 'Showroom'],
    liveLink: '',
    githubUrl: '',
  },
  {
    id: 'primass-japan',
    title: 'PRIMASS Japan',
    subtitle: 'Japanese Used-Car Export Portal',
    image: '/projects/primass japan.png',
    category: 'Dealership',
    client: 'PRIMASS Japan Co., Ltd.',
    year: '2026',
    scope: 'Export Stock Search & Portal',
    description:
      'A search-driven export website allowing international buyers to browse and filter Japan-sourced used vehicles and connect via WhatsApp.',
    detailedDescription: [
      'A modern export portal built for a Japanese used-car exporter, designed around fast vehicle browsing and international buyer enquiries.',
      'Buyers can filter by vehicle details, explore featured stock, access the customer portal, and send direct enquiries straight to the team.',
    ],
    features: [
      'Search-engine-driven vehicle stock filtering',
      'Featured imports hero showcase',
      'Dedicated customer portal and inquiry workflow',
      'Direct WhatsApp contact channel in the header',
    ],
    tags: ['React', 'Node.js', 'Tailwind CSS', 'Auto Export'],
    liveLink: '',
    githubUrl: '',
  },
];
