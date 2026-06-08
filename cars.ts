/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Car, InstagramPost } from './types';

export function getAssetUrl(pathStr: string | undefined): string {
  if (!pathStr) return 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80';
  if (pathStr.startsWith('http://') || pathStr.startsWith('https://') || pathStr.startsWith('data:')) {
    return pathStr;
  }

  // Clean the path to get just the asset part (e.g. "assets/image.jpg")
  let cleanPath = pathStr;
  if (cleanPath.startsWith('./')) {
    cleanPath = cleanPath.substring(2);
  } else if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.substring(1);
  }

  return `./${cleanPath}`;
}

const RAW_CARS_DATA: Car[] = [
  {
    id: 'audi-rs7',
    make: 'Audi',
    model: 'RS7 ABT V8',
    year: 2017,
    price: 55000000,
    transmission: 'Automatic',
    engine: '4.0L Twin-Turbo V8 (591 HP)',
    fuel: 'Petrol',
    condition: 'Tokunbo (Foreign Used)',
    type: 'Luxury',
    exteriorColor: 'Mythos Black Metallic',
    interiorColor: 'Valcona Black Leather with Red Stitching',
    location: 'Abuja Showroom (Tsukunda House)',
    features: ['Quattro All-Wheel Drive', 'Bang & Olufsen 3D Advanced Sound', 'Dynamic Ride Control Suspension', 'HD Matrix LED Headlights', 'Panoramic Roof', 'Sport Exhaust System'],
    image: './assets/AUDI_RS7_FRONT_SIDE_MAIN_IMAGE.jpg',
    images: [
      './assets/AUDI_RS7_FRONT_SIDE_MAIN_IMAGE.jpg',
      './assets/AUDI_RS7_BACK_SIDE.jpg',
      './assets/AUDI_RS7_BACK_SIDE_DIFFERENT_ANGLE.jpg',
      './assets/AUDI_RS7_INTERIOR.jpg',
      './assets/AUDI_RS7_TAIL_LIGHT.jpg'
    ],
    videoUrl: './assets/AUDI_RS7_MAIN_VIDEO.mp4',
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `For sale Audi RS7 ABT 2017 model Going for just 55M`
  },
  {
    id: 'benz-e350',
    make: 'Mercedes-Benz',
    model: 'E350 Premium Luxury',
    year: 2014,
    price: 18500000,
    transmission: 'Automatic',
    engine: '3.5L V6 Gas Engine',
    fuel: 'Petrol',
    condition: 'Tokunbo (Foreign Used)',
    type: 'Luxury',
    exteriorColor: 'Selenite Grey Metallic',
    interiorColor: 'Cream interior',
    location: 'Abuja Showroom (Behind church gate)',
    features: ['Premium Leather Seats', 'LED Headlights', 'Dynamic Steering Mode', 'Power Sliding Sunroof', 'Dual Zone Climate Control'],
    image: './assets/MERCEDES_BENZ_E350_MAIN_IMAGE.jpg',
    images: [
      './assets/MERCEDES_BENZ_E350_MAIN_IMAGE.jpg',
      './assets/MERCEDES_BENZ_E350_BACK_SIDE.jpg',
      './assets/MERCEDES_BENZ_E350_INTERIOR.jpg',
      './assets/E350_MAIN_INTERIOR.jpg',
      './assets/E350_DASHBOARD_MAIN.jpg',
      './assets/MERCEDES_BENZ_E350_BACK_INTERIOR.jpg'
    ],
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2014 MERCEDES BENZ E350
Cream interior • paid duty
N18,500,000 — available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  },
  {
    id: 'tesla-y',
    make: 'Tesla',
    model: 'Model Y Long Range AWD',
    year: 2022,
    price: 75000000,
    transmission: 'Automatic',
    engine: 'Dual Electric Motor (384 HP)',
    fuel: 'Electric',
    condition: 'Tokunbo (Foreign Used)',
    type: 'Luxury',
    exteriorColor: 'White',
    interiorColor: 'Black interior',
    location: 'Abuja Showroom (Garki II)',
    features: ['Full Self-Driving Capability Prep', 'Panoramic Tinted Glass Roof', 'Tesla Theatre & Arcade Console', 'Heated Seats & Steering Wheel', '15-inch Touchscreen Navigation', 'Dual wireless chargers'],
    image: './assets/TESLA_MODEL_Y_MAIN_IMAGE.jpg',
    images: [
      './assets/TESLA_MODEL_Y_MAIN_IMAGE.jpg',
      './assets/TESLA_MODEL_Y.jpg',
      './assets/TESLA_MODEL_Y_FAR_FRONT_IMAGE.jpg',
      './assets/TESLA_MODEL_Y_INTERIOR.jpg',
      './assets/TESLA_MODEL_Y_IMAGE_INTERIOR.jpg',
      './assets/TESLA_MODEL_Y_BACK_SEAT_INTERIOR.jpg'
    ],
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2022 TESLA MODEL Y
Black interior • paid duty
₦75,000,000 — available now in Abuja.

📞 Call/WhatsApp 0816 733 2017 - 0705 809 9349
📍 Garki II, Abuja`
  },
  {
    id: 'tesla-y-performance',
    make: 'Tesla',
    model: 'Model Y Long Range AWD',
    year: 2023,
    price: 0,
    transmission: 'Automatic',
    engine: 'Dual Performance Electric Motor (456 HP)',
    fuel: 'Electric',
    condition: 'Tokunbo (Foreign Used)',
    type: 'Luxury',
    exteriorColor: 'Deep Metallic Blue',
    interiorColor: 'Premium Vegan White Nappa Cabin',
    location: 'Abuja Showroom (Tsukunda House)',
    features: ['0-60 mph in 3.5 seconds', 'Carbon Fiber Lip Spoiler', 'Performance Brakes with Red Calipers', 'Full Self-Driving Capability Prep', 'Premium 14-speaker Sound System', 'Panoramic Tinted Glass Roof'],
    image: '',
    images: [],
    videoUrl: './assets/TESLA_MODEL_Y_BLUE.mp4',
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `2023 Model Y Long Range for sale.

My math for the A year:
- Gas saved: ₦22.24M+
- Maintenance: ₦0. Tesla came to me once for free
- fast charging stations many now available in Nigeria (30min-1hr) 400km fully charged
- Supercharging: Mostly free at home`
  },
  {
    id: 'camry-se',
    make: 'Toyota',
    model: 'Camry SE Sport Edition',
    year: 2025,
    price: 0,
    transmission: 'Automatic',
    engine: '2.5L 4-Cylinder DOHC Direct Injection',
    fuel: 'Petrol',
    condition: 'Brand New',
    type: 'Sedan',
    exteriorColor: 'Super White',
    interiorColor: 'Black interior',
    location: 'Abuja Showroom (Behind church gate)',
    features: ['Sport-tuned Suspension & Exhaust', 'Paddle Shifters on Leather Wheel', 'Toyota Safety Sense P 2.5', 'Apple CarPlay & Android Auto Link', '18-inch Machine Finish Alloys', 'Blind Spot Monitor System'],
    image: './assets/CAMRY_SE_MAIN_IMAGE.jpg',
    images: [
      './assets/CAMRY_SE_MAIN_IMAGE.jpg',
      './assets/CAMRY_SE_FRONT_IMAGE_DIFFERENT_ANGLE.jpg',
      './assets/CAMRY_SE_BACK_SIDE.jpg',
      './assets/toyota_camry_se_BACK_IMAGE.jpg',
      './assets/toyota_camry_se_BACK_IMAGE-1.jpg',
      './assets/CAMRY_SE_FRNT_INTERIOR.jpg',
      './assets/TOYOTA_CAMRY_SE_INTERIOR.jpg',
      './assets/TOYOTA_CAMRY_SE_INTERIOR_1.jpg',
      './assets/camry_se_back_interior.jpg'
    ],
    isFeatured: false,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2025 TOYOTA CAMRY SE
Black interior • paid duty
— available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  },
  {
    id: 'honda-hrv',
    make: 'Honda',
    model: 'HR-V EX touring',
    year: 2023,
    price: 35000000,
    mileage: 40233,
    transmission: 'Automatic',
    engine: '1.8L 4-Cylinder i-VTEC',
    fuel: 'Petrol',
    condition: 'Tokunbo (Foreign Used)',
    type: 'SUV',
    exteriorColor: 'Modern Platinum Steel Metallic',
    interiorColor: 'Black interior',
    location: 'Abuja Showroom (Garki II)',
    features: ['Honda LaneWatch Indicator Camera', 'Smart Keyless Access with Push Start', 'Multi-Angle Rearview Guide Cam', 'Electric Sunroof with Tilt', 'Magic Rear Seats Fold Arrangement', 'Heated front seat grids'],
    image: './assets/HONDA_HRV_FRONT_SIDE_MAIN.jpg',
    images: [
      './assets/HONDA_HRV_FRONT_SIDE_MAIN.jpg',
      './assets/HONDA_HRV_FAR_IMAGE.jpg',
      './assets/HONDA_HRV_BACK_SIDE.jpg',
      './assets/HONDA_HRV_INTERIOR.jpg',
      './assets/HONDA_HRV_FRONT_SIDE_INTERIOR.jpg',
      './assets/HONDA_HRV_BACK_SEAT_INTERIOR.jpg'
    ],
    isFeatured: false,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2023 HONDA HRV
Black interior • 25,000 miles • paid duty
₦35,000,000 — available now in Abuja.

📞 Call/WhatsApp 0816 733 2017 - 0705 809 9349
📍 Garki II, Abuja`
  },
  {
    id: 'rav4-xle',
    make: 'Toyota',
    model: 'RAV4 XLE Premium AWD',
    year: 2024,
    price: 0,
    transmission: 'Automatic',
    engine: '2.5L 4-Cylinder Dual VVT-i',
    fuel: 'Petrol',
    condition: 'Brand New',
    type: 'SUV',
    exteriorColor: 'Magnetic Gray Metallic',
    interiorColor: 'Black interior',
    location: 'Abuja Showroom (Behind church gate)',
    features: ['Active Torque Vectoring AWD', 'Smart Key Entry on Front Doors', 'Power Sliding Glass Moonroof', 'Dual-Zone Automatic AC', 'Pre-Collision Safety with Pedestrian Detection', 'All-Weather Cargo Trims'],
    image: './assets/RAV_4_XLE_MAIN_IMAGE.jpg',
    images: [
      './assets/RAV_4_XLE_MAIN_IMAGE.jpg',
      './assets/RAV_4_XLE.jpg',
      './assets/RAV_4_XLE_FRONT_IMAGE_DIFFERENT_ANGLE.jpg',
      './assets/RAV_4_XLE_FRONT_IMAGE_FAR.jpg',
      './assets/RAV_4_XLE_BACK_SIDE.jpg',
      './assets/RAV_4_XLE_BACK_IMAGE.jpg',
      './assets/RAV_4_XLE_INTERIOR.jpg'
    ],
    isFeatured: false,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2024 RAV 4 XLE
Black interior • paid duty
dm— available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  },
  {
    id: 'gac-gs3',
    make: 'GAC',
    model: 'GS3 Power Sport',
    year: 2024,
    price: 0,
    transmission: 'Automatic',
    engine: '1.5L Turbocharged (166 HP)',
    fuel: 'Petrol',
    condition: 'Brand New',
    type: 'SUV',
    exteriorColor: 'Ruby Metallic Red',
    interiorColor: 'Blue & Black interior',
    location: 'Abuja Showroom (Behind church gate)',
    features: ['10.25-inch Floating HD Touchscreen', 'Electric Cabin Sunroof', 'Cruise Control with Speed Limiter', 'Interactive PEPS Smart Entry', 'Multi-link Dynamic Steer Control', 'Electronic Stability Program ESP'],
    image: './assets/GAC_GS3_MAIN_IMAGE.jpg',
    images: [
      './assets/GAC_GS3_MAIN_IMAGE.jpg',
      './assets/GAC_GS3_BACK_IMAGE.jpg',
      './assets/GAC_GS3_FRONT_INTERIOR.jpg',
      './assets/GAC_GS3_FRONT_INTERIOR_IMAGE.jpg'
    ],
    isFeatured: false,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2024 GAC GS3
Blue & Black interior • paid duty
— available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  },
  {
    id: 'hoann-ea',
    make: 'Hoann',
    model: 'EA Electric Elite SUV',
    year: 2023,
    price: 0,
    transmission: 'Automatic',
    engine: 'High efficiency Electric Motor (210 HP)',
    fuel: 'Electric',
    condition: 'Brand New',
    type: 'SUV',
    exteriorColor: 'Frozen Pure Pearl White',
    interiorColor: 'Bespoke Arctic Off-White Leather',
    location: 'Abuja Showroom (Behind church gate)',
    features: ['520km Long Range Battery Core', 'Autonomous Autopilot Driving Suite', 'Panoramic Vista Glass Ceiling', 'Super Fast Charge (0-80% in 35 mins)', 'Arctic Premium Infotainment Tablet', 'Acoustic Heated Windscreens'],
    image: './assets/Hoann_EA_MAIN_IMAGE.jpg',
    images: [
      './assets/Hoann_EA_MAIN_IMAGE.jpg',
      './assets/Hoann_EA_MAIN_BACK_SIDE_IMAGE.jpg',
      './assets/Hoann_EA_BACK_SIDE_IMAGE_DIFFERENT_ANGLE.jpg',
      './assets/Hoann_EA_INTERIOR.jpg',
      './assets/Hoann_EA_BACK_SIDE_INTERIOR.jpg',
      './assets/Hoann_EA_ENGINE_IMAGE.jpg'
    ],
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `Meet the Hoann EA — the compact EV built for the future.

🔋 Up to 280km range on a single charge
⚡ Fast charging capability
🚗 Compact SUV design with city-friendly dimensions
📱 Modern touchscreen infotainment system
🌱 Zero emissions, maximum efficienc available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  },
  {
    id: 'benz-glc43',
    make: 'Mercedes-Benz',
    model: 'GLC 43 AMG Coupe BiTurbo',
    year: 2021,
    price: 80000000,
    mileage: 209214,
    transmission: 'Automatic',
    engine: '3.0L V6 BiTurbo AMG',
    fuel: 'Petrol',
    condition: 'Tokunbo (Foreign Used)',
    type: 'SUV',
    exteriorColor: 'Obsidian Black',
    interiorColor: 'Black interior',
    location: 'Abuja Showroom (Garki II)',
    features: ['AMG Ride Control Dynamic Air Suspension', 'AMG Exhaust Valve Control', 'Heated & Cooled Sport Suede Seats', 'Burmester High-End Surround Sound', '360 degree 3D Birdseye Camera View', 'AMG Track Pace Dashboard App'],
    image: './assets/glc43_front.png',
    images: [
      './assets/glc43_front.png',
      './assets/glc43_rear.png',
      './assets/glc43_interior.png'
    ],
    videoUrl: './assets/GLC_43_FULL_VIDEO.mp4',
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `Power meets luxury.
🪙2021 Mercedes-Benz GLC43 AMG 4MATIC
Black interior • 130,000 miles • paid duty
₦80,000,000 — available now in Abuja.

📞 Call/WhatsApp 0816 733 2017 - 0705 809 9349
📍 Garki II, Abuja`
  },
  {
    id: 'camry-hev',
    make: 'Toyota',
    model: 'Camry 2.0G HEV',
    year: 2024,
    price: 60500000,
    transmission: 'Automatic',
    engine: '2.0L 4-Cylinder Hybrid (HEV)',
    fuel: 'Hybrid',
    condition: 'Brand New',
    type: 'Sedan',
    exteriorColor: 'White',
    interiorColor: 'Deep Garnet Red Leather',
    location: 'Abuja Showroom (Behind church gate)',
    features: [
      'Toyota Safety Sense 3.0',
      'Deep Garnet Red Premium Leather',
      '9-inch Touchscreen Infotainment System',
      'Wireless Smartphone Charger',
      'LED Headlights with DRLs',
      'Dual-zone Automatic Climate Control'
    ],
    image: './assets/TOYOTA_CAMRY_HEV_MAIN_IMAGE.jpg',
    images: [
      './assets/TOYOTA_CAMRY_HEV_MAIN_IMAGE.jpg',
      './assets/TOYOTA_CAMRY_HEV_MAIN_INTERIOR.jpg',
      './assets/TOYOTA_CAMRY_HEV_BACK_SIDE_MAIN_IMAGE.jpg',
      './assets/TOYOTA_CAMRY_HEV_BACK_SIDE.jpg',
      './assets/TOYOTA_CAMRY_HEV_INTERIOR.jpg',
      './assets/TOYOTA_CAMRY_HEV_INTERIOR_2.jpg',
      './assets/TOYOTA_CAMRY_HEV_INTERIOR_BACK_SEAT.jpg'
    ],
    isFeatured: true,
    instagramUrl: 'https://www.instagram.com/bakocars_',
    description: `🪙2024 TOYOTA CAMRY 2.0G HEV
Deep Garnet Red Leat interior • paid duty
N60,500,000 — available now in Abuja.
Call/WhatsApp 0816 733 2017 - 0705 809 9349
Behind church gate, Abuja`
  }
];

export const CARS_DATA: Car[] = RAW_CARS_DATA.map(car => ({
  ...car,
  image: getAssetUrl(car.image),
  images: car.images ? car.images.map(img => getAssetUrl(img)) : [],
  videoUrl: car.videoUrl ? getAssetUrl(car.videoUrl) : undefined
}));

const RAW_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'p1',
    imageUrl: './assets/TOYOTA_CAMRY_HEV_MAIN_IMAGE.jpg',
    likes: 418,
    comments: 32,
    caption: '🪙2024 TOYOTA CAMRY 2.0G HEV\nDeep Garnet Red Leather interior • paid duty\nN60,500,000 — available now in Abuja. Call/WhatsApp 0816 733 2017 - 0705 809 9349\nBehind church gate, Abuja 🚚✨',
    date: '2026-06-08',
    url: 'https://www.instagram.com/bakocars_'
  },
  {
    id: 'p2',
    imageUrl: './assets/MERCEDES_BENZ_E350_MAIN_IMAGE.jpg',
    likes: 512,
    comments: 41,
    caption: '🪙2014 MERCEDES BENZ E350\nCream interior • paid duty\nN18,500,000 — available now in Abuja.\nCall/WhatsApp 0816 733 2017 - 0705 809 9349\nBehind church gate, Abuja 🪙🚀',
    date: '2026-06-07',
    url: 'https://www.instagram.com/bakocars_'
  },
  {
    id: 'p3',
    imageUrl: './assets/TESLA_MODEL_Y_MAIN_IMAGE.jpg',
    likes: 428,
    comments: 35,
    caption: '🪙2022 TESLA MODEL Y\nBlack interior • paid duty\n₦75,000,000 — available now in Abuja.\n\n📞 Call/WhatsApp 0816 733 2017 - 0705 809 9349\n📍 Garki II, Abuja ⚡🌱',
    date: '2026-06-05',
    url: 'https://www.instagram.com/bakocars_'
  },
  {
    id: 'p4',
    imageUrl: './assets/AUDI_RS7_FRONT_SIDE_MAIN_IMAGE.jpg',
    likes: 389,
    comments: 24,
    caption: 'For sale Audi RS7 ABT 2017 model Going for just 55M. Pure power meets precision and luxury aesthetics! Available for viewing behind church gate, Abuja. Call/WhatsApp 0816 733 2017 to lock it down.',
    date: '2026-06-04',
    url: 'https://www.instagram.com/bakocars_'
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = RAW_INSTAGRAM_POSTS.map(post => ({
  ...post,
  imageUrl: getAssetUrl(post.imageUrl)
}));

export const formatNaira = (price: number | undefined | null): string => {
  if (!price || price === 0) {
    return 'Inquire';
  }
  return '₦' + price.toLocaleString('en-NG');
};

export const getWhatsAppLink = (car: Car, phone: string = '2347058099349'): string => {
  const formattedPhone = phone.replace(/^0/, '234'); // Convert local 070... to international 23470...
  const priceText = car.price ? ` listed on your website for ${formatNaira(car.price)}` : ` listed on your website`;
  const text = `Hello Bako Cars, I am interested in the ${car.year} ${car.make} ${car.model}${priceText}. Please let me know if it is available for viewing.`;
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
};

export const getGeneralWhatsAppLink = (phone: string = '2347058099349', customText?: string): string => {
  const formattedPhone = phone.replace(/^0/, '234');
  const text = customText || `Hello Bako Cars, I am visiting your website and would like to make an inquiry about your current car inventory.`;
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
};

export const getCarImages = (car: Car): string[] => {
  if (car.images && car.images.length > 0) {
    return car.images;
  }

  // Pre-configured interior and exterior alternate angles matching the brand/type
  const type = (car.type || 'SUV').toLowerCase();
  
  const interiors = {
    luxury: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80', // luxurious wood & leather steering, stitching
    suv: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80', // premium dashboard console with dials & displays
    sedan: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80', // digital sporty luxury cockpit infotainment
    truck: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80', // robust active adventure cockpit console
    coupe: 'https://images.unsplash.com/photo-1600706432502-75a0e1e427a3?auto=format&fit=crop&w=1000&q=80'  // fine leather bucket styling, trim accents
  };

  const alternates = {
    luxury: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80', // dynamic performance rear side
    suv: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80', // stunning 4x4 rugged action landscape
    sedan: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80', // gorgeous sporty sedan lines
    truck: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80', // heavy terrain capability perspective
    coupe: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80'  // premium sports track action view
  };

  const interior = interiors[type as keyof typeof interiors] || interiors.suv;
  const alternate = alternates[type as keyof typeof alternates] || alternates.suv;

  return [car.image, interior, alternate];
};

