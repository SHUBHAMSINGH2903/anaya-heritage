'use client';

import { useSearchParams } from 'next/navigation';
import QuoteForm from '@/components/forms/QuoteForm';
import { productMap } from '@/data/products';

export default function RequestQuoteForm() {
  const params = useSearchParams();
  const productSlug = params.get('product') ?? '';
  const prefill = productMap[productSlug]?.name;
  return <QuoteForm prefillProduct={prefill} />;
}
