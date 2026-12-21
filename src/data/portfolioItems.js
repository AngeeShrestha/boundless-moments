import wedding1 from '../assets/wedding1.jpg';
import city1 from '../assets/citypotraits1.jpg';
import urban2 from '../assets/urban2.jpg';
import event1 from '../assets/event1.jpg';
import product1 from '../assets/productshoot1.jpg';
import commercial1 from '../assets/commercial1.jpg';

// The six featured projects on the Portfolio page. The photos and keys are fixed here;
// the title and description can be changed any time from Admin -> Portfolio, and the
// saved text replaces these defaults. (Gallery uploads never show up in the portfolio.)
const portfolioItems = [
  {
    key: 'wedding',
    category: 'Wedding',
    image: wedding1,
    title: 'Wedding Stories',
    description: 'Quiet glances, loud laughter and everything in between. We follow the day as it unfolds and keep the camera out of the way.',
  },
  {
    key: 'portrait',
    category: 'Portrait',
    image: city1,
    title: 'City Portraits',
    description: 'Relaxed portrait sessions around Kathmandu, shot in natural light so people look like themselves.',
  },
  {
    key: 'urban',
    category: 'Urban',
    image: urban2,
    title: 'Urban Moments',
    description: 'Street scenes and city corners, photographed at the hours when the light does most of the work.',
  },
  {
    key: 'event',
    category: 'Event',
    image: event1,
    title: 'Event Highlights',
    description: 'Celebrations, gatherings and launches, covered candidly from the first guest to the last.',
  },
  {
    key: 'product',
    category: 'Product',
    image: product1,
    title: 'Product Studio',
    description: 'Clean, honest product photography with soft lighting that lets the details speak for themselves.',
  },
  {
    key: 'commercial',
    category: 'Commercial',
    image: commercial1,
    title: 'Brand Campaigns',
    description: 'Polished, consistent imagery for brands, built around a clear idea and a calm shoot day.',
  },
];

export default portfolioItems;
