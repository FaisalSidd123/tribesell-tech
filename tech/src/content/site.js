export const SITE = {
  name: 'TribeSell Tech',
  domain: 'tribesell.tech',
  url: 'https://tribesell.tech',
  tagline: 'Your Dealership. Simplified.',
  description: 'Dealership systems, websites, apps and brands.',
  office: 'Rehman Tower, Gulistan-e-Johar, Karachi',
  serviceArea: 'Serving dealerships in Jamaica, the Caribbean and the US.',
  // Update these with the official TribeSell Tech WhatsApp number & email before launch
  whatsappNumber: '923120009405',
  whatsappDisplay: '+92 312 0009405',
  whatsappPrefill: "Hi TribeSell Tech, I'd like to book a free dealership system demo.",
  email: 'hello@tribesell.tech',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61593640746038',
    instagram: 'https://www.instagram.com/tribeselltech/',
  },
  emailjs: {
    serviceId: 'service_99g557c',
    templateId: 'template_x9qjank',
    publicKey: 'KjG_-tf52_1Njgm8c',
  },
};

export const getWhatsAppUrl = (customMessage) => {
  const msg = encodeURIComponent(customMessage || SITE.whatsappPrefill);
  return `https://wa.me/${SITE.whatsappNumber}?text=${msg}`;
};

export const NAV_LINKS = [
  { label: 'Dealership System', href: '#system' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];
