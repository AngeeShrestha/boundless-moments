import city1 from '../assets/citypotraits1.jpg';
import city2 from '../assets/citypotraits2.jpg';
import city3 from '../assets/citypotraits3.jpg';
import city4 from '../assets/citypotraits4.jpg';

import event1 from '../assets/event1.jpg';
import event2 from '../assets/event3.jpg';

import commercial1 from '../assets/commercial1.jpg';

import product1 from '../assets/productshoot1.jpg';
import product2 from '../assets/productshoot2.jpg';
import product3 from '../assets/productshoot3.jpg';

import urban1 from '../assets/urban1.jpg';
import urban2 from '../assets/urban2.jpg';
import urban3 from '../assets/urban3.jpg';

import wedding1 from '../assets/wedding1.jpg';
import wedding2 from '../assets/wedding2.jpg';
import wedding3 from '../assets/wedding3.jpg';
import wedding4 from '../assets/wedding4.jpg';

export default function sampleItems() {
  return [
    { id: 1, title: 'City Portrait 1', image: city1, description: 'Urban lifestyle portrait.', tags: ['Portrait', 'Urban'] },
    { id: 2, title: 'City Portrait 2', image: city2, description: 'Creative street composition.', tags: ['Portrait', 'City'] },
    { id: 3, title: 'City Portrait 3', image: city3, description: 'Natural light portrait.', tags: ['Portrait'] },
    { id: 4, title: 'City Portrait 4', image: city4, description: 'Dramatic city atmosphere.', tags: ['Urban', 'Street'] },
    { id: 5, title: 'Event Highlight', image: event1, description: 'Event coverage.', tags: ['Event'] },
    { id: 6, title: 'Event Moments', image: event2, description: 'Candid event moments.', tags: ['Event'] },
    { id: 7, title: 'Commercial Campaign', image: commercial1, description: 'Professional shoot.', tags: ['Commercial'] },
    { id: 8, title: 'Product Shoot 1', image: product1, description: 'High-end product.', tags: ['Product'] },
    { id: 9, title: 'Product Shoot 2', image: product2, description: 'Studio product lighting.', tags: ['Product'] },
    { id: 10, title: 'Product Shoot 3', image: product3, description: 'Clean product composition.', tags: ['Product'] },
    { id: 11, title: 'Urban Scene 1', image: urban1, description: 'Street photography.', tags: ['Urban', 'Street'] },
    { id: 12, title: 'Urban Scene 2', image: urban2, description: 'City life.', tags: ['Urban'] },
    { id: 13, title: 'Urban Scene 3', image: urban3, description: 'Urban architecture.', tags: ['Urban', 'City'] },
    { id: 14, title: 'Wedding Moment', image: wedding1, description: 'Wedding capture.', tags: ['Wedding'] },
    { id: 15, title: 'Wedding Details', image: wedding2, description: 'Wedding details.', tags: ['Wedding'] },
    { id: 16, title: 'Wedding Portrait', image: wedding3, description: 'Couple portrait.', tags: ['Wedding', 'Portrait'] },
    { id: 17, title: 'Wedding Celebration', image: wedding4, description: 'Celebration shots.', tags: ['Wedding', 'Event'] }
  ];
}
