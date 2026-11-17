import { ShoppingBag } from 'lucide-react';
import { buyHref, buyIsExternal } from '@/config';

export default function BuyButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={buyHref}
      className={`btn-buy ${className}`}
      {...(buyIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <ShoppingBag size={18} strokeWidth={2.25} aria-hidden="true" />
      Buy Now
    </a>
  );
}
