import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Instagram, Menu, Plus, ShoppingBag, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartPanel } from '@/components/CartPanel';
import { products, type CartItem } from '@/data/products';
import { TeeVisual } from '@/components/TeeVisual';

const categories = ['Home', 'T-Shirts', 'Hoodies', 'Sweatshirts', 'About'];

export default function Home() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [size, setSize] = useState('XL');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [category, setCategory] = useState('Home');
  const product = products[active];

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('hauly-cart');
      if (stored) setCart(JSON.parse(stored) as CartItem[]);
    } catch {
      setCart([]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('hauly-cart', JSON.stringify(cart));
  }, [cart]);

  const changeProduct = (next: number) => {
    setDirection(next > active ? 1 : -1);
    setActive((next + products.length) % products.length);
    setAdded(false);
  };

  const addToCart = () => {
    setCart((old) => [...old, { product, size }]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const selectCategory = (item: string) => {
    setCategory(item);
    setMenuOpen(false);
    if (item === 'T-Shirts') window.setTimeout(() => document.getElementById('product-info')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  };

  return (
    <main className="hauly-app" style={{ backgroundColor: product.background }}>
      <header className="relative z-30 flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <button type="button" className="hauly-logo text-[1.55rem] font-bold" onClick={() => selectCategory('Home')} aria-label="HAULY home" data-testid="button-hauly-logo">HAULY<span className="text-[#8b4f56]">.</span></button>
        <nav className="hauly-nav-pill hidden items-center gap-1 rounded-full p-1 text-[11px] font-semibold tracking-wide md:flex" aria-label="Main navigation">
          {categories.map((item) => <button type="button" key={item} onClick={() => selectCategory(item)} className={`rounded-full px-4 py-2 transition-all ${category === item ? 'bg-[#f5f0e8] shadow-sm' : 'hover:bg-[#f5f0e8]/40'}`} data-testid={`button-category-${item.toLowerCase()}`}>{item}</button>)}
        </nav>
        <div className="flex items-center gap-4">
          <button type="button" className="hidden md:block" aria-label="Account" onClick={() => window.alert('Account sign-in is coming soon.')} data-testid="button-account"><UserRound size={17} strokeWidth={1.5} /></button>
          <button type="button" className="relative" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cart.length} items`} data-testid="button-open-cart"><ShoppingBag size={19} strokeWidth={1.5} />{cart.length > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8b4f56] px-1 font-mono text-[9px] text-white" data-testid="text-cart-badge">{cart.length}</span>}</button>
          <button type="button" className="md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="hauly-menu-panel absolute left-4 right-4 top-[72px] z-20 rounded-xl p-3 md:hidden" aria-label="Mobile navigation">
          {categories.map((item) => <button type="button" key={item} onClick={() => selectCategory(item)} className="block w-full rounded-lg px-4 py-3 text-left text-sm hover:bg-[#252927]/5" data-testid={`button-mobile-category-${item.toLowerCase()}`}>{item}</button>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hauly-hero">
        <div className="hauly-copy max-w-[300px]">
          <p className="hauly-mono mb-5 text-[10px] uppercase tracking-[.3em] opacity-60">Nairobi / everyday uniform</p>
          <h1 className="text-[clamp(3.25rem,6.2vw,6.4rem)] font-semibold leading-[.88] tracking-[-.08em]">Wear<br /><span className="hauly-serif font-medium italic tracking-[-.06em]">Confidence.</span></h1>
          <p className="mt-7 max-w-[230px] text-sm leading-6 opacity-70">Pieces for the days you want to show up fully. Cut with intention, made to move with you.</p>
          <button type="button" onClick={() => selectCategory('T-Shirts')} className="hauly-button group mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em]" data-testid="button-shop-edit">Shop the edit <span className="transition-transform group-hover:translate-x-1"><ArrowRight size={16} /></span></button>
        </div>

        <div className="hauly-product-stage">
          <div className="hauly-product-frame">
            <div className="hauly-product-shadow" />
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div key={product.id} custom={direction} initial={{ opacity: 0, scale: .88, y: 35, x: direction * 20 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0, 8, 0], x: 0 }} exit={{ opacity: 0, scale: .9, y: -25, x: direction * -20 }} transition={{ opacity: { duration: .5 }, scale: { duration: .65, ease: [.22, 1, .36, 1] }, y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' }, x: { duration: .65 } }} className="hauly-product-art"><TeeVisual product={product} /></motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div id="product-info" className="hauly-info flex flex-col justify-end">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={product.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}>
              <p className="hauly-mono text-[10px] uppercase tracking-[.3em] opacity-60">Featured essential / {product.color}</p>
              <h2 className="mt-4 text-2xl font-medium tracking-[-.05em] md:text-3xl" data-testid="text-product-name">{product.name}</h2>
              <div className="mt-3 flex items-baseline gap-3"><span className="text-lg" data-testid="text-product-price">{`KES ${product.price.toLocaleString('en-KE')}`}</span><del className="text-xs opacity-45">{`KES ${product.originalPrice.toLocaleString('en-KE')}`}</del></div>
              <p className="hauly-mono mt-8 text-[10px] uppercase tracking-[.2em] opacity-60">Choose your size</p>
              <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Choose a size">
                {product.sizes.map((itemSize) => <button type="button" role="radio" aria-checked={size === itemSize} key={itemSize} onClick={() => setSize(itemSize)} className={`hauly-button h-9 min-w-11 border px-3 text-[11px] ${size === itemSize ? 'border-[#252927] bg-[#252927] text-[#f5f0e8]' : 'border-[#252927]/25 hover:border-[#252927]'}`} data-testid={`button-size-${itemSize}`}>{itemSize}</button>)}
              </div>
              <button type="button" onClick={addToCart} className="hauly-button mt-5 flex w-full max-w-[280px] items-center justify-between bg-[#252927] px-5 py-4 text-xs font-semibold uppercase tracking-[.14em] text-[#f5f0e8] hover:bg-[#8b4f56]" data-testid="button-add-to-cart"><span>{added ? 'Added to your edit' : 'Add to cart'}</span>{added ? <Plus size={16} /> : <ArrowRight size={16} />}</button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="order-4 mt-8 flex items-center justify-between md:absolute md:bottom-10 md:left-10 md:right-10 md:mt-0">
          <div className="hidden items-center gap-4 text-[10px] uppercase tracking-[.2em] opacity-60 sm:flex"><span>Follow Hauly</span><Instagram size={14} /><span>TikTok</span><span>×</span></div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => changeProduct(active - 1)} aria-label="Previous product" className="hauly-button flex h-10 w-10 items-center justify-center rounded-full border border-[#252927]/25" data-testid="button-previous-product"><ArrowLeft size={16} /></button>
            <span className="hauly-mono text-[10px] opacity-60" data-testid="text-product-index">{String(active + 1).padStart(2, '0')} / 04</span>
            <button type="button" onClick={() => changeProduct(active + 1)} aria-label="Next product" className="hauly-button flex h-10 w-10 items-center justify-center rounded-full border border-[#252927]/25" data-testid="button-next-product"><ArrowRight size={16} /></button>
          </div>
          <div className="flex gap-2" role="tablist" aria-label="Product selector">
            {products.map((item, index) => <button type="button" role="tab" aria-selected={active === index} key={item.id} aria-label={`Select ${item.name}`} onClick={() => changeProduct(index)} className={`hauly-button h-3 w-3 rounded-full border transition-all ${active === index ? 'scale-125 border-[#252927] p-[2px] bg-clip-content' : 'border-transparent'}`} style={{ backgroundColor: item.accent }} data-testid={`button-product-dot-${item.id}`} />)}
          </div>
        </div>
      </section>

      <footer className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-center md:block"><p className="hauly-mono text-[9px] uppercase tracking-[.3em] opacity-45">Dress better.</p><p className="hauly-serif mt-1 text-xl italic opacity-70">Feel better.</p></footer>
      <div className="hauly-grain pointer-events-none fixed inset-0 z-50" aria-hidden="true" />
      <AnimatePresence>{cartOpen && <CartPanel items={cart} onClose={() => setCartOpen(false)} onRemove={(index) => setCart((old) => old.filter((_, itemIndex) => itemIndex !== index))} />}</AnimatePresence>
    </main>
  );
}