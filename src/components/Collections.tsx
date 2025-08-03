import { Link } from 'react-router-dom';

const collections = [
  {
    id: 'floral',
    name: 'Floral Elegance',
    description: 'Delicate blooms captured in scent',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e'
  },
  {
    id: 'woody',
    name: 'Woody Mystique',
    description: 'Earth and forest embodied',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f'
  },
  {
    id: 'citrus',
    name: 'Citrus Radiance',
    description: 'Vibrant and energizing',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f'
  }
];

const Collections = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="font-serif text-3xl text-center mb-12">
        Our <span className="text-gold">Collections</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {collections.map(collection => (
          <Link 
            key={collection.id} 
            to={`/collections/${collection.id}`}
            className="group relative h-96 overflow-hidden rounded-lg"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${collection.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-cream">
              <h3 className="font-serif text-2xl mb-1">{collection.name}</h3>
              <p className="mb-3">{collection.description}</p>
              <span className="text-gold font-medium">Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Collections;