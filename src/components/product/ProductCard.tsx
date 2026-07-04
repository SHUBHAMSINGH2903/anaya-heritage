'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types';
import { categoryMap } from '@/data/categories';
import Badge from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const cat = categoryMap[product.category];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige-50">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Badges */}
          {product.badges && (
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {product.badges.map((b) => (
                <Badge key={b} variant="dark" className="!text-[9px]">
                  {b}
                </Badge>
              ))}
            </div>
          )}

          {/* Hover arrow */}
          <div className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center bg-ivory/95 text-charcoal opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <ArrowUpRight size={14} />
          </div>

          {/* Bottom collection */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] tracking-[0.3em] uppercase text-ivory">
              {product.collection}
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-200">
              View
            </span>
          </div>
        </div>

        <div className="pt-5">
          <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-1.5">
            {cat?.name}
          </div>
          <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-[13px] text-charcoal/55">
            {product.material}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
