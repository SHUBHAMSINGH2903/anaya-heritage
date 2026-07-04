'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import { categoryMap } from '@/data/categories';
import ProductFilters, {
  type FilterState,
} from '@/components/product/ProductFilters';
import ProductGrid from '@/components/product/ProductGrid';
import { SlidersHorizontal } from 'lucide-react';

export default function ProductsListing() {
  const params = useSearchParams();
  const initialCategory = params.get('category') ?? '';
  const groupParam = params.get('group') ?? '';

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    material: '',
    style: '',
    collection: '',
    q: '',
  });
  const [openMobile, setOpenMobile] = useState(false);

  useEffect(() => {
    if (initialCategory && initialCategory !== filters.category) {
      setFilters((f) => ({ ...f, category: initialCategory }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCategory]);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.collection && p.collection !== filters.collection) return false;
      if (filters.material && p.material !== filters.material) return false;
      if (filters.style && p.style !== filters.style) return false;
      if (groupParam === 'decor') {
        const c = categoryMap[p.category];
        if (c?.group !== 'Décor') return false;
      }
      if (q) {
        const hay = `${p.name} ${p.material} ${p.collection} ${p.style} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters, groupParam]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      {/* Mobile toggle */}
      <button
        onClick={() => setOpenMobile((s) => !s)}
        className="lg:hidden inline-flex items-center gap-3 self-start text-[11px] tracking-[0.3em] uppercase text-charcoal border-b border-charcoal/30 py-2"
      >
        <SlidersHorizontal size={14} /> Filters & Sort
      </button>

      <div
        className={`lg:col-span-3 ${
          openMobile ? 'block' : 'hidden'
        } lg:block`}
      >
        <ProductFilters filters={filters} setFilters={setFilters} />
      </div>

      <div className="lg:col-span-9">
        <div className="flex items-center justify-between mb-8">
          <p className="text-[12px] tracking-[0.2em] uppercase text-charcoal/55">
            Showing {filtered.length} of {products.length} pieces
          </p>
        </div>
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
