import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  Menu,
  Plus,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  color: string;
  price: number;
  originalPrice: number;
  background: string;
  accent: string;
  ink: string;
  sizes: string[];
};

const products: Product[] = [
  { id: 1, name: "Essential Pink Tee", color: "Rose", price: 3200, originalPrice: 4500, background: "#e8a6ab", accent: "#f4c8c5", ink: "#33282c", sizes: ["XL", "2XL", "3XL", "4XL"] },
  { id: 2, name: "Essential Black Tee", color: "Noir", price: 3000, originalPrice: 4200, background: "#b8b9b1", accent: "#d7d7cd", ink: "#202321", sizes: ["XL", "2XL", "3XL", "4XL"] },
  { id: 3, name: "Cream Oversized Tee", color: "Oat", price: 3400, originalPrice: 4700, background: "#dfd1b9", accent: "#f1e9d9", ink: "#3f372f", sizes: ["XL", "2XL", "3XL", "4XL"] },
  { id: 4, name: "Cloud White Tee", color: "Cloud", price: 3100, originalPrice: 4300, background: "#d5ddd9", accent: "#eef2ed", ink: "#263331", sizes: ["XL", "2XL", "3XL", "4XL"] },
];

const money = (value: number) => `KES ${value.toLocaleString("en-KE")}`;

