import { Product, Page } from './types';

export const NAV_LINKS = [
  { label: 'Home', value: Page.HOME },
  { label: 'Products', value: Page.PRODUCTS },
  { label: 'Technology', value: Page.TECHNOLOGY },
  { label: 'App', value: Page.APP },
  { label: 'Global', value: Page.GLOBAL },
  { label: 'About', value: Page.ABOUT },
  { label: 'Contact', value: Page.CONTACT },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'EchoSole UrbanX',
    tagline: 'Dominate the City',
    price: 7999,
    description: 'The ultimate smart sneaker for the urban explorer. Features posture analysis and step-by-step navigation vibration.',
    features: ['MotionIQ Analysis', 'LivePath GPS', 'Waterproof IP67', 'Neon Sync Lights'],
    image: 'https://picsum.photos/id/103/600/600',
    category: 'urban',
    colors: ['Neon Black', 'Cyber White', 'Electric Blue'],
    sizes: [7, 8, 9, 10, 11, 12],
    batteryLife: '48 Hours'
  },
  {
    id: 'p2',
    name: 'EchoSole ElderGuard Pro',
    tagline: 'Independence Redefined',
    price: 6499,
    description: 'Safety first footwear for seniors. Detects falls instantly and sends SOS alerts with location to family members.',
    features: ['GuardSense Fall Detection', 'Auto-SOS', 'Comfort Ortho-Sole', 'Easy-Velcro Fit'],
    image: 'https://picsum.photos/id/1070/600/600',
    category: 'elderly',
    colors: ['Grey Slate', 'Classic Black'],
    sizes: [6, 7, 8, 9, 10, 11],
    batteryLife: '72 Hours'
  },
  {
    id: 'p3',
    name: 'EchoSole Explorer Kids',
    tagline: 'Adventure with Peace of Mind',
    price: 4999,
    description: 'Let them play, know they are safe. Set geo-fences and get alerts if your child wanders too far.',
    features: ['SafeZone Geo-Fence', 'Durable Shell', 'Lost Mode', 'Growth-Fit Design'],
    image: 'https://picsum.photos/id/250/600/600',
    category: 'kids',
    colors: ['Rocket Red', 'Deep Space Blue', 'Comet Pink'],
    sizes: [3, 4, 5, 6],
    batteryLife: '56 Hours'
  }
];