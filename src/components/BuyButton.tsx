import { ShoppingBag } from 'lucide-react';
import { buyHref, buyIsExternal } from '@/config';

type Props = {
  /** `small` is the compact version used in the header. */
  size?: 'regular' | 'small';
  /** `inverse` is for dark or blue backgrounds. */
  tone?: 'solid' | 'inverse';
  className?: string;
  onClick?: () => void;
};

export default function BuyButton({ size = 'regular', tone = 'solid', className = '', onClick }: Props) {
  const classes = ['btn-buy', size === 'small' && 'btn-buy--small', tone === 'inverse' && 'btn-buy--inverse', className]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={buyHref}
      onClick={onClick}
      className={classes}
      {...(buyIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <ShoppingBag size={size === 'small' ? 15 : 18} strokeWidth={2.25} aria-hidden="true" />
      Buy Now
    </a>
  );
}
