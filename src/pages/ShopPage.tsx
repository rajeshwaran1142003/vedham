import React, { useState } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Product } from '../types';

const ShopPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'nutrition', label: 'Nutrition Mixes' },
    { value: 'malt', label: 'Malt Powders' },
    { value: 'dosa', label: 'Dosa Mixes' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name A-Z' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popular':
          return 0; // Would sort by actual popularity metrics
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 255, 161, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
            linear-gradient(135deg, #0f2419 0%, #2d4a3d 50%, #1e3329 100%)
          `
        }}
      />
      
      <div className="relative z-10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 text-shadow">
              Our <span className="gradient-text">Product Collection</span>
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto text-shadow">
              Discover our complete range of traditional nutrition products, 
              carefully crafted for modern families seeking natural wellness.
            </p>
          </div>

          {/* Filters and Search */}
          <div className="glass rounded-xl p-6 mb-8 neon-border">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Search Products</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-electric-mint" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 glass border border-electric-mint/30 rounded-lg focus:ring-2 focus:ring-electric-mint focus:border-electric-mint outline-none text-white placeholder-gray-300"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 glass border border-electric-mint/30 rounded-lg focus:ring-2 focus:ring-electric-mint focus:border-electric-mint outline-none text-white"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value} className="bg-forest-green text-white">
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 glass border border-electric-mint/30 rounded-lg focus:ring-2 focus:ring-electric-mint focus:border-electric-mint outline-none text-white"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value} className="bg-forest-green text-white">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* View Mode */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">View</label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-3 rounded-lg transition-all duration-300 ${
                      viewMode === 'grid'
                        ? 'bg-gradient-to-r from-electric-orange to-pure-gold text-forest-green glow-orange'
                        : 'glass text-electric-mint hover:bg-electric-mint/10 border border-electric-mint/30'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-3 rounded-lg transition-all duration-300 ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-electric-orange to-pure-gold text-forest-green glow-orange'
                        : 'glass text-electric-mint hover:bg-electric-mint/10 border border-electric-mint/30'
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-200 text-shadow">
              Showing <span className="font-semibold text-electric-mint">{filteredProducts.length}</span> products
            </p>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-electric-mint mb-4">
                <Filter className="h-16 w-16 mx-auto glow-mint" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow">No products found</h3>
              <p className="text-gray-200 mb-4 text-shadow">
                Try adjusting your search or filter criteria to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSortBy('name');
                }}
                className="btn-premium px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;