function TeeVisual({ product }: { product: Product }) {
  return (
    <svg viewBox="0 0 520 600" role="img" aria-label={`${product.name} front view`} className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`fabric-${product.id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={product.accent} />
          <stop offset=".5" stopColor={product.accent} />
          <stop offset="1" stopColor={product.background} />
        </linearGradient>
        <filter id={`soft-${product.id}`}><feGaussianBlur stdDeviation="1.8" /></filter>
      </defs>
      <path d="M170 82 78 142l55 116 58-35v248c0 25 20 45 45 45h58c25 0 45-20 45-45V223l58 35 55-116-92-60-54 50h-88l-53-50Z" fill={`url(#fabric-${product.id})`} stroke={product.ink} strokeOpacity=".16" strokeWidth="3" />
      <path d="M214 132c6 23 86 23 92 0" fill="none" stroke={product.ink} strokeOpacity=".23" strokeWidth="5" />
      <path d="M161 101 105 142M359 101l56 41" stroke={product.ink} strokeOpacity=".1" strokeWidth="3" />
      <path d="M146 245c80 17 151 17 228 0" fill="none" stroke={product.ink} strokeOpacity=".08" strokeWidth="2" />
      <text x="260" y="335" fill={product.ink} fillOpacity=".68" fontSize="18" textAnchor="middle" fontFamily="Arial" letterSpacing="4">HAULY</text>
      <text x="260" y="357" fill={product.ink} fillOpacity=".42" fontSize="8" textAnchor="middle" fontFamily="Arial" letterSpacing="2">NAIROBI / EST. 2018</text>
      <path d="M181 468c52 11 111 10 158 0" fill="none" stroke={product.ink} strokeOpacity=".1" strokeWidth="2" filter={`url(#soft-${product.id})`} />
    </svg>
  );
}

function CartPanel({ items, onClose, onRemove }: { items: { product: Product; size: string }[]; onClose: () => void; onRemove: (index: number) => void }) {
  return (
    <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .42, ease: [.22, 1, .36, 1] }} className="fixed inset-y-0 right-0 z-40 w-full max-w-[390px] bg-[#f2eee6] px-7 py-8 text-[#252927] shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#252927]/15 pb-5"><span className="font-mono text-[10px] uppercase tracking-[.25em]">Your edit / {items.length}</span><button onClick={onClose} aria-label="Close cart"><X size={20} /></button></div>
      {items.length === 0 ? <div className="flex h-[70vh] flex-col items-center justify-center text-center"><ShoppingBag size={26} strokeWidth={1.3} /><p className="mt-4 font-serif text-2xl italic">Nothing here yet.</p><p className="mt-2 text-xs text-[#252927]/60">Choose a piece that feels like you.</p></div> :
        <><div className="divide-y divide-[#252927]/15">{items.map((item, index) => <div className="flex gap-4 py-5" key={`${item.product.id}-${index}`}><div className="h-24 w-20 rounded-sm p-2" style={{ background: item.product.background }}><TeeVisual product={item.product} /></div><div className="flex-1"><div className="flex justify-between gap-2"><p className="text-sm">{item.product.name}</p><button className="text-[#252927]/45" onClick={() => onRemove(index)} aria-label="Remove item"><X size={14} /></button></div><p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#252927]/55">Size {item.size}</p><p className="mt-3 text-sm">{money(item.product.price)}</p></div></div>)}</div><button className="mt-8 flex w-full items-center justify-between bg-[#252927] px-5 py-4 text-sm text-[#f2eee6] transition-transform hover:scale-[1.01]"><span>Checkout</span><ArrowRight size={17} /></button></>}
    </motion.div>
  );
}

export function HaulyHomepage() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [size, setSize] = useState("XL");
  const [cart, setCart] = useState<{ product: Product; size: string }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [category, setCategory] = useState("Home");
  const product = products[active];

  useEffect(() => {
    const stored = window.localStorage.getItem("hauly-cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);
  useEffect(() => { window.localStorage.setItem("hauly-cart", JSON.stringify(cart)); }, [cart]);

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

  return (
    <main className="min-h-[100dvh] overflow-hidden font-sans text-[#252927]" style={{ backgroundColor: product.background, transition: "background-color 900ms ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;1,500&display=swap');
        .hauly-serif{font-family:'Playfair Display',serif}.hauly-mono{font-family:'DM Mono',monospace}
        @keyframes hauly-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}} @keyframes hauly-shadow{0%,100%{transform:scaleX(1);opacity:.25}50%{transform:scaleX(.83);opacity:.16}}
      `}</style>
      <header className="relative z-20 flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <button className="text-[1.55rem] font-bold tracking-[-.08em]" onClick={() => setCategory("Home")}>HAULY<span className="text-[#8b4f56]">.</span></button>
        <nav className="hidden items-center gap-1 rounded-full bg-[#f5f0e8]/25 p-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm md:flex">{["Home", "T-Shirts", "Hoodies", "Sweatshirts", "About"].map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 transition-all ${category === item ? "bg-[#f5f0e8] shadow-sm" : "hover:bg-[#f5f0e8]/40"}`}>{item}</button>)}</nav>
        <div className="flex items-center gap-4"><button className="hidden md:block" aria-label="Account"><UserRound size={17} strokeWidth={1.5} /></button><button className="relative" onClick={() => setCartOpen(true)} aria-label="Open cart"><ShoppingBag size={19} strokeWidth={1.5} />{cart.length > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8b4f56] px-1 font-mono text-[9px] text-white">{cart.length}</span>}</button><button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
      </header>
      <AnimatePresence>{menuOpen && <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-4 right-4 top-[72px] z-30 rounded-xl bg-[#f5f0e8] p-3 shadow-xl md:hidden">{["Home", "T-Shirts", "Hoodies", "Sweatshirts", "About"].map(item => <button key={item} onClick={() => { setCategory(item); setMenuOpen(false); }} className="block w-full rounded-lg px-4 py-3 text-left text-sm hover:bg-[#252927]/5">{item}</button>)}</motion.nav>}</AnimatePresence>

      <section className="relative mx-auto grid min-h-[calc(100dvh-82px)] max-w-[1440px] grid-cols-1 items-center px-5 pb-8 md:grid-cols-[.85fr_1.25fr_.85fr] md:px-10 md:pb-14">
        <div className="order-2 max-w-[300px] pb-2 md:order-1 md:pb-16"><p className="hauly-mono mb-5 text-[10px] uppercase tracking-[.3em] opacity-60">Nairobi / everyday uniform</p><h1 className="text-[clamp(3.25rem,6.2vw,6.4rem)] font-semibold leading-[.88] tracking-[-.08em]">Wear<br /><span className="hauly-serif font-medium italic tracking-[-.06em]">Confidence.</span></h1><p className="mt-7 max-w-[230px] text-sm leading-6 opacity-70">Pieces for the days you want to show up fully. Cut with intention, made to move with you.</p><button onClick={() => { setCategory("T-Shirts"); document.getElementById("product-info")?.scrollIntoView({ behavior: "smooth" }); }} className="group mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em]">Shop the edit <span className="transition-transform group-hover:translate-x-1"><ArrowRight size={16} /></span></button></div>
         <div className="order-1 flex min-h-[390px] items-center justify-center md:order-2 md:min-h-[640px]"><div className="relative h-[390px] w-[min(77vw,500px)] md:h-[570px] md:w-[min(42vw,540px)]"><div className="absolute bottom-[8%] left-1/2 h-8 w-[58%] -translate-x-1/2 rounded-[50%] bg-[#6d5650]/40 blur-2xl" style={{ animation: "hauly-shadow 4.5s ease-in-out infinite" }} /><AnimatePresence initial={false} custom={direction} mode="wait"><motion.div key={product.id} custom={direction} initial={{ opacity: 0, scale: .88, y: 35, x: direction * 20 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0, 8, 0], x: 0 }} exit={{ opacity: 0, scale: .9, y: -25, x: direction * -20 }} transition={{ opacity: { duration: .5 }, scale: { duration: .65, ease: [.22, 1, .36, 1] }, y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" }, x: { duration: .65 } }} className="absolute inset-0 z-10"><TeeVisual product={product} /></motion.div></AnimatePresence></div></div>
        <div id="product-info" className="order-3 flex flex-col justify-end md:pb-16 md:pl-10"><AnimatePresence mode="wait" initial={false}><motion.div key={product.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}><p className="hauly-mono text-[10px] uppercase tracking-[.3em] opacity-60">Featured essential / {product.color}</p><h2 className="mt-4 text-2xl font-medium tracking-[-.05em] md:text-3xl">{product.name}</h2><div className="mt-3 flex items-baseline gap-3"><span className="text-lg">{money(product.price)}</span><del className="text-xs opacity-45">{money(product.originalPrice)}</del></div><p className="hauly-mono mt-8 text-[10px] uppercase tracking-[.2em] opacity-60">Choose your size</p><div className="mt-3 flex gap-2">{product.sizes.map(s => <button key={s} onClick={() => setSize(s)} className={`h-9 min-w-11 border px-3 text-[11px] transition-all ${size === s ? "border-[#252927] bg-[#252927] text-[#f5f0e8]" : "border-[#252927]/25 hover:border-[#252927]"}`}>{s}</button>)}</div><button onClick={addToCart} className="mt-5 flex w-full max-w-[280px] items-center justify-between bg-[#252927] px-5 py-4 text-xs font-semibold uppercase tracking-[.14em] text-[#f5f0e8] transition-all hover:bg-[#8b4f56] active:scale-[.98]"><span>{added ? "Added to your edit" : "Add to cart"}</span>{added ? <Plus size={16} /> : <ArrowRight size={16} />}</button></motion.div></AnimatePresence></div>

        <div className="order-4 mt-8 flex items-center justify-between md:absolute md:bottom-10 md:left-10 md:right-10 md:mt-0"><div className="hidden items-center gap-4 text-[10px] uppercase tracking-[.2em] opacity-60 sm:flex"><span>Follow Hauly</span><Instagram size={14} /><span>TikTok</span><span>×</span></div><div className="flex items-center gap-3"><motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: .94 }} onClick={() => changeProduct(active - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252927]/25"><ArrowLeft size={16} /></motion.button><span className="hauly-mono text-[10px] opacity-60">{String(active + 1).padStart(2, "0")} / 04</span><motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: .94 }} onClick={() => changeProduct(active + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252927]/25"><ArrowRight size={16} /></motion.button></div><div className="flex gap-2">{products.map((item, index) => <button key={item.id} aria-label={`Select ${item.name}`} onClick={() => changeProduct(index)} className={`h-3 w-3 rounded-full border transition-all ${active === index ? "scale-125 border-[#252927] p-[2px] bg-clip-content" : "border-transparent"}`} style={{ backgroundColor: item.accent }} />)}</div></div>
      </section>
      <footer className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-center md:block"><p className="hauly-mono text-[9px] uppercase tracking-[.3em] opacity-45">Dress better.</p><p className="hauly-serif mt-1 text-xl italic opacity-70">Feel better.</p></footer>
      <AnimatePresence>{cartOpen && <CartPanel items={cart} onClose={() => setCartOpen(false)} onRemove={(index) => setCart((old) => old.filter((_, i) => i !== index))} />}</AnimatePresence>
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[.035]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\")" }} />
    </main>
  );
}