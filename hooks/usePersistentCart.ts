// This hook is now simplified since persistence is handled directly in CartContext
import { useCart } from '@/contexts/CartContext';

export function usePersistentCart() {
  return useCart();
}
