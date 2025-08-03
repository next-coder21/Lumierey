import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Collections from '../components/Collections';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';

const Home = () => {
  return (
    <div className="space-y-16 pb-20">
      <Hero />
      
      <section className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h2 className="font-serif text-3xl mb-4">
            Our <span className="text-gold">Signature</span> Scents
          </h2>
          <p className="text-gray-600 mb-6">
            Each fragrance tells a story of craftsmanship and luxury
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <SearchBar />
            <CategoryFilter />
          </div>
        </div>
        
        <ProductGrid />
      </section>

      <Collections />
    </div>
  );
};

export default Home;