import { ShoppingBag } from 'lucide-react';
import { useSettings } from '@/settings-context';

type Props = {
  /** `small` is the compact version used in the header. */
  size?: 'regular' | 'small';
  /** `inverse` is for dark or blue backgrounds. */
  tone?: 'solid' | 'inverse';
  className?: string;
  onClick?: () => void;
};

export default function BuyButton({ size = 'regular', tone = 'solid', className = '', onClick }: Props) {
  const { buyUrl } = useSettings();
  const classes = ['btn-buy', size === 'small' && 'btn-buy--small', tone === 'inverse' && 'btn-buy--inverse', className]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      // Until the store link is set, Buy Now scrolls to the book description.
      href={buyUrl || '#book'}
      onClick={onClick}
      className={classes}
      {...(buyUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <ShoppingBag size={size === 'small' ? 15 : 18} strokeWidth={2.25} aria-hidden="true" />
      Buy Now
    </a>
  );
}
