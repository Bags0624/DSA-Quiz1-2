import { useState } from 'react';
import { menuItems } from '../data/susiesData';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  'All',
  'Kakanin',
  'Pancit & Savories',
  'Fiesta Bilao',
  'Pasalubong',
];

function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-5">
      <div className="container">
        <SectionHeader
          badge="Fresh Daily Selection"
          title="Kakanin, Bilao & Pasalubong Menu"
          subtitle="Filter by category to browse individual treats, party bilao platters, and gift-ready Pampanga pasalubong."
        />

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                type="button"
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={
                  isActive
                    ? 'btn btn-primary btn-sm px-3'
                    : 'btn btn-outline-primary btn-sm px-3'
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="row g-4">
          {filteredItems.map((item) => (
            <div className="col-sm-6 col-lg-4" key={item.id}>
              <ProductCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MenuPage;