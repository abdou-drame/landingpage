import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Package, Clock, ShieldCheck, ChevronRight, CheckCircle2, ArrowRight, Mail, Phone, MapPin, X, Menu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- UTILS & MICRO-INTERACTIONS ---

const MagneticButton = ({ children, className = "", onClick, primary = true }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
  }, []);

  const baseStyle = "relative overflow-hidden inline-flex items-center justify-center px-8 py-4 rounded-full font-sans font-semibold tracking-wide transition-all group";
  const colorStyle = primary 
    ? "bg-accent text-background" 
    : "border border-dark/20 text-dark";

  return (
    <button 
      ref={buttonRef}
      className={`${baseStyle} ${colorStyle} ${className} hover:scale-[1.03] active:scale-[0.98] drop-shadow-sm`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {primary && (
        <span className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></span>
      )}
    </button>
  );
};

// --- COMPONENTS ---

const PAYMENT_METHODS = [
  {
    id: 'wave',
    name: 'Wave',
    color: '#1DC8EF',
    bg: '#E8F9FE',
    logo: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" fill="none">
        <circle cx="30" cy="30" r="30" fill="#1DC8EF"/>
        <path d="M15 32c3-8 8-13 15-13s12 5 15 13" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M12 38c4-12 11-18 18-18s14 6 18 18" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    action: 'Payer via Wave',
    description: 'Paiement instantané via Wave',
    href: 'https://wave.com/send?tel=+221774979236&amount=',
    ussd: null,
  },
  {
    id: 'orange',
    name: 'Orange Money',
    color: '#FF6600',
    bg: '#FFF0E5',
    logo: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" fill="none">
        <circle cx="30" cy="30" r="30" fill="#FF6600"/>
        <circle cx="30" cy="30" r="14" fill="white"/>
        <circle cx="30" cy="30" r="8" fill="#FF6600"/>
      </svg>
    ),
    action: 'Payer via Orange Money',
    description: 'Composez le code USSD',
    href: null,
    ussd: '*144*1*774979236#',
  },
  {
    id: 'free',
    name: 'Free Money',
    color: '#E30613',
    bg: '#FEE8E9',
    logo: (
      <svg viewBox="0 0 60 60" className="w-10 h-10" fill="none">
        <circle cx="30" cy="30" r="30" fill="#E30613"/>
        <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="sans-serif">F</text>
      </svg>
    ),
    action: 'Payer via Free Money',
    description: 'Composez le code USSD',
    href: null,
    ussd: '*555*774979236#',
  },
];

const QuoteModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(null);

  const handleCopyUssd = (code, id) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const handleClose = () => { setStep(1); onClose(); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative bg-background w-full max-w-5xl rounded-[2rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/10 animate-[in_0.3s_ease-out]">
        
        {/* Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-background z-10 flex flex-col">
          <button onClick={onClose} className="absolute top-6 right-6 md:hidden text-dark/50 hover:text-dark">
            <X size={24} />
          </button>
          
          <h2 className="font-display font-bold text-3xl mb-2 text-dark">Demander un devis</h2>
          <p className="font-sans text-dark/60 text-sm mb-8">Remplissez les détails ci-dessous pour une estimation rapide et précise.</p>

          <form className="flex flex-col gap-5 flex-1" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-bold text-dark/70 uppercase tracking-wide">Prénom</label>
                <input type="text" required className="bg-white px-4 py-3 rounded-xl border border-dark/10 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-sans text-sm" placeholder="Oumar" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-bold text-dark/70 uppercase tracking-wide">Nom</label>
                <input type="text" required className="bg-white px-4 py-3 rounded-xl border border-dark/10 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-sans text-sm" placeholder="Diop" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold text-dark/70 uppercase tracking-wide">Colis à livrer</label>
              <input type="text" required className="bg-white px-4 py-3 rounded-xl border border-dark/10 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-sans text-sm" placeholder="Ex: Matériel informatique, 20 cartons..." />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold text-dark/70 uppercase tracking-wide">Budget estimé (FCFA)</label>
              <input type="number" className="bg-white px-4 py-3 rounded-xl border border-dark/10 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-sans text-sm" placeholder="5000" />
            </div>

            <div className="flex flex-col gap-2 mb-4">
              <label className="font-sans text-xs font-bold text-dark/70 uppercase tracking-wide">Adresse de livraison</label>
              <input type="text" required className="bg-white px-4 py-3 rounded-xl border border-dark/10 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all font-sans text-sm" placeholder="Point E, Dakar" />
            </div>

            <MagneticButton className="w-full mt-auto" onClick={() => {}}>Confirmer la demande</MagneticButton>
          </form>
        </div>

        {/* Map Section */}
        <div className="w-full md:w-1/2 min-h-[300px] md:min-h-full bg-dark relative hidden md:flex flex-col">
          <button onClick={onClose} className="absolute top-6 right-6 z-30 text-white/50 hover:text-white bg-dark/20 hover:bg-dark/50 rounded-full p-2 transition-colors">
            <X size={24} />
          </button>
          
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-primary/20 z-10 pointer-events-none mix-blend-color"></div>
            {/* OpenStreetMap iframe focusing on Dakar */}
            <iframe 
              src="https://www.openstreetmap.org/export/embed.html?bbox=-17.5532%2C14.6261%2C-17.3828%2C14.7866&amp;layer=mapnik" 
              className="w-full h-full object-cover filter grayscale sepia-[0.2]"
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          
          <div className="p-8 bg-dark/90 backdrop-blur-md absolute bottom-0 left-0 right-0 border-t border-white/10 z-20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span className="font-mono text-xs text-white uppercase tracking-widest">Zone de couverture</span>
            </div>
            <p className="font-sans text-white/60 text-sm">Nos livreurs quadrillent stratégiquement la grande région de Dakar 24h/24 et 7j/7.</p>
          </div>
        </div>

      </div>
    </div>
  );
};


const Navbar = ({ onOpenModal }) => {
  const navRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: "top -50",
        onUpdate: (self) => {
          if (self.direction === 1) {
            gsap.to(navRef.current, { backgroundColor: "rgba(242, 240, 233, 0.8)", backdropFilter: "blur(16px)", borderColor: "rgba(26, 26, 26, 0.1)", color: "#1A1A1A", duration: 0.4 });
          } else if (self.progress === 0) {
            gsap.to(navRef.current, { backgroundColor: "transparent", backdropFilter: "blur(0px)", borderColor: "transparent", color: "#F2F0E9", duration: 0.4 });
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  const navLinks = [
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Philosophie', href: '#philosophy' },
    { label: 'Protocole', href: '#protocol' },
    { label: 'Contact', href: 'tel:+221774979236' },
    { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&to=abdoudrame0418@gmail.com', external: true },
  ];

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4">
        <nav ref={navRef} className="flex items-center justify-between w-full max-w-5xl px-6 py-4 border border-transparent rounded-full text-background transition-colors duration-300">
          <div className="font-display font-bold text-xl tracking-tight">LivrExpress</div>

          {/* Desktop links */}
          <div className="hidden md:flex gap-8 font-sans text-sm font-medium">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="hover:-translate-y-[1px] transition-transform">{label}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <MagneticButton onClick={onOpenModal} className="hidden md:inline-flex px-6 py-2 text-sm">Demander un devis</MagneticButton>
            {/* Hamburger */}
            <button
              className="md:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-background transition-all"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)}></div>
          <div className="relative ml-auto w-4/5 max-w-sm h-full bg-background flex flex-col p-8 shadow-2xl rounded-l-[2rem]">
            <div className="flex items-center justify-between mb-12">
              <span className="font-display font-bold text-2xl text-dark">LivrExpress</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full bg-dark/5 hover:bg-dark/10 text-dark transition">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-6 font-sans text-lg font-medium text-dark flex-1">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-dark/10 hover:text-accent transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
            <MagneticButton onClick={() => { setMobileOpen(false); onOpenModal(); }} className="w-full mt-8">
              Demander un devis
            </MagneticButton>
          </div>
        </div>
      )}
    </>
  );
};

const Hero = ({ onOpenModal }) => {
  const heroRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo([textRef1.current, textRef2.current, btnRef.current], 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full flex items-end pb-24 lg:pb-32 px-6 lg:px-16 overflow-hidden">
      {/* Background Image: Changed to delivery logistics theme */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=2000" 
          alt="Motos et voitures de livraison" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-primary/40"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl text-background">
        <h1 className="flex flex-col gap-2">
          <span ref={textRef1} className="font-sans font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-tight opacity-90 drop-shadow-lg">
            LivrExpress est la
          </span>
          <span ref={textRef2} className="font-dramatic italic text-5xl sm:text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] text-background drop-shadow-2xl">
            livraison rapide.
          </span>
        </h1>
        <div ref={btnRef} className="mt-8 md:mt-10">
          <MagneticButton onClick={onOpenModal}>Demander un devis</MagneticButton>
        </div>
      </div>
    </section>
  );
};

const FeatureCard1 = () => {
  const [items, setItems] = useState(["Frais zéro cachés", "Livraison 100% offerte", "Économie maximale"]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newArr = [...prev];
        const last = newArr.pop();
        newArr.unshift(last);
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background border border-dark/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
          <Package size={20} />
        </div>
        <h3 className="font-sans font-semibold text-xl">Livraison gratuite</h3>
      </div>
      <p className="font-sans text-dark/70 mb-8 flex-1">Le diagnostic de nos offres garantit une gratuité absolue sur l'axe Dakar-banlieue.</p>
      
      <div className="relative h-40 flex flex-col items-center justify-center">
        {items.map((item, i) => {
          const isTop = i === 0;
          return (
            <div 
              key={item + i} 
              className={`absolute w-full p-4 rounded-xl border border-dark/10 font-mono text-sm shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                isTop ? 'bg-primary text-background z-20 scale-100 translateY-0 opacity-100' :
                i === 1 ? 'bg-white z-10 scale-95 translate-y-4 opacity-70' :
                'bg-white/50 z-0 scale-90 translate-y-8 opacity-0'
              }`}
            >
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FeatureCard2 = () => {
  const textToType = "Service optimisé. Qualité professionnelle confirmée.";
  const [text, setText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(textToType.slice(0, i));
      i++;
      if (i > textToType.length) i = 0;
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background border border-dark/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-sans font-semibold text-xl">Service professionnel</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-dark/5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="font-mono text-xs text-dark/60 font-semibold tracking-wider uppercase">Flux en Direct</span>
        </div>
      </div>
      <p className="font-sans text-dark/70 mb-8 flex-1">Une télémétrie parfaite entre l'expéditeur et le destinataire.</p>
      
      <div className="p-4 bg-dark rounded-xl text-background font-mono text-sm min-h-[100px] border border-dark/20 relative">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10 text-white/40 text-xs">
          <span>Terminal de statut</span>
          <span className="ml-auto">v1.2.0</span>
        </div>
        <p className="mt-2 text-accent/90">
          {'>'} {text}<span className="inline-block w-2 h-4 bg-accent animate-pulse ml-1 align-middle"></span>
        </p>
      </div>
    </div>
  );
};

const FeatureCard3 = () => {
  const cursorRef = useRef(null);
  const mapRef = useRef(null);
  const [activeDay, setActiveDay] = useState(0);
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      
      // Animate Cursor through days
      for(let i=0; i<7; i++) {
        tl.to(cursorRef.current, {
          x: i * 36 + 18, // Move roughly to cell
          y: i % 2 === 0 ? 10 : 30,
          duration: 0.6,
          ease: "power2.inOut"
        })
        .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
        .call(() => setActiveDay(i))
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to({}, { duration: 0.5 }); // Pause
      }
    }, mapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background border border-dark/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
          <Clock size={20} />
        </div>
        <h3 className="font-sans font-semibold text-xl">Disponible 24/24</h3>
      </div>
      <p className="font-sans text-dark/70 mb-8 flex-1">Notre protocole d'engagement garantit un ramassage permanent.</p>
      
      <div ref={mapRef} className="relative w-full h-40 bg-[#E8E6DF] rounded-xl border border-dark/10 flex items-center justify-center p-4">
        <div className="flex w-full justify-between relative z-0">
          {days.map((day, i) => (
            <div key={i} className={`w-10 h-16 rounded-lg border border-dark/5 flex items-center justify-center font-mono text-sm transition-colors duration-300 ${activeDay === i ? 'bg-primary text-background shadow-md' : 'bg-background/50 text-dark/60'}`}>
              {day}
            </div>
          ))}
        </div>
        
        {/* Animated cursor SVG */}
        <div ref={cursorRef} className="absolute left-4 top-4 z-10 drop-shadow-md">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4L11.5 21L14 14L21 11.5L4 4Z" fill="#1A1A1A" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Philosophy = () => {
  const containerRef = useRef(null);
  const para1Ref = useRef(null);
  const para2Ref = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Split text pseudo-effect or simple fade up
      gsap.fromTo([para1Ref.current, para2Ref.current], 
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, 
          duration: 1, 
          stagger: 0.2, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={containerRef} className="relative w-full py-32 px-6 lg:px-16 bg-dark text-background overflow-hidden rounded-[2rem] lg:rounded-[3rem] my-8 max-w-[98vw] mx-auto">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1500" 
          alt="Parallax texture" 
          className="w-full h-full object-cover grayscale"
          data-speed="0.2"
        />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-12 text-center items-center">
        <p ref={para1Ref} className="font-sans text-xl lg:text-3xl text-white/50 max-w-2xl">
          La plupart des entreprises de livraison se concentrent sur : la logistique de masse impersonnelle.
        </p>
        <p ref={para2Ref} className="font-dramatic italic text-4xl lg:text-7xl leading-tight">
          Nous nous concentrons sur : <span className="text-accent not-italic font-sans font-bold tracking-tight">la vitesse professionnelle.</span>
        </p>
      </div>
    </section>
  );
};

const ProtocolCard = ({ index, title, desc, children }) => {
  return (
    <div className="protocol-card sticky top-0 h-[100dvh] w-full flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="order-2 lg:order-1 flex flex-col gap-6">
          <div className="font-mono text-accent text-lg">0{index}.</div>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-dark">{title}</h2>
          <p className="font-sans text-xl text-dark/70 mb-4 max-w-md">{desc}</p>
        </div>
        <div className="order-1 lg:order-2 w-full aspect-square md:aspect-video lg:aspect-square bg-white rounded-[3rem] border border-dark/10 shadow-sm flex items-center justify-center overflow-hidden relative">
          {children}
        </div>
      </div>
    </div>
  );
};

const Protocol = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: "top top",
            endTrigger: '.protocol-wrapper',
            end: "bottom bottom",
            pin: true,
            pinSpacing: false,
          });

          gsap.to(card, {
            scale: 0.9,
            filter: "blur(20px)",
            opacity: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: true,
            }
          });
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={sectionRef} className="protocol-wrapper relative w-full pt-16">
      
      <ProtocolCard index={1} title="Demande Instantanée" desc="Transmettez vos coordonnées via notre interface épurée. Une notification cryptée initie le processus.">
        <div className="relative w-48 h-48 animate-[spin_20s_linear_infinite]">
          <div className="absolute inset-0 border-2 border-dashed border-dark/20 rounded-full"></div>
          <div className="absolute inset-4 border-2 border-primary/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute inset-8 border border-accent rounded-full animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
          <div className="absolute inset-0 bg-primary/5 rounded-full backdrop-blur-sm"></div>
        </div>
      </ProtocolCard>

      <ProtocolCard index={2} title="Acheminement Précis" desc="Notre algorithme identifie la route optimale. Le paquet est récupéré dans les délais impartis.">
        <div className="relative w-full h-full p-8 flex flex-col">
          <div className="flex-1 grid grid-cols-8 grid-rows-8 gap-2 opacity-20">
            {Array.from({length: 64}).map((_, i) => (
              <div key={i} className="bg-dark rounded-sm"></div>
            ))}
          </div>
          <div className="absolute top-0 bottom-0 left-0 w-full overflow-hidden">
            <div className="w-[120%] h-[2px] bg-accent absolute top-1/2 -left-[10%] shadow-[0_0_15px_rgba(204,88,51,0.8)] animate-[pulse_2s_linear_infinite]"></div>
          </div>
        </div>
      </ProtocolCard>

      <ProtocolCard index={3} title="Validation Physique" desc="Confirmation biométrique ou signature électronique. Votre colis arrive intact, à l'heure.">
        <svg className="w-2/3 h-2/3 text-primary stroke-current" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path className="animate-[dash_3s_linear_infinite]" d="M10 50L30 50L40 20L60 80L70 50L90 50" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="200" strokeDashoffset="0"/>
          <style>{`
            @keyframes dash {
              to {
                stroke-dashoffset: -200;
              }
            }
          `}</style>
        </svg>
      </ProtocolCard>
      <div className="h-0 w-full"></div> {/* Spacer for pinning */}
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] border-t border-dark/20 px-8 pt-20 pb-10 lg:px-16 mt-24 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 relative z-10">
        <div className="col-span-1 lg:col-span-6 flex flex-col gap-8">
          <div>
            <div className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-4 text-white">LivrExpress</div>
            <p className="font-sans text-white/50 max-w-sm text-lg">
              Entreprise de livraison rapide à Dakar. Mouvement sans friction pour l'excellence urbaine.
            </p>
          </div>
          
          <div className="flex flex-col gap-4 mt-2">
              <a href="https://mail.google.com/mail/?view=cm&to=abdoudrame0418@gmail.com" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-white/60 hover:text-accent transition-colors w-fit">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent transition-all duration-300">
                <Mail size={20} />
              </div>
              <span className="font-sans text-sm tracking-wide">abdoudrame0418@gmail.com</span>
            </a>
            <a href="tel:+221774979236" className="group flex items-center gap-4 text-white/60 hover:text-accent transition-colors w-fit">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent transition-all duration-300">
                <Phone size={20} />
              </div>
              <span className="font-sans text-sm tracking-wide">77 497 92 36</span>
            </a>
          </div>
        </div>
        
        <div className="flex flex-col gap-6 font-sans text-sm text-white/60 lg:col-span-3">
          <h4 className="font-display font-semibold text-white uppercase tracking-widest text-xs mb-2 opacity-80">Navigation</h4>
          <a href="#" className="group flex items-center gap-2 hover:text-white transition-colors w-fit">
            <span className="w-0 h-px bg-accent group-hover:w-4 transition-all duration-300"></span>
            Fonctionnalités
          </a>
          <a href="#" className="group flex items-center gap-2 hover:text-white transition-colors w-fit">
            <span className="w-0 h-px bg-accent group-hover:w-4 transition-all duration-300"></span>
            Notre Manifeste
          </a>
          <a href="#" className="group flex items-center gap-2 hover:text-white transition-colors w-fit">
            <span className="w-0 h-px bg-accent group-hover:w-4 transition-all duration-300"></span>
            Protocole
          </a>
        </div>

        <div className="flex flex-col gap-6 font-sans text-sm text-white/60 lg:col-span-3">
          <h4 className="font-display font-semibold text-white uppercase tracking-widest text-xs mb-2 opacity-80">Légal</h4>
          <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          <a href="#" className="hover:text-white transition-colors">Termes de service</a>
          <a href="tel:774979236" className="hover:text-white transition-colors">Appeler : 77 497 92 36</a>
          <a href="mailto:abdoudrame0418@gmail.com" className="hover:text-white transition-colors">Email : abdoudrame0418@gmail.com</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full w-fit border border-white/5">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          <span className="font-mono text-xs font-medium tracking-wide uppercase text-white/70">Système Opérationnel</span>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 text-white/40 font-mono text-xs">
          <span>&copy; {new Date().getFullYear()} LivrExpress. Tous droits réservés.</span>
          <span className="hidden md:block w-1 h-1 rounded-full bg-white/20"></span>
          <span>Fait avec fierté à Dakar</span>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background selection:bg-accent/20">
      <div className="noise-overlay"></div>
      
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        
        <section id="features" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <FeatureCard1 />
            <FeatureCard2 />
            <FeatureCard3 />
          </div>
        </section>

        <Philosophy />
        <Protocol />
        
        <section className="py-32 px-6 flex justify-center text-center">
          <div className="max-w-2xl flex flex-col items-center">
            <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-5xl tracking-tight text-dark mb-6">Prêt à accélérer votre chaîne de distribution ?</h2>
            <MagneticButton onClick={() => setIsModalOpen(true)} className="px-10 py-5 text-lg">Demander un devis maintenant</MagneticButton>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
