import type { CaseStudy, DeliveryEstimate, PackSize, Product } from '../types/store';
import dishwashingImg from '../assets/images/boniclean_dishwashing_1798387350930.jpg';
import pineGelImg from '../assets/images/boniclean_pine_gel_1798387351887.jpg';
import bleachImg from '../assets/images/boniclean_bleach_1798387351964.jpg';
import multipurposeImg from '../assets/images/boniclean_multipurpose_1798387352346.jpg';

export const FREE_DELIVERY_THRESHOLD = 650;
export const WHATSAPP_NUMBER = '27823076510';
export const PHONE_DISPLAY = '082 307 6510';
export const EMAIL_ADDRESS = 'info@bwglgroup.co.za';

export const PACK_SIZES: PackSize[] = ['750ml', '1L', '5L'];

export const PRODUCTS: Product[] = [
  {
    id: 'dishwashing',
    brand: 'BoniClean by BWGL Group',
    name: 'Eco Dishwashing Liquid',
    shortDesc: 'High-foaming botanical grease-cutter formulated to rinse spotless while staying gentle on hands.',
    category: 'Kitchen Hygiene',
    scent: 'Fresh Eucalyptus',
    dilutionRatio: '15ml per 5L warm sink water',
    restockDays: 30,
    ecoHighlights: ['Biodegradable surfactants', 'Phosphate-free formula', 'Recyclable 5L refill jug'],
    useCases: ['kitchens', 'dishes', 'grease', 'hospitality', 'canteens'],
    image: dishwashingImg,
    imageAlt: 'BoniClean by BWGL Group Eco Dishwashing Liquid 5L refill and 750ml bottle',
    variants: {
      '750ml': {
        size: '750ml',
        litres: 0.75,
        price: 42,
        savingsNote: 'Standard 750ml (R56/L)',
      },
      '1L': {
        size: '1L',
        litres: 1,
        price: 50,
        savingsNote: 'R50/L · Save 11% vs 750ml',
        discountPct: 11,
      },
      '5L': {
        size: '5L',
        litres: 5,
        price: 169,
        savingsNote: 'Save 32% per litre on 5L',
        discountPct: 32,
      },
    },
  },
  {
    id: 'pine-gel',
    brand: 'BoniClean by BWGL Group',
    name: 'Concentrated Pine Gel',
    shortDesc: 'Heavy-duty natural pine oil gel that degreases floors, workshops, and ablution surfaces with lasting freshness.',
    category: 'Floor & Heavy Duty',
    scent: 'Natural Pine Oil',
    dilutionRatio: '25g per 5L mop bucket water',
    restockDays: 30,
    ecoHighlights: ['Derived from pine oil', 'Low-residue floor finish', 'High-yield thick gel'],
    useCases: ['floors', 'degreaser', 'bathrooms', 'workshops', 'tiles', 'mopping'],
    image: pineGelImg,
    imageAlt: 'BoniClean by BWGL Group Concentrated Pine Gel 5L bucket and 1L jar',
    variants: {
      '750ml': {
        size: '750ml',
        litres: 0.75,
        price: 48,
        savingsNote: 'Standard 750ml (R64/L)',
      },
      '1L': {
        size: '1L',
        litres: 1,
        price: 58,
        savingsNote: 'R58/L · Save 9% vs 750ml',
        discountPct: 9,
      },
      '5L': {
        size: '5L',
        litres: 5,
        price: 199,
        savingsNote: 'Save 30% per litre on 5L',
        discountPct: 30,
      },
    },
  },
  {
    id: 'bleach',
    brand: 'BoniClean by BWGL Group',
    name: 'Active Hygiene Bleach',
    shortDesc: 'Balanced commercial-grade sanitising bleach for washrooms, laundry whitening, and high-touch disinfection.',
    category: 'Disinfection',
    scent: 'Clean Botanical Fresh',
    dilutionRatio: '50ml per 5L cold water for mopping',
    restockDays: 30,
    ecoHighlights: ['Stabilised active formula', 'Low-fume dilution profile', 'Commercial bulk ready'],
    useCases: ['disinfectant', 'bleach', 'washrooms', 'laundry', 'whitening', 'sanitise'],
    image: bleachImg,
    imageAlt: 'BoniClean by BWGL Group Active Hygiene Eco Bleach 5L container and 1L spray bottle',
    variants: {
      '750ml': {
        size: '750ml',
        litres: 0.75,
        price: 36,
        savingsNote: 'Standard 750ml (R48/L)',
      },
      '1L': {
        size: '1L',
        litres: 1,
        price: 44,
        savingsNote: 'R44/L · Save 8% vs 750ml',
        discountPct: 8,
      },
      '5L': {
        size: '5L',
        litres: 5,
        price: 145,
        savingsNote: 'Save 34% per litre on 5L',
        discountPct: 34,
      },
    },
  },
  {
    id: 'multipurpose',
    brand: 'BoniClean by BWGL Group',
    name: 'Multi-Purpose Cleaner',
    shortDesc: 'Streak-free everyday surface concentrate for desks, countertops, reception areas, and glass-safe wipe-downs.',
    category: 'All-Surface Care',
    scent: 'Citrus Mint',
    dilutionRatio: '1:10 refill ratio for 500ml spray bottles',
    restockDays: 30,
    ecoHighlights: ['Non-toxic surface safe', 'Zero harsh chemical fumes', 'Refills 10 spray bottles per litre'],
    useCases: ['desks', 'surfaces', 'office', 'glass', 'counters', 'spray', 'daily'],
    image: multipurposeImg,
    imageAlt: 'BoniClean by BWGL Group Multi-Purpose Cleaner 5L bulk refill and trigger spray bottle',
    variants: {
      '750ml': {
        size: '750ml',
        litres: 0.75,
        price: 45,
        savingsNote: 'Standard 750ml (R60/L)',
      },
      '1L': {
        size: '1L',
        litres: 1,
        price: 54,
        savingsNote: 'R54/L · Save 10% vs 750ml',
        discountPct: 10,
      },
      '5L': {
        size: '5L',
        litres: 5,
        price: 185,
        savingsNote: 'Save 31% per litre on 5L',
        discountPct: 31,
      },
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sandton',
    name: 'Sandton Corporate Park',
    sector: 'Office',
    quote:
      '“Switching 14 floors to BoniClean 5L concentrates and scheduled hygiene replenishment cut our monthly consumable spend by 28%.”',
    metric: '28% monthly consumable savings across 14 floors',
  },
  {
    id: 'vaal-lodge',
    name: 'Vaal River Boutique Lodge',
    sector: 'Hospitality',
    quote:
      '“Zero harsh chemical odour for guests, and PAXI bulk restocks arrive right on schedule every month.”',
    metric: 'Scheduled monthly PAXI bulk replenishment',
  },
  {
    id: 'lerato',
    name: 'Lerato K. — Heidelberg',
    sector: 'Household',
    quote:
      '“Started with the R750 distributor pack for my neighbourhood—reordered twice already because the 5L Pine Gel sells itself.”',
    metric: '2 repeat distributor reorders completed',
  },
];

export const DISTRIBUTOR_PACK_ITEMS = [
  { name: 'Eco Dishwashing Liquid (5L + 750ml)', wholesaleValue: 'R211 retail value', units: '2 units' },
  { name: 'Concentrated Pine Gel (5L + 1L)', wholesaleValue: 'R257 retail value', units: '2 units' },
  { name: 'Active Hygiene Bleach (5L + 1L)', wholesaleValue: 'R189 retail value', units: '2 units' },
  { name: 'Multi-Purpose Cleaner (5L + Spray)', wholesaleValue: 'R230 retail value', units: '2 units' },
  { name: 'Printed Price Sheet & WhatsApp Order Card', wholesaleValue: 'Included free', units: '1 kit' },
];

export const PAYMENT_METHODS = ['Visa', 'Mastercard', 'Instant EFT', 'Ozow', 'PayFast'];

export function estimateDelivery(rawCode: string): DeliveryEstimate | null {
  const cleaned = rawCode.replace(/\D/g, '').slice(0, 4);
  if (cleaned.length !== 4) return null;
  const num = parseInt(cleaned, 10);

  if (num >= 1400 && num <= 2199) {
    return {
      postalCode: cleaned,
      region: 'Gauteng (Heidelberg / JHB / Ekurhuleni)',
      paxiPrice: 59.95,
      paxiDays: '3–5d',
      courierPrice: 95.0,
      courierDays: '1–2d',
      nearestPepHub: 'PEP Stores Heidelberg / Greater JHB Hub',
    };
  }
  if (num >= 1 && num <= 299) {
    return {
      postalCode: cleaned,
      region: 'Gauteng (Tshwane / Pretoria)',
      paxiPrice: 59.95,
      paxiDays: '3–5d',
      courierPrice: 95.0,
      courierDays: '1–2d',
      nearestPepHub: 'PEP Stores Tshwane Central',
    };
  }
  if (num >= 7000 && num <= 8099) {
    return {
      postalCode: cleaned,
      region: 'Western Cape',
      paxiPrice: 59.95,
      paxiDays: '4–6d',
      courierPrice: 125.0,
      courierDays: '2–3d',
      nearestPepHub: 'PEP Stores Cape Town & Winelands',
    };
  }
  if (num >= 3000 && num <= 4799) {
    return {
      postalCode: cleaned,
      region: 'KwaZulu-Natal',
      paxiPrice: 59.95,
      paxiDays: '4–6d',
      courierPrice: 115.0,
      courierDays: '2–3d',
      nearestPepHub: 'PEP Stores Durban & Midlands',
    };
  }
  if (num >= 9300 && num <= 9999) {
    return {
      postalCode: cleaned,
      region: 'Free State',
      paxiPrice: 59.95,
      paxiDays: '4–6d',
      courierPrice: 110.0,
      courierDays: '2–3d',
      nearestPepHub: 'PEP Stores Bloemfontein / Welkom',
    };
  }
  if (num >= 5000 && num <= 6999) {
    return {
      postalCode: cleaned,
      region: 'Eastern Cape',
      paxiPrice: 59.95,
      paxiDays: '5–7d',
      courierPrice: 129.0,
      courierDays: '2–4d',
      nearestPepHub: 'PEP Stores Gqeberha / East London',
    };
  }
  return {
    postalCode: cleaned,
    region: 'South Africa Regional Centre',
    paxiPrice: 59.95,
    paxiDays: '5–7d',
    courierPrice: 129.0,
    courierDays: '2–4d',
    nearestPepHub: 'Nearest PEP Stores PAXI Point',
  };
}

export function formatZar(amount: number): string {
  const isWhole = Math.abs(amount - Math.round(amount)) < 0.005;
  return `R${amount.toLocaleString('en-ZA', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  })}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
