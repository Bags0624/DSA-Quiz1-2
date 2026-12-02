// Once you add food images to src/assets/, import them here and assign them to `image`:
// import tibokTibokImg from '../assets/tibok-tibok.jpg';
// import pampangoMochiImg from '../assets/mochi.jpg';
// import sapinSapinImg from '../assets/sapin-sapin.jpg';
// import pancitLuglugImg from '../assets/pancit-luglug.jpg';
// import fiestaBilaoImg from '../assets/bilao.jpg';
// import pastillasImg from '../assets/pastillas.jpg';

import tibokTibokImg from '../assets/Tiboktibok.jpg';
import pampangoMochiImg from '../assets/Mochi.jpg';
import sapinSapinImg from '../assets/sapin-sapin.jpg'

export const brandInfo = {
  name: "Susie's Cuisine",
  tagline: 'The Best in Pampango Kakanin Since 1972',
  foundedYear: 1972,
  headquarters: 'Hilda St., Nepo Mart Complex, Angeles City, Pampanga',
  phone: '(045) 322-4812',
  email: 'orders@susiescuisine.ph',
  aboutSummary:
    "Established in Angeles City in 1972, Susie's Cuisine is a Kapampangan culinary staple known for freshly steamed kakanin, savory pancit bilao platters, and classic Pampanga pasalubong.",
  missionText:
    'To serve authentic Kapampangan kakanin and native delicacies made fresh every day with traditional recipes and generous portions.',
};

export const companyHighlights = [
  {
    id: 'highlight-heritage',
    title: 'Kapampangan Heritage Since 1972',
    description:
      'A longtime favorite across Angeles City and Pampanga for family merienda, holidays, and celebrations.',
    badge: 'Est. 1972',
  },
  {
    id: 'highlight-kitchen',
    title: 'Daily Steamed Kakanin & Bilao',
    description:
      'Prepared in fresh batches with rich coconut cream, latik, and party bilao platters for groups.',
    badge: 'Fresh Batches',
  },
  {
    id: 'highlight-pasalubong',
    title: 'Pasalubong & Branch Pickup',
    description:
      'Convenient boxes and platters ready for pasalubong trips, gatherings, and branch inquiries.',
    badge: 'Pasalubong',
  },
];

export const menuItems = [
  {
    id: 'item-tibok-tibok',
    name: 'Tibok-Tibok',
    category: 'Kakanin',
    price: 185,
    servingSize: '1 Tub (8x5 in)',
    isBestseller: true,
    image: tibokTibokImg,
    description:
      'Rich, creamy milk pudding topped with golden toasted latik.',
  },
  {
    id: 'item-mochi',
    name: 'Pampango Mochi',
    category: 'Kakanin',
    price: 165,
    servingSize: 'Box of 12 pcs',
    isBestseller: true,
    image: pampangoMochiImg,
    description:
      'Soft glutinous rice treats paired with sweet filling and coconut sauce.',
  },
  {
    id: 'item-sapin-sapin',
    name: 'Espesyal Sapin-Sapin',
    category: 'Kakanin',
    price: 210,
    servingSize: '1 Box (10 slices)',
    isBestseller: true,
    image: sapinSapinImg,
    description:
      'Layered steamed rice cake finished with coconut and sweet latik.',
  },
  {
    id: 'item-pancit-luglug',
    name: 'Pancit Luglug Bilao',
    category: 'Pancit & Savories',
    price: 680,
    servingSize: 'Medium Bilao (8–10 pax)',
    isBestseller: true,
    image: null,
    description:
      'Thick noodles coated in savory sauce with chicharon, tinapa flakes, and egg.',
  },
  {
    id: 'item-assorted-bilao',
    name: 'Fiesta Kakanin Bilao',
    category: 'Fiesta Bilao',
    price: 850,
    servingSize: '16-inch Bilao (12–15 pax)',
    isBestseller: false,
    image: null,
    description:
      'Assorted kakanin platter ideal for birthdays, meetings, and fiestas.',
  },
  {
    id: 'item-pastillas',
    name: 'Milk Pastillas',
    category: 'Pasalubong',
    price: 150,
    servingSize: 'Pack of 20 pcs',
    isBestseller: false,
    image: null,
    description:
      'Sweet, soft milk candies packed for easy travel and pasalubong.',
  },
];

export const teamMembers = [
  {
    id: 'team-anicia',
    name: 'Anicia "Apung Aning" Ayson',
    role: 'Founding Figure (Est. 1972)',
    bio: "Founded the Pampanga kakanin business in 1972 that became known as Susie's Cuisine.",
  },
  {
    id: 'team-kitchen',
    name: 'Kakanin & Bilao Kitchen Team',
    role: 'Production & Quality (Sample Profile)',
    bio: 'Handles daily steaming, bilao assembly, and quality checks across batches.',
  },
  {
    id: 'team-orders',
    name: 'Branch & Pasalubong Team',
    role: 'Customer Service (Sample Profile)',
    bio: 'Assists customers with branch hours, pasalubong packs, and event inquiries.',
  },
];

export const storeBranches = [
  {
    id: 'branch-nepo',
    city: 'Angeles City (Main)',
    address: 'Hilda St., Nepo Mart Complex, Angeles City, Pampanga',
    hours: 'Daily: 7:00 AM – 7:00 PM',
    contactNumber: '(045) 322-4812',
    services: ['Dine-In', 'Takeout', 'Bilao Pre-Order'],
  },
  {
    id: 'branch-san-fernando',
    city: 'City of San Fernando',
    address: 'MacArthur Highway, Dolores, City of San Fernando, Pampanga',
    hours: 'Daily: 7:30 AM – 8:00 PM',
    contactNumber: '(045) 961-3304',
    services: ['Takeout', 'Pasalubong Counter', 'Pickup'],
  },
  {
    id: 'branch-dau',
    city: 'Mabalacat (Dau)',
    address: 'MacArthur Highway, Dau, Mabalacat City, Pampanga',
    hours: 'Daily: 6:30 AM – 7:30 PM',
    contactNumber: '(045) 892-1190',
    services: ['Express Pasalubong', 'Takeout'],
  },
];