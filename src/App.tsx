import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, X, Menu, Filter, ArrowRight, Instagram, Twitter, Facebook } from 'lucide-react';
import { WATCHES, Watch } from './data/watches';

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<{ watch: Watch; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = ["All", ...Array.from(new Set(WATCHES.map(w => w.category)))];

  const filteredWatches = useMemo(() => {
    return WATCHES.filter(watch => {
      const matchesSearch = watch.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           watch.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || watch.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (watch: Watch) => {
    setCart(prev => {
      const existing = prev.find(item => item.watch.id === watch.id);
      if (existing) {
        return prev.map(item => item.watch.id === watch.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { watch, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.watch.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.watch.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#c5a059] selection:text-black">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-serif tracking-widest uppercase">Chronos</span>
          <span className="text-xs text-[#c5a059] tracking-[0.3em] font-medium uppercase mt-1">Elite</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest text-white/60">
          <a href="#" className="hover:text-[#c5a059] transition-colors">Collection</a>
          <a href="#" className="hover:text-[#c5a059] transition-colors">Boutiques</a>
          <a href="#" className="hover:text-[#c5a059] transition-colors">Heritage</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="SEARCH COLLECTION"
              className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-xs tracking-widest focus:outline-none focus:border-[#c5a059] transition-colors w-48 lg:w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#c5a059] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6 md:hidden cursor-pointer" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            className="fixed inset-0 bg-[#0a0a0a] z-[100] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="text-2xl font-serif tracking-widest uppercase">Chronos</span>
              <X className="w-8 h-8 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
            <div className="flex flex-col gap-8 text-2xl font-serif">
              <a href="#" className="hover:text-[#c5a059]" onClick={() => setIsMobileMenuOpen(false)}>Collection</a>
              <a href="#" className="hover:text-[#c5a059]" onClick={() => setIsMobileMenuOpen(false)}>Boutiques</a>
              <a href="#" className="hover:text-[#c5a059]" onClick={() => setIsMobileMenuOpen(false)}>Heritage</a>
              <a href="#" className="hover:text-[#c5a059]" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="mt-auto border-t border-white/10 pt-8 text-[#c5a059] tracking-widest text-xs uppercase font-medium">
              Fine Watchmaking Since 1884
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Watch"
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse"
            style={{ animationDuration: '8s' }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <h2 className="text-[#c5a059] text-xs tracking-[0.5em] uppercase mb-4 font-medium">Fine Watchmaking Since 1884</h2>
          <h1 className="text-5xl md:text-8xl font-serif mb-8 tracking-tight">The Art of <br/>Precision</h1>
          <p className="text-white/60 max-w-xl mx-auto mb-10 text-lg leading-relaxed font-light">
            Discover a legacy of timeless craftsmanship and Swiss excellence. Our curated collection represents the pinnacle of horological achievement.
          </p>
          <button className="px-10 py-4 bg-[#c5a059] text-black font-semibold text-sm uppercase tracking-widest hover:bg-[#d4b574] transition-all transform hover:scale-105">
            Explore Collection
          </button>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 text-xs tracking-[0.2em] uppercase transition-all border ${
                selectedCategory === cat 
                ? "bg-white text-black border-white" 
                : "border-white/20 text-white/60 hover:border-white/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Watch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredWatches.map((watch, index) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              key={watch.id}
              className="group"
            >
              <div 
                className="relative aspect-[4/5] bg-white/5 overflow-hidden mb-6 cursor-pointer"
                onClick={() => setSelectedWatch(watch)}
              >
                <img 
                  src={watch.image} 
                  alt={watch.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-6 py-3 border border-white text-xs uppercase tracking-widest backdrop-blur-sm">View Details</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs text-[#c5a059] tracking-widest uppercase mb-1">{watch.brand}</h3>
                  <h4 className="text-xl font-serif mb-2 tracking-wide group-hover:text-[#c5a059] transition-colors">{watch.name}</h4>
                  <p className="text-white/40 text-sm font-light mb-4 line-clamp-1">{watch.description}</p>
                </div>
                <span className="text-lg font-serif">
                  ${watch.price.toLocaleString()}
                </span>
              </div>
              <button 
                onClick={() => addToCart(watch)}
                className="w-full py-3 border border-white/10 hover:border-[#c5a059] hover:text-[#c5a059] transition-all text-xs uppercase tracking-widest"
              >
                Add to Collection
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <span className="text-2xl font-serif tracking-widest uppercase">Chronos</span>
              <span className="text-xs text-[#c5a059] tracking-[0.3em] font-medium uppercase mt-1">Elite</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
              We specialize in the acquisition and sale of the world's finest timepieces. Our experts ensure each watch meets our rigorous standards of quality and authenticity.
            </p>
            <div className="flex gap-4">
              <Instagram className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h5 className="text-xs tracking-widest uppercase mb-8 font-medium">Boutique</h5>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Our Showrooms</li>
              <li className="hover:text-white cursor-pointer transition-colors">Private Viewing</li>
              <li className="hover:text-white cursor-pointer transition-colors">Authenticity Check</li>
              <li className="hover:text-white cursor-pointer transition-colors">Bespoke Orders</li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs tracking-widest uppercase mb-8 font-medium">Connect</h5>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Contact Expert</li>
              <li className="hover:text-white cursor-pointer transition-colors">Newsletter</li>
              <li className="hover:text-white cursor-pointer transition-colors">Support</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-white/20 text-[10px] tracking-[0.3em] uppercase pt-10 border-t border-white/5">
          &copy; 2024 Chronos Elite. All Rights Reserved.
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0d0d0d] z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <h3 className="text-xl font-serif flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5" /> Your Collection
                </h3>
                <X className="w-6 h-6 cursor-pointer text-white/40 hover:text-white" onClick={() => setIsCartOpen(false)} />
              </div>

              <div className="flex-1 overflow-y-auto space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-white/40 mb-6 font-light">Your collection is currently empty.</p>
                    <button onClick={() => setIsCartOpen(false)} className="text-[#c5a059] text-xs tracking-widest uppercase underline underline-offset-4">Browse Watches</button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.watch.id} className="flex gap-4 items-center">
                      <div className="w-20 h-20 bg-white/5 shrink-0 overflow-hidden">
                        <img src={item.watch.image} alt={item.watch.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium tracking-wide mb-1">{item.watch.name}</h4>
                        <p className="text-xs text-[#c5a059] mb-2">{item.watch.brand}</p>
                        <p className="text-sm font-serif">${item.watch.price.toLocaleString()} x {item.quantity}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.watch.id)}
                        className="text-white/20 hover:text-white transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="mt-auto pt-8 border-t border-white/10">
                  <div className="flex justify-between text-lg mb-6">
                    <span className="font-light tracking-widest uppercase text-xs text-white/40">Total Value</span>
                    <span className="font-serif">${cartTotal.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full py-4 bg-white text-black font-semibold text-xs tracking-[0.2em] uppercase hover:bg-white/90 transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Watch Detail Modal */}
      <AnimatePresence>
        {selectedWatch && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWatch(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative bg-black w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setSelectedWatch(null)}
                className="absolute top-6 right-6 z-10 text-white/40 hover:text-white"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-[40vh] md:h-[80vh] overflow-hidden">
                  <img src={selectedWatch.image} alt={selectedWatch.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8 md:p-16 flex flex-col">
                  <div>
                    <h3 className="text-[#c5a059] text-sm tracking-[0.5em] uppercase mb-4 font-semibold">{selectedWatch.brand}</h3>
                    <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight tracking-wide">{selectedWatch.name}</h2>
                    <p className="text-white/60 mb-8 leading-relaxed text-lg font-light">
                      {selectedWatch.description}
                    </p>
                    
                    <div className="space-y-4 mb-12">
                      <h4 className="text-xs tracking-widest uppercase text-[#c5a059] font-bold">Specifications</h4>
                      <ul className="grid grid-cols-2 gap-4">
                        {selectedWatch.specs.map(spec => (
                          <li key={spec} className="flex items-center gap-3 text-sm text-white/40">
                            <div className="w-1.5 h-1.5 bg-[#c5a059] rounded-full" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-8">
                    <div>
                      <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">Value</p>
                      <p className="text-3xl font-serif">${selectedWatch.price.toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={() => {
                        addToCart(selectedWatch);
                        setSelectedWatch(null);
                      }}
                      className="px-10 py-4 bg-white text-black font-semibold text-xs tracking-[0.2em] uppercase hover:bg-white/90 transition-colors"
                    >
                      Acquire Timepiece
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Simulation */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-[#0a0a0a] backdrop-blur-2xl"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="relative bg-[#111] w-full max-w-2xl p-12 text-center"
            >
              <div className="w-20 h-20 bg-[#c5a059] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(197,160,89,0.3)]">
                <ShoppingBag className="w-10 h-10 text-black" />
              </div>
              <h2 className="text-4xl font-serif mb-6 tracking-wide">Finalizing Your Collection</h2>
              <p className="text-white/40 mb-12 text-lg font-light leading-relaxed">
                Thank you for choosing Chronos Elite. Our master horologists will now prepare your shipment with the utmost care and precision. An expert concierge will contact you shortly to arrange secure delivery.
              </p>
              
              <div className="bg-white/5 p-6 rounded-lg mb-12 flex justify-between items-center">
                <div className="text-left">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">Transaction Value</p>
                  <p className="text-2xl font-serif text-[#c5a059]">${cartTotal.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">Items</p>
                  <p className="text-2xl font-serif">{cart.reduce((a, b) => a + b.quantity, 0)}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsCheckoutOpen(false)}
                  className="flex-1 py-4 border border-white/10 hover:border-white/40 transition-colors text-xs tracking-widest uppercase font-medium"
                >
                  Return to Boutique
                </button>
                <button 
                  onClick={() => {
                    setCart([]);
                    setIsCheckoutOpen(false);
                    alert("Order Confirmed. Thank you for your patronage.");
                  }}
                  className="flex-1 py-4 bg-[#c5a059] text-black font-bold text-xs tracking-widest uppercase hover:bg-[#d4b574] transition-all shadow-[0_10px_30px_rgba(197,160,89,0.2)]"
                >
                  Complete Order
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

