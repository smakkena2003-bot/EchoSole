import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ShoppingBag, MapPin, Shield, Activity, 
  Smartphone, Globe, ChevronRight, Zap, Play, CheckCircle, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, PRODUCTS } from './constants';
import { Page, CartItem, Product } from './types';
import { ChatWidget } from './components/ChatWidget';

// --- Sub-Components (Inline for brevity as per instructions to minimize files while maintaining clean code) ---

const Navbar: React.FC<{ 
  currentPage: Page, 
  setPage: (p: Page) => void,
  cartCount: number,
  openCart: () => void
}> = ({ currentPage, setPage, cartCount, openCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-dark-bg/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-2xl font-display font-black tracking-tighter text-white cursor-pointer flex items-center gap-2"
          onClick={() => setPage(Page.HOME)}
        >
          <span className="text-neon-blue">ECHO</span>SOLES
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <button
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-neon-blue ${
                currentPage === link.value ? 'text-neon-blue' : 'text-gray-300'
              }`}
            >
              {link.label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer group" onClick={openCart}>
             <ShoppingBag className="text-white group-hover:text-neon-blue transition" size={24} />
             {cartCount > 0 && (
               <span className="absolute -top-2 -right-2 bg-neon-blue text-black text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                 {cartCount}
               </span>
             )}
          </div>
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="fixed inset-0 bg-dark-bg z-50 flex flex-col p-8"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setMobileMenuOpen(false)} className="text-white"><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map(link => (
                <button
                  key={link.value}
                  onClick={() => { setPage(link.value); setMobileMenuOpen(false); }}
                  className="text-2xl font-display font-bold text-white text-left hover:text-neon-blue"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection: React.FC<{ setPage: (p: Page) => void }> = ({ setPage }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dark-bg">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 border border-neon-blue/30 rounded-full text-neon-blue text-xs tracking-[0.2em] font-bold mb-6 bg-neon-blue/5">
            FUTURE OF FOOTWEAR
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-white mb-6 leading-tight">
            EVERY STEP <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">SMARTER</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Integrated GPS, fall detection, and health analytics. EchoSoles isn't just a shoe. It's your co-pilot.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={() => setPage(Page.PRODUCTS)}
              className="px-8 py-4 bg-neon-blue text-black font-bold font-sans tracking-wide hover:bg-white transition-all transform hover:scale-105 skew-x-[-10deg]"
            >
              <span className="skew-x-[10deg] inline-block">EXPLORE MODELS</span>
            </button>
            <button 
              onClick={() => setPage(Page.APP)}
              className="px-8 py-4 bg-transparent border border-white text-white font-bold font-sans tracking-wide hover:bg-white/10 transition-all skew-x-[-10deg]"
            >
              <span className="skew-x-[10deg] inline-block">VIEW THE APP</span>
            </button>
          </div>
        </motion.div>

        {/* Floating Shoe Visual */}
        <motion.div 
          className="mt-16 relative w-full max-w-2xl aspect-[16/9]"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
           {/* Placeholder for 3D Model */}
           <img 
            src="https://picsum.photos/id/103/1200/800" 
            alt="Hero Shoe" 
            className="w-full h-full object-cover rounded-2xl shadow-2xl border border-white/10 opacity-80"
          />
           
           {/* Floating Tech Nodes */}
           <div className="absolute top-10 right-10 flex items-center gap-2 bg-black/60 backdrop-blur border border-neon-blue px-3 py-1 rounded-full animate-bounce">
              <MapPin size={14} className="text-neon-blue" />
              <span className="text-xs text-white">GPS Active</span>
           </div>
           <div className="absolute bottom-20 left-10 flex items-center gap-2 bg-black/60 backdrop-blur border border-neon-green px-3 py-1 rounded-full animate-bounce" style={{ animationDelay: '1s' }}>
              <Zap size={14} className="text-neon-green" />
              <span className="text-xs text-white">Battery 98%</span>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProductSection: React.FC<{ addToCart: (p: Product) => void }> = ({ addToCart }) => {
  return (
    <div className="py-20 bg-dark-bg min-h-screen">
       <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-white mb-4">THE LINEUP</h2>
            <p className="text-gray-400">Precision engineered for every generation.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -10 }}
                className="bg-dark-surface rounded-2xl overflow-hidden border border-white/5 group relative"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-surface to-transparent z-10"></div>
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs text-white border border-white/10">
                    {product.batteryLife} Battery
                  </div>
                </div>
                
                <div className="p-6 relative z-20">
                  <div className="text-neon-blue text-xs font-bold tracking-widest mb-2">{product.category.toUpperCase()} SERIES</div>
                  <h3 className="font-display text-2xl text-white mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 h-12 overflow-hidden">{product.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.slice(0, 2).map((feat, i) => (
                      <span key={i} className="text-[10px] bg-white/5 px-2 py-1 rounded text-gray-300">{feat}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-white">₹{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-neon-blue text-black px-4 py-2 rounded-lg font-bold hover:bg-white transition flex items-center gap-2"
                    >
                      <ShoppingBag size={16} /> ADD
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
       </div>
    </div>
  );
};

const TechnologyPage: React.FC = () => {
  const techs = [
    { title: "LivePath GPS™", icon: <MapPin className="text-neon-blue" />, desc: "Real-time accuracy within 1 meter. Integrates with Google Maps for seamless navigation assistance." },
    { title: "GuardSense™", icon: <Shield className="text-neon-purple" />, desc: "Advanced accelerometer and gyroscope algorithms detect sudden falls and auto-trigger SOS." },
    { title: "MotionIQ™", icon: <Activity className="text-neon-green" />, desc: "Gait analysis engine that monitors posture and fatigue levels, suggesting breaks via haptic feedback." },
    { title: "SmartStep App", icon: <Smartphone className="text-white" />, desc: "The central nervous system of your EchoSoles. Track family, health stats, and battery life instantly." }
  ];

  return (
    <div className="pt-24 pb-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-12 text-center">CORE TECHNOLOGY</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {techs.map((tech, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-dark-surface/50 border border-white/5 p-8 rounded-3xl flex gap-6 hover:border-neon-blue/50 transition-colors"
            >
              <div className="p-4 bg-white/5 rounded-2xl h-fit">
                {React.cloneElement(tech.icon as React.ReactElement<any>, { size: 32 })}
              </div>
              <div>
                <h3 className="font-display text-2xl text-white mb-3">{tech.title}</h3>
                <p className="text-gray-400 leading-relaxed">{tech.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Interactive Block Placeholder */}
        <div className="mt-20 rounded-3xl overflow-hidden relative h-96 border border-white/10 group">
          <img src="https://picsum.photos/id/56/1600/600" alt="Tech" className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition duration-700" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
               <div className="w-20 h-20 rounded-full border-2 border-neon-blue flex items-center justify-center mx-auto mb-4 animate-pulse">
                 <div className="w-16 h-16 bg-neon-blue rounded-full opacity-20 animate-ping"></div>
               </div>
               <h3 className="text-white font-display text-xl">SENSOR FUSION ACTIVE</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-dark-bg">
      <div className="container mx-auto px-6">
         <div className="max-w-4xl mx-auto">
           <h1 className="font-display text-5xl text-white mb-8">BORN IN INDIA.<br/>ENGINEERED FOR THE PLANET.</h1>
           <p className="text-xl text-gray-300 mb-12 leading-relaxed">
             EchoSoles began in Hyderabad with a simple question: Why are our most essential wearables—our shoes—the least intelligent? 
             We combined Indian software prowess with ergonomic design to create a shoe that protects, guides, and empowers.
           </p>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
             <div className="bg-dark-card p-8 rounded-2xl border-l-4 border-neon-blue">
               <h3 className="text-white text-xl font-bold mb-2">Our Mission</h3>
               <p className="text-gray-400">To reimagine movement with safety-led innovation, ensuring no journey is taken alone.</p>
             </div>
             <div className="bg-dark-card p-8 rounded-2xl border-l-4 border-neon-purple">
               <h3 className="text-white text-xl font-bold mb-2">Our Vision</h3>
               <p className="text-gray-400">To become the world's most trusted smart footwear brand by 2030.</p>
             </div>
           </div>

           <div className="relative border-l border-white/10 pl-8 space-y-12">
             <div className="relative">
               <div className="absolute -left-[37px] top-0 w-4 h-4 bg-neon-blue rounded-full"></div>
               <span className="text-neon-blue font-mono text-sm">2023</span>
               <h4 className="text-white text-lg font-bold">Concept & Prototyping</h4>
             </div>
             <div className="relative">
               <div className="absolute -left-[37px] top-0 w-4 h-4 bg-gray-600 rounded-full"></div>
               <span className="text-neon-blue font-mono text-sm">2024</span>
               <h4 className="text-white text-lg font-bold">India Launch</h4>
             </div>
             <div className="relative">
               <div className="absolute -left-[37px] top-0 w-4 h-4 bg-gray-600 rounded-full"></div>
               <span className="text-neon-blue font-mono text-sm">2025</span>
               <h4 className="text-white text-lg font-bold">Global Expansion (USA, UK, UAE)</h4>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}

const GlobalPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-dark-bg min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <Globe size={64} className="text-neon-blue mx-auto mb-6 animate-float" />
        <h2 className="font-display text-4xl text-white mb-4">FROM INDIA TO THE WORLD</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-16">
          EchoSoles is expanding boundaries. Currently shipping across India. 
          Pre-orders open for International markets soon.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {['India (Active)', 'United Arab Emirates (Q3 2025)', 'United Kingdom (Q4 2025)'].map((region, i) => (
             <div key={i} className={`p-6 rounded-xl border ${i===0 ? 'border-neon-green bg-neon-green/5' : 'border-white/10 bg-white/5'}`}>
               <h3 className={`font-bold text-lg ${i===0 ? 'text-neon-green' : 'text-gray-400'}`}>{region}</h3>
               {i !== 0 && <span className="text-xs text-neon-blue mt-2 block">Join Waitlist</span>}
             </div>
          ))}
        </div>

        {/* Global Partnership Form */}
        <div className="max-w-2xl mx-auto bg-dark-surface p-8 rounded-2xl border border-white/5">
          <h3 className="text-2xl font-display text-white mb-4 text-left">Partner With Us</h3>
          <p className="text-gray-400 mb-6 text-left text-sm">Interested in distribution or retail in your region?</p>
          <form action="https://formspree.io/f/xdkrlbya" method="POST" className="space-y-4 text-left">
            <input type="hidden" name="_subject" value="Global Partnership Inquiry" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <input type="text" name="name" placeholder="Contact Name" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none placeholder:text-gray-600" />
               <input type="text" name="company" placeholder="Company Name" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none placeholder:text-gray-600" />
            </div>
            <input type="email" name="email" placeholder="Email Address" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none placeholder:text-gray-600" />
            <input type="text" name="region" placeholder="Target Region / Country" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none placeholder:text-gray-600" />
            <button type="submit" className="w-full bg-neon-blue text-black font-bold py-3 rounded-lg hover:bg-white transition mt-2">SEND ENQUIRY</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
             <h2 className="font-display text-4xl text-white mb-6">GET IN TOUCH</h2>
             <p className="text-gray-400 mb-8">
               Have questions about corporate orders, partnerships, or support? 
               Our team in Hyderabad is ready to assist.
             </p>
             
             <div className="space-y-4 mb-8">
               <div className="flex items-center gap-4 text-white">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                   <MapPin size={20} />
                 </div>
                 <span>Hitech City, Hyderabad, Telangana, 500081</span>
               </div>
               <div className="flex items-center gap-4 text-white">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                   <Smartphone size={20} />
                 </div>
                 <span>+91 9000 000 000</span>
               </div>
             </div>
          </div>

          <form action="https://formspree.io/f/xdkrlbya" method="POST" className="bg-dark-surface p-8 rounded-3xl border border-white/5 space-y-4">
             <input type="hidden" name="_subject" value="New Contact Form Submission" />
             <div>
               <label className="block text-gray-400 text-sm mb-2">Name</label>
               <input type="text" name="name" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" />
             </div>
             <div>
               <label className="block text-gray-400 text-sm mb-2">Email</label>
               <input type="email" name="email" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none" />
             </div>
             <div>
               <label className="block text-gray-400 text-sm mb-2">Message</label>
               <textarea name="message" rows={4} required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none"></textarea>
             </div>
             <button type="submit" className="w-full bg-neon-blue text-black font-bold py-3 rounded-lg hover:bg-white transition">SEND MESSAGE</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const Footer: React.FC = () => (
  <footer className="bg-black py-12 border-t border-white/10">
    <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="text-xl font-display font-black text-white mb-4">
          <span className="text-neon-blue">ECHO</span>SOLES
        </div>
        <p className="text-gray-500 text-sm">
          Crafted in India. <br/>Designed for Every Journey.
        </p>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Shop</h4>
        <ul className="space-y-2 text-gray-500 text-sm">
          <li>UrbanX Series</li>
          <li>ElderGuard Pro</li>
          <li>Explorer Kids</li>
          <li>Accessories</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Support</h4>
        <ul className="space-y-2 text-gray-500 text-sm">
          <li>Order Tracking</li>
          <li>Warranty Policy</li>
          <li>App Guide</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Download App</h4>
        <div className="flex gap-2">
          <div className="w-32 h-10 bg-white/10 rounded flex items-center justify-center text-gray-400 text-xs border border-white/5 cursor-pointer hover:bg-white/20">App Store</div>
          <div className="w-32 h-10 bg-white/10 rounded flex items-center justify-center text-gray-400 text-xs border border-white/5 cursor-pointer hover:bg-white/20">Google Play</div>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
      &copy; 2025 EchoSoles Technologies Pvt Ltd. All rights reserved.
    </div>
  </footer>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, selectedSize: product.sizes[0], selectedColor: product.colors[0] }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const renderPage = () => {
    switch(currentPage) {
      case Page.HOME:
        return (
          <>
            <HeroSection setPage={setCurrentPage} />
            <ProductSection addToCart={addToCart} />
            <div className="py-16 bg-dark-bg text-center container mx-auto px-6">
              <h2 className="text-3xl font-display text-white mb-8">TRUSTED BY EXPLORERS</h2>
               <div className="grid md:grid-cols-3 gap-6">
                 {[1,2,3].map(i => (
                   <div key={i} className="bg-dark-surface p-6 rounded-xl border border-white/5">
                     <p className="text-gray-400 italic mb-4">"The fall detection feature saved my father's life. The alert was instant. Best investment ever."</p>
                     <p className="text-neon-blue font-bold">- Verified Customer</p>
                   </div>
                 ))}
               </div>
            </div>
          </>
        );
      case Page.PRODUCTS:
        return <ProductSection addToCart={addToCart} />;
      case Page.TECHNOLOGY:
        return <TechnologyPage />;
      case Page.ABOUT:
        return <AboutPage />;
      case Page.GLOBAL:
        return <GlobalPage />;
      case Page.CONTACT:
        return <ContactPage />;
      case Page.APP:
        return (
          <div className="pt-24 pb-20 bg-dark-bg min-h-screen text-center">
            <h2 className="font-display text-4xl text-white mb-8">SMART STEP APP</h2>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="w-64 h-[500px] bg-black border-4 border-gray-800 rounded-[3rem] overflow-hidden relative shadow-2xl">
                 <div className="absolute top-0 left-0 right-0 h-full bg-dark-surface flex flex-col items-center justify-center p-4">
                    <MapPin className="text-neon-blue mb-4 animate-bounce" size={48} />
                    <h3 className="text-white font-bold text-xl">Live Tracking</h3>
                    <p className="text-gray-400 text-sm mt-2">Real-time location updates for all paired devices.</p>
                 </div>
              </div>
              <div className="w-64 h-[500px] bg-black border-4 border-gray-800 rounded-[3rem] overflow-hidden relative shadow-2xl mt-12">
                 <div className="absolute top-0 left-0 right-0 h-full bg-dark-surface flex flex-col items-center justify-center p-4">
                    <Activity className="text-neon-green mb-4" size={48} />
                    <h3 className="text-white font-bold text-xl">Health Stats</h3>
                    <p className="text-gray-400 text-sm mt-2">Daily steps, posture quality, and fatigue analysis.</p>
                 </div>
              </div>
            </div>
          </div>
        );
      default:
        return <HeroSection setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 font-sans selection:bg-neon-blue selection:text-black">
      <Navbar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
      />

      <AnimatePresence mode='wait'>
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>

      <Footer />
      
      {/* Gemini Chat Widget */}
      <ChatWidget />

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-dark-card border-l border-white/10 p-6 z-50 overflow-y-auto shadow-2xl"
            >
               <div className="flex justify-between items-center mb-8">
                 <h2 className="text-2xl font-display text-white">YOUR CART</h2>
                 <button onClick={() => setIsCartOpen(false)}><X className="text-gray-400 hover:text-white" /></button>
               </div>
               
               {cart.length === 0 ? (
                 <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
               ) : (
                 <div className="space-y-6">
                   {cart.map(item => (
                     <div key={item.id} className="flex gap-4 border-b border-white/5 pb-4">
                       <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                       <div className="flex-1">
                         <h4 className="text-white font-bold">{item.name}</h4>
                         <p className="text-xs text-gray-400">{item.selectedColor} | Size {item.selectedSize}</p>
                         <div className="flex justify-between items-center mt-2">
                           <span className="text-neon-blue font-bold">₹{item.price}</span>
                           <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                              <button onClick={() => removeFromCart(item.id)} className="text-red-400 text-xs hover:text-red-300">
                                <Trash2 size={16} />
                              </button>
                           </div>
                         </div>
                       </div>
                     </div>
                   ))}
                   
                   <div className="pt-4">
                     <div className="flex justify-between text-white text-xl font-bold mb-6">
                       <span>Total</span>
                       <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                     </div>
                     <button className="w-full bg-neon-blue text-black font-bold py-4 rounded-xl hover:bg-white transition">
                       CHECKOUT
                     </button>
                   </div>
                 </div>
               )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;