import { useEffect, useMemo, useState } from 'react';
import { FiSearch, FiShoppingBag } from 'react-icons/fi';
import { apiRequest } from '../lib/api';
import { useStore } from '../context/StoreContext';
import LoadingPanel from '../components/LoadingPanel';
import Alert from '../components/Alert';

export default function Product() {
  const [catalog, setCatalog] = useState({ products: [], categories: [] });
  const [filters, setFilters] = useState({ search: '', category: 'All' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addedId, setAddedId] = useState(null);
  const { addToCart, cartCount, cartReady } = useStore();

  useEffect(() => {
    setLoading(true);
    apiRequest('/products')
      .then(setCatalog)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    return catalog.products.filter((product) => {
      const matchesSearch =
        filters.search.trim() === '' ||
        [product.title, product.author, product.category]
          .join(' ')
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      const matchesCategory =
        filters.category === 'All' || product.category === filters.category;

      return matchesSearch && matchesCategory;
    });
  }, [catalog.products, filters]);

  return (
    <section className="page-shell">
      {/* Search & filter bar */}
      <div className="panel p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
          <label className="relative block">
            {/* <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5b7088]" /> */}
            <input
              className="field pl-14 gap-5"
              placeholder="Search by title, author, or category"
              value={filters.search}
              onChange={(e) => setFilters((c) => ({ ...c, search: e.target.value }))}
            />
          </label>

          <select
            className="field"
            value={filters.category}
            onChange={(e) => setFilters((c) => ({ ...c, category: e.target.value }))}
          >
            <option value="All">All categories</option>
            {catalog.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <Alert type="error">
          {error}
        </Alert>
      )}

      {loading ? (
        <LoadingPanel message="Loading the catalog..." />
      ) : filteredProducts.length === 0 ? (
        <div className="panel p-10 text-center text-[#5b7088]">
          No books match your search. Try a different keyword or category.
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
          {filteredProducts.map((product, index) => (
            <article
              key={product.id}
              className="h-[480px] flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden"
            >
              {/* Cover */}
              <div
                className={`h-[180px] shrink-0 flex items-center justify-center overflow-hidden ${index % 3 === 0
                  ? 'bg-[#fff1dc]'
                  : index % 3 === 1
                    ? 'bg-[#d7f2f5]'
                    : 'bg-[#fde5e8]'
                  }`}
              >
                {product.cover_url ? (
                  <img
                    src={product.cover_url}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FiShoppingBag size={44} color="#123458" />
                )}
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col gap-3 p-4 min-h-0">

                {/* Title + Price */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-black text-[#123458] leading-snug line-clamp-2">
                      {product.title}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-[#5b7088] truncate">
                      {product.author}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
                    ${Number(product.price).toFixed(2)}
                  </span>
                </div>

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700">
                    {product.category}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
                    {product.inventory} available
                  </span>
                </div>

                {/* Description */}
                <p className="flex-1 min-h-0 text-xs leading-relaxed text-[#5b7088] line-clamp-3">
                  {product.description}
                </p>

                {/* Button */}
                <button
                  type="button"
                  className="mt-auto shrink-0 w-full py-2.5 text-sm font-semibold text-[#123458] border border-[#123458] rounded-xl hover:bg-[#123458] hover:text-white active:scale-95 transition-all duration-150"
                  disabled={!cartReady}
                  onClick={() => {
                    if (!cartReady) {
                      return;
                    }

                    addToCart(product);
                    setAddedId(product.id);
                    window.setTimeout(() => setAddedId(null), 1200);
                  }}
                >
                  {cartReady ? 'Add to Cart' : 'Preparing cart...'}
                </button>

                {/* Added feedback */}
                {addedId === product.id && (
                  <div className="text-center text-xs font-bold text-emerald-600">
                    ✓ Added to your cart
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
