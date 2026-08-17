import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import type { CartItem } from '@/data/products';
import { money } from '@/data/products';
import { TeeVisual } from '@/components/TeeVisual';

type CartPanelProps = {
  items: CartItem[];
  onClose: () => void;
  onRemove: (index: number) => void;
};

export function CartPanel({ items, onClose, onRemove }: CartPanelProps) {
  const total = items.reduce((sum, item) => sum + item.product.price, 0);
  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-40 hauly-cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden="true" />
      <motion.aside className="hauly-cart-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-[390px] flex-col px-7 py-8 text-[#252927]" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .42, ease: [.22, 1, .36, 1] }} aria-label="Shopping cart">
        <div className="flex items-center justify-between border-b border-[#252927]/15 pb-5">
          <span className="hauly-mono text-[10px] uppercase tracking-[.25em]" data-testid="text-cart-count">Your edit / {items.length}</span>
          <button type="button" onClick={onClose} aria-label="Close cart" data-testid="button-close-cart" className="hauly-button p-1"><X size={20} strokeWidth={1.5} /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center" data-testid="empty-cart">
            <ShoppingBag size={26} strokeWidth={1.3} />
            <p className="hauly-serif mt-4 text-2xl italic">Nothing here yet.</p>
            <p className="mt-2 text-xs text-[#252927]/60">Choose a piece that feels like you.</p>
            <button type="button" onClick={onClose} className="hauly-button mt-7 border-b border-[#252927] pb-1 text-[10px] font-semibold uppercase tracking-[.2em]" data-testid="button-continue-shopping">Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="divide-y divide-[#252927]/15 overflow-y-auto" data-testid="cart-items">
              {items.map((item, index) => (
                <div className="flex gap-4 py-5" key={`${item.product.id}-${index}`} data-testid={`cart-item-${item.product.id}-${index}`}>
                  <div className="h-24 w-20 shrink-0 rounded-sm p-2" style={{ background: item.product.background }}><TeeVisual product={item.product} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2"><p className="text-sm leading-5">{item.product.name}</p><button type="button" className="hauly-button shrink-0 text-[#252927]/45" onClick={() => onRemove(index)} aria-label={`Remove ${item.product.name}`} data-testid={`button-remove-item-${item.product.id}-${index}`}><X size={14} /></button></div>
                    <p className="hauly-mono mt-2 text-[10px] uppercase tracking-widest text-[#252927]/55">Size {item.size}</p>
                    <p className="mt-3 text-sm">{money(item.product.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto border-t border-[#252927]/15 pt-5">
              <div className="mb-5 flex items-baseline justify-between"><span className="hauly-mono text-[10px] uppercase tracking-[.2em] opacity-60">Subtotal</span><span className="text-lg">{money(total)}</span></div>
              <button type="button" onClick={() => window.alert('Checkout is coming soon. Your edit is saved locally.')} className="hauly-button flex w-full items-center justify-between bg-[#252927] px-5 py-4 text-sm text-[#f2eee6] hover:bg-[#8b4f56]" data-testid="button-checkout"><span>Checkout</span><ArrowRight size={17} /></button>
              <p className="mt-3 text-center text-[10px] opacity-45">Shipping calculated at checkout.</p>
            </div>
          </>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}