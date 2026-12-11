import {useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Eye, Heart, Search, SlidersHorizontal, X} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {ProductVisual} from '../components/ProductVisual';
import {useSalon} from '../context/SalonContext';
import {
  HAIR_CONCERNS,
  PRODUCT_TYPES,
  SHOP_BRANDS,
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  type HairConcern,
  type ProductCategory,
  type ProductType,
} from '../data/shopData';

type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'newest' | 'rating';
type PriceRangeOption = 'all' | 'under-50' | '50-90' | '90-plus';

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const {addToCart, setQuickViewProduct, toggleWishlist, isWishlisted} = useSalon();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(() =>
    initialCat && SHOP_CATEGORIES.includes(initialCat as ProductCategory)
      ? (initialCat as ProductCategory)
      : 'All',
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeOption>('all');
  const [selectedConcern, setSelectedConcern] = useState<HairConcern | 'All'>('All');
  const [selectedType, setSelectedType] = useState<ProductType | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_PRODUCTS.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedConcern !== 'All' && !p.concerns.includes(selectedConcern)) return false;
      if (selectedType !== 'All' && p.productType !== selectedType) return false;
      if (selectedPriceRange === 'under-50' && p.price >= 50) return false;
      if (selectedPriceRange === '50-90' && (p.price < 50 || p.price > 90)) return false;
      if (selectedPriceRange === '90-plus' && p.price <= 90) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.popularity - a.popularity;
        case 'rating':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'popularity':
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedBrand,
    selectedConcern,
    selectedType,
    selectedPriceRange,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedPriceRange('all');
    setSelectedConcern('All');
    setSelectedType('All');
    setSortBy('popularity');
    setVisibleCount(8);
  };

  const activeFilterCount = [
    selectedCategory !== 'All',
    selectedBrand !== 'All',
    selectedPriceRange !== 'all',
    selectedConcern !== 'All',
    selectedType !== 'All',
    Boolean(searchQuery.trim()),
  ].filter(Boolean).length;

  const FilterControls = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs uppercase tracking-wider text-[#29221F]/65 mb-2.5">Category</h3>
        <div className="space-y-1.5">
          {(['All', ...SHOP_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(8);
              }}
              className={`block w-full text-left text-sm py-1 transition-colors ${
                selectedCategory === cat
                  ? 'font-medium text-[#29221F] underline underline-offset-4 decoration-[#B69A70]'
                  : 'text-[#29221F]/70 hover:text-[#29221F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-5 border-t border-[#E8DDD0]">
        <h3 className="text-xs uppercase tracking-wider text-[#29221F]/65 mb-2.5">Brand</h3>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          aria-label="Filter by brand"
          className="w-full px-3 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
        >
          <option value="All">All House Brands</option>
          {SHOP_BRANDS.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-5 border-t border-[#E8DDD0]">
        <h3 className="text-xs uppercase tracking-wider text-[#29221F]/65 mb-2.5">Price Range</h3>
        <select
          value={selectedPriceRange}
          onChange={(e) => setSelectedPriceRange(e.target.value as PriceRangeOption)}
          aria-label="Filter by price range"
          className="w-full px-3 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
        >
          <option value="all">All Prices</option>
          <option value="under-50">Under $50</option>
          <option value="50-90">$50 – $90</option>
          <option value="90-plus">Over $90</option>
        </select>
      </div>

      <div className="pt-5 border-t border-[#E8DDD0]">
        <h3 className="text-xs uppercase tracking-wider text-[#29221F]/65 mb-2.5">
          Hair &amp; Skin Concern
        </h3>
        <select
          value={selectedConcern}
          onChange={(e) => setSelectedConcern(e.target.value as HairConcern | 'All')}
          aria-label="Filter by concern"
          className="w-full px-3 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
        >
          <option value="All">All Concerns</option>
          {HAIR_CONCERNS.map((concern) => (
            <option key={concern} value={concern}>
              {concern}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-5 border-t border-[#E8DDD0]">
        <h3 className="text-xs uppercase tracking-wider text-[#29221F]/65 mb-2.5">
          Product Type
        </h3>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value as ProductType | 'All')}
          aria-label="Filter by product type"
          className="w-full px-3 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
        >
          <option value="All">All Types</option>
          {PRODUCT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2.5 border border-[#29221F] text-xs uppercase tracking-wider text-[#29221F] hover:bg-[#29221F] hover:text-[#FFFFFF] transition-colors"
        >
          Reset Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Shop Luxury Haircare & Skincare"
        description="Shop salon-formulated shampoos, conditioners, ceramide masks, luminous serums, clinical skincare, and gift sets at Élora Beauty Lounge."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#E8DDD0] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
              The Élora Apothecary
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
              Curated Beauty Essentials
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#29221F]/75 leading-relaxed">
              Botanical haircare, barrier-supportive skincare, and atelier tools selected by our
              Beverly Hills specialists. Complimentary US shipping on orders $150+.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#29221F]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search shop products"
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="px-4 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm focus:outline-none focus:border-[#29221F]"
            >
              <option value="popularity">Sort: Most Popular</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Sort: Highest Rated</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#E8DDD0] text-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
            </button>
          </div>
        </div>

        {/* Mobile Filters Drawer */}
        {mobileFiltersOpen && (
          <div className="lg:hidden mt-6 p-6 bg-[#FFFFFF] border border-[#E8DDD0]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl">Refine Collection</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterControls}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 bg-[#FFFFFF] border border-[#E8DDD0] p-6">
            {FilterControls}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 space-y-8">
            <div className="flex items-center justify-between text-xs text-[#29221F]/65">
              <span className="tabular-nums">
                Showing {visibleProducts.length} of {filteredProducts.length} products
              </span>
              {selectedCategory !== 'All' && <span>Category: {selectedCategory}</span>}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#E8DDD0] p-12 text-center space-y-4">
                <p className="font-serif text-2xl text-[#29221F]">
                  No products match those exact filters
                </p>
                <p className="text-sm text-[#29221F]/70">
                  Try clearing one of your selected concerns, brands, or price filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider hover:bg-[#B69A70] transition-colors"
                >
                  Show All 12 Essentials
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {visibleProducts.map((product) => (
                    <article
                      key={product.id}
                      className="group bg-[#FFFFFF] border border-[#E8DDD0] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div>
                        <div className="relative aspect-[4/4] overflow-hidden bg-[#F8F5F0]">
                          <ProductVisual product={product} />
                          <div className="absolute top-3 right-3 flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              aria-label={`Save ${product.name} to wishlist`}
                              className="p-2 bg-[#FFFFFF]/95 text-[#29221F] hover:text-[#B69A70] transition-colors shadow-xs"
                            >
                              <Heart
                                className={`w-4 h-4 ${
                                  isWishlisted(product.id) ? 'fill-[#29221F]' : ''
                                }`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => setQuickViewProduct(product)}
                              aria-label={`Quick view ${product.name}`}
                              className="p-2 bg-[#FFFFFF]/95 text-[#29221F] hover:text-[#B69A70] transition-colors shadow-xs"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#29221F]/60">
                            <span>
                              {product.brand} · {product.category}
                            </span>
                            {product.tag && (
                              <span className="text-[#B69A70] font-medium">{product.tag}</span>
                            )}
                          </div>
                          <h2 className="font-serif text-xl text-[#29221F] leading-snug">
                            <button
                              type="button"
                              onClick={() => setQuickViewProduct(product)}
                              className="text-left hover:text-[#B69A70] transition-colors"
                            >
                              {product.name}
                            </button>
                          </h2>
                          <p className="text-xs text-[#29221F]/70 line-clamp-2 leading-relaxed">
                            {product.shortDescription}
                          </p>
                          <div className="flex items-center justify-between pt-2">
                            <span className="text-base font-medium tabular-nums text-[#29221F]">
                              ${product.price.toFixed(2)}
                            </span>
                            <span className="text-xs text-[#29221F]/65 tabular-nums">
                              {product.rating.toFixed(1)} ★ ({product.reviewCount})
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="px-5 pb-5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="py-2.5 border border-[#E8DDD0] text-[#29221F] text-xs uppercase tracking-wider hover:border-[#29221F] transition-colors"
                        >
                          Quick View
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(product, 1, true)}
                          className="py-2.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-wider hover:bg-[#B69A70] transition-colors"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {hasMore && (
                  <div className="pt-4 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 4)}
                      className="px-8 py-3.5 border border-[#29221F] text-[#29221F] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#29221F] hover:text-[#FFFFFF] transition-colors"
                    >
                      Load More Products ({filteredProducts.length - visibleProducts.length} Remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
