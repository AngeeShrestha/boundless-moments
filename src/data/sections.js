// The gallery is shown as scrolling sections. Each photo goes into ONE section,
// based on the first tag it has (so "Portrait, Urban" lands in Portraits only).

export const SECTIONS = [
  { tag: 'Wedding', label: 'Weddings', blurb: 'Candid moments from the biggest days of people’s lives.' },
  { tag: 'Portrait', label: 'Portraits', blurb: 'Natural light, honest expressions and people at ease.' },
  { tag: 'Urban', label: 'Urban', blurb: 'Streets, corners and city light at the hours that matter.' },
  { tag: 'Event', label: 'Events', blurb: 'Celebrations and gatherings, covered as they happen.' },
  { tag: 'Product', label: 'Product', blurb: 'Clean, detailed images that make products stand out.' },
  { tag: 'Commercial', label: 'Commercial', blurb: 'Campaign work built around one clear idea.' },
];

export const slugify = s =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// link that opens the gallery and scrolls to a section, e.g. /gallery#wedding
export const galleryLink = tag => `/gallery#${slugify(tag) || 'more'}`;

export const sectionLabel = tag =>
  SECTIONS.find(s => s.tag.toLowerCase() === String(tag).toLowerCase())?.label || tag;

export function groupIntoSections(items) {
  const groups = new Map();

  for (const item of items) {
    const first = (item.tags || []).map(t => t.trim()).find(Boolean);
    const known = first && SECTIONS.find(s => s.tag.toLowerCase() === first.toLowerCase());
    const key = (known ? slugify(known.tag) : first && slugify(first)) || 'more';

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        tag: known ? known.tag : first || 'More',
        label: known ? known.label : first || 'More moments',
        blurb: known ? known.blurb : '',
        items: [],
      });
    }
    groups.get(key).items.push(item);
  }

  // known sections in our order, then any custom tags A to Z, then "More moments"
  const knownKeys = SECTIONS.map(s => slugify(s.tag));
  const rank = g => (g.key === 'more' ? 1000 : knownKeys.indexOf(g.key) === -1 ? 500 : knownKeys.indexOf(g.key));

  return [...groups.values()].sort((a, b) => rank(a) - rank(b) || a.label.localeCompare(b.label));
}
