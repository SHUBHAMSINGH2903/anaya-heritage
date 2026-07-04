'use client';

import { cn } from '@/lib/utils';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { Search, X } from 'lucide-react';
import { useMemo } from 'react';

export interface FilterState {
  category: string;
  material: string;
  style: string;
  collection: string;
  q: string;
}

interface ProductFiltersProps {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
}

export default function ProductFilters({
  filters,
  setFilters,
}: ProductFiltersProps) {
  const materials = useMemo(
    () => Array.from(new Set(products.map((p) => p.material))).sort(),
    []
  );
  const styles = useMemo(
    () => Array.from(new Set(products.map((p) => p.style))).sort(),
    []
  );
  const cols = useMemo(
    () => Array.from(new Set(products.map((p) => p.collection))).sort(),
    []
  );

  const update = (k: keyof FilterState, v: string) =>
    setFilters({ ...filters, [k]: v });

  const reset = () =>
    setFilters({ category: '', material: '', style: '', collection: '', q: '' });

  const hasActive =
    filters.category || filters.material || filters.style || filters.collection || filters.q;

  return (
    <aside className="lg:sticky lg:top-28 space-y-8">
      <div>
        <label className="label-luxe">Search</label>
        <div className="relative">
          <Search
            size={14}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-charcoal/40"
          />
          <input
            type="text"
            value={filters.q}
            onChange={(e) => update('q', e.target.value)}
            placeholder="By name, material, collection…"
            className="input-luxe pl-6"
          />
        </div>
      </div>

      <FilterGroup
        title="Category"
        items={categories.map((c) => ({ value: c.slug, label: c.name }))}
        value={filters.category}
        onChange={(v) => update('category', v)}
      />

      <FilterGroup
        title="Collection"
        items={cols.map((c) => ({ value: c, label: c }))}
        value={filters.collection}
        onChange={(v) => update('collection', v)}
      />

      <FilterGroup
        title="Material"
        items={materials.map((m) => ({ value: m, label: m }))}
        value={filters.material}
        onChange={(v) => update('material', v)}
      />

      <FilterGroup
        title="Style"
        items={styles.map((s) => ({ value: s, label: s }))}
        value={filters.style}
        onChange={(v) => update('style', v)}
      />

      {hasActive && (
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-charcoal/60 hover:text-gold-600 transition-colors"
        >
          <X size={12} /> Clear all
        </button>
      )}
    </aside>
  );
}

function FilterGroup({
  title,
  items,
  value,
  onChange,
}: {
  title: string;
  items: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="label-luxe mb-3">{title}</div>
      <ul className="space-y-1.5">
        <li>
          <button
            onClick={() => onChange('')}
            className={cn(
              'text-left text-[13px] transition-colors',
              value === ''
                ? 'text-gold-600 font-medium'
                : 'text-charcoal/70 hover:text-charcoal'
            )}
          >
            All
          </button>
        </li>
        {items.map((it) => (
          <li key={it.value}>
            <button
              onClick={() => onChange(it.value)}
              className={cn(
                'text-left text-[13px] transition-colors',
                value === it.value
                  ? 'text-gold-600 font-medium'
                  : 'text-charcoal/70 hover:text-charcoal'
              )}
            >
              {it.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
