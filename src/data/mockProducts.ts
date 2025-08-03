interface IProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: string;
}


const mockProducts: IProduct[] = [
  {
    id: '1',
    name: 'Lumièrey Radiance Eau de Parfum',
    price: 89.99,
    description: 'Bright and uplifting citrus blend with neroli and white musk',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1496395037816-cfe14911faa6?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'citrus'
  },
  {
    id: '2',
    name: 'Lumièrey Étoile',
    price: 95.50,
    description: 'Sparkling floral scent featuring jasmine and bergamot',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '3',
    name: 'Lumièrey Belle Journée',
    price: 92.00,
    description: 'Fresh pear and rose with warm amber undertones',
    images: [
      'https://images.unsplash.com/photo-1496395037816-cfe14911faa6?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'fruity'
  },
  {
    id: '4',
    name: 'Lumièrey Nuit Enchantée',
    price: 99.99,
    description: 'Mystical blend of jasmine, sandalwood, and vanilla',
    images: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1434493789847-68ec264c1a55?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1465188035480-4e3e30bc9468?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'oriental'
  },
  {
    id: '5',
    name: 'Lumièrey Soleil Doré',
    price: 87.50,
    description: 'Golden warmth of honey and citrus with a hint of spice',
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523025591906-4d8a51119994?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'warm'
  },
  {
    id: '6',
    name: 'Lumièrey Ciel Bleu',
    price: 85.00,
    description: 'Fresh aquatic and marine notes with subtle floral hints',
    images: [
      'https://images.unsplash.com/photo-1486308510493-cb3f1dfc0cc7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'fresh'
  },
  {
    id: '7',
    name: 'Lumièrey Jardin Secret',
    price: 90.00,
    description: 'Enchanting blend of gardenia and green leaves',
    images: [
      'https://images.unsplash.com/photo-1470214304380-aadaedcfff5e?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '8',
    name: 'Lumièrey Lueur d’Amour',
    price: 94.25,
    description: 'Soft rose and peony bouquet with a warm amber base',
    images: [
      'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1496395037816-cfe14911faa6?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '9',
    name: 'Lumièrey Fleur Mystique',
    price: 98.00,
    description: 'Exotic blend of orchid and patchouli for mystery and allure',
    images: [
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1465188035480-4e3e30bc9468?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'oriental'
  },
  {
    id: '10',
    name: 'Lumièrey Brume de Soie',
    price: 88.75,
    description: 'Delicate musk and violet with a silky smooth finish',
    images: [
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'musk'
  },
  {
    id: '11',
    name: 'Lumièrey Harmonie',
    price: 93.00,
    description: 'Balanced blend of lavender, sage, and cedarwood',
    images: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1486308510493-cb3f1dfc0cc7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523025591906-4d8a51119994?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'herbal'
  },
  {
    id: '12',
    name: 'Lumièrey Lune Blanche',
    price: 91.50,
    description: 'Gentle hints of white florals with creamy vanilla',
    images: [
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1465188035480-4e3e30bc9468?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '13',
    name: 'Lumièrey Parfum de Liberté',
    price: 97.00,
    description: 'Refreshing mint and citrus with a woody dry down',
    images: [
      'https://images.unsplash.com/photo-1523025591906-4d8a51119994?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1486308510493-cb3f1dfc0cc7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'fresh'
  },
  {
    id: '14',
    name: 'Lumièrey Éclat Nocturne',
    price: 100.00,
    description: 'Rich blend of dark berries, vanilla, and musk',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'fruity'
  },
  {
    id: '15',
    name: 'Lumièrey Doux Matin',
    price: 86.00,
    description: 'Soft morning dew aroma with lily and sandalwood',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '16',
    name: 'Lumièrey Ambre Rêvé',
    price: 99.00,
    description: 'Dreamy amber mixed with vanilla and spices',
    images: [
      'https://images.unsplash.com/photo-1465188035480-4e3e30bc9468?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'oriental'
  },
  {
    id: '17',
    name: 'Lumièrey Souffle d’Or',
    price: 93.50,
    description: 'Golden floral blend with hints of jasmine and honey',
    images: [
      'https://images.unsplash.com/photo-1434493789847-68ec264c1a55?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1470214304380-aadaedcfff5e?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'floral'
  },
  {
    id: '18',
    name: 'Lumièrey Muse Élégante',
    price: 96.00,
    description: 'Elegant accords of iris and violet with patchouli base',
    images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1486308510493-cb3f1dfc0cc7?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'woody'
  },
  {
    id: '19',
    name: 'Lumièrey Mystère Sublime',
    price: 101.00,
    description: 'Mysterious blend of incense, amber, and smoky woods',
    images: [
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1465188035480-4e3e30bc9468?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1523025591906-4d8a51119994?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'oriental'
  },
  {
    id: '20',
    name: 'Lumièrey Élixir Pur',
    price: 94.75,
    description: 'Pure essence with hints of citrus, mint, and white florals',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1486308510493-cb3f1dfc0cc7?auto=format&fit=crop&w=500&q=60',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=60'
    ],
    category: 'fresh'
  }
]

export const categories = [
  { id: 'all', name: 'All' },
  { id: 'floral', name: 'Floral' },
  { id: 'woody', name: 'Woody' },
  { id: 'fresh', name: 'Fresh' },
  { id: 'sweet', name: 'Sweet' },
  { id: 'citrus', name: 'Citrus' },
  { id: 'fruity', name: 'Fruity' },
  { id: 'oriental', name: 'Oriental' },
  { id: 'musk', name: 'Musk' },
  { id: 'herbal', name: 'Herbal' },
  { id: 'warm', name: 'Warm' }
];



export type Product = IProduct;
export { mockProducts };