/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  Leaf, 
  Droplets, 
  Sparkles, 
  ShieldCheck, 
  MessageCircle, 
  Star,
  ChevronRight,
  Info,
  Package,
  ShoppingCart,
  User,
  Instagram,
  Facebook
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const WHATSAPP_LINK = "https://wa.me/6285225403076";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-text selection:bg-green-100">
      {/* Sticky Top Bar for Mobile Branding */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md border-b border-brand-border py-3 shadow-none" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
              <Leaf className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tighter uppercase">Bidoyi <span className="text-brand-accent">Citronella</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-brand-accent opacity-70">
              <span>BPOM Resmi</span>
              <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
              <span>Halal Indonesia</span>
            </div>
            <a 
              href={WHATSAPP_LINK}
              className="bg-brand-accent hover:bg-green-900 text-white px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all"
            >
              Order Sekarang
            </a>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 md:pt-40 md:pb-32 overflow-hidden border-b border-brand-border bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-2 bg-brand-light border border-brand-border text-brand-accent px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-8">
              <Sparkles className="w-3 h-3" />
              <span>Signature Treatment</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display leading-[1.1] text-brand-text mb-8">
              Kulit Bersih, <br />
              <span className="italic text-slate-400">Glowing</span> & <span className="font-sans font-black text-brand-accent uppercase">Bebas Jerawat</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Atasi jerawat, flek hitam, kulit berminyak, bau badan hingga gatal jamur dengan kekuatan sabun herbal alami BPOM & Halal.
            </p>
            
            <div className="grid gap-4 mb-12">
              {[
                "Memudarkan flek hitam & jerawat",
                "Mengecilkan pori-pori & minyak",
                "Aman untuk Pria & Wanita"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-brand-light flex items-center justify-center">
                    <CheckCircle2 className="text-brand-accent w-4 h-4 flex-shrink-0" />
                  </div>
                  <span className="font-bold text-sm uppercase tracking-tight text-brand-text">{benefit}</span>
                </div>
              ))}
            </div>

            <a 
              href={WHATSAPP_LINK}
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1eb956] text-white w-full sm:w-auto px-10 py-5 rounded-xl text-lg font-black shadow-xl shadow-green-100 hover:scale-[1.02] transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              ORDER VIA WHATSAPP
            </a>
            
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <span className="ml-1 font-bold uppercase tracking-widest text-[9px]">10,000+ Happy Customers</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-green-100 to-green-50 overflow-hidden relative border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=1000&auto=format&fit=crop" 
                alt="Herbal Soap Mockup" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-white shadow-lg text-center max-w-[200px]">
                  <p className="text-green-800 font-bold text-xl">100% Herbal</p>
                  <p className="text-slate-600 text-sm">Natural Ingredients</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Effect</p>
                <p className="font-bold text-slate-800 tracking-tight">Instant Glowing</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. SECTION MASALAH */}
      <section className="py-24 bg-brand-bg border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-20">
            <h3 className="text-xs uppercase tracking-[0.2em] font-black text-brand-accent mb-6">Diagnosis Kulit</h3>
            <h2 className="text-4xl md:text-6xl font-display italic text-brand-text mb-4">Apakah Anda Mengalami Masalah Ini?</h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              "Jerawat sering muncul terus menerus",
              "Bekas jerawat & flek hitam kusam",
              "Wajah cepat berminyak & kasar",
              "Pori-pori terlihat besar",
              "Bau badan mengganggu percaya diri",
              "Gatal karena jamur atau alergi"
            ].map((problem, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="flex items-center gap-5 bg-white p-6 rounded-2xl border border-brand-border shadow-sm group hover:border-brand-accent transition-all"
                id={`problem-${idx}`}
              >
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                  <XCircle className="text-red-400 w-5 h-5" />
                </div>
                <p className="font-bold text-brand-text uppercase text-xs tracking-wider leading-relaxed">{problem}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div {...fadeInUp} className="mt-16 text-center">
            <p className="text-xl text-slate-600 mb-8 italic">
              "Jangan biarkan masalah kulit menurunkan rasa percaya diri Anda setiap hari."
            </p>
            <a 
              href={WHATSAPP_LINK}
              className="inline-flex items-center gap-2 text-green-700 font-bold text-lg hover:underline underline-offset-4"
            >
              👉 Saya Mau Kulit Bersih & Glowing
            </a>
          </motion.div>
        </div>
      </section>

      {/* 3. SOLUSI PRODUK */}
      <section className="py-24 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] font-black text-brand-accent mb-6">The Solution</h3>
            <h2 className="text-4xl md:text-6xl font-display text-brand-text mb-8 leading-tight italic">Kenalkan, Sabun Herbal <span className="not-italic font-sans font-black text-brand-accent uppercase">Bidoyi Citronella</span></h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed border-l-4 border-brand-accent pl-8">
              <p>
                Sabun herbal dengan kandungan bahan alami pilihan yang membantu membersihkan wajah dan tubuh secara maksimal tanpa membuat kulit terasa kering.
              </p>
              <p className="font-bold text-brand-text">
                Dipakai rutin membantu kulit tampak lebih bersih, halus, kenyal dan terawat alami.
              </p>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <Leaf className="text-brand-accent w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest">100% Herbal Pilihan</span>
              </div>
              <div className="flex items-center gap-3">
                <User className="text-brand-accent w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Pria & Wanita Friendly</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="relative p-10 bg-brand-light rounded-3xl border border-brand-border">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="text-[140px] font-black text-brand-accent select-none -rotate-12">BIO</div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1547794648-93663675034c?q=80&w=1000&auto=format&fit=crop" 
                alt="Product Presentation" 
                className="w-full rounded-xl shadow-2xl relative z-10 grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. KANDUNGAN UTAMA */}
      <section className="py-24 bg-brand-accent text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div {...fadeInUp} className="mb-20">
            <h3 className="text-xs uppercase tracking-[0.3em] font-black text-white/50 mb-6">Premium Formulations</h3>
            <h2 className="text-4xl md:text-6xl font-display mb-4">Diperkaya Kandungan Herbal Premium</h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-b border-white/10"
          >
            {[
              { title: "Minyak Sereh Merah", desc: "Membersihkan kulit & mengurangi bau tidak sedap", icon: <Leaf /> },
              { title: "Madu Propolis", desc: "Membantu merawat kulit berjerawat", icon: <Droplets /> },
              { title: "Minyak Zaitun", desc: "Menjaga kelembapan kulit alami", icon: <ShoppingCart /> },
              { title: "Jeruk Lemon", desc: "Membantu mencerahkan kulit kusam", icon: <Sparkles /> },
              { title: "Minyak Kelapa", desc: "Membersihkan sekaligus melembutkan kulit", icon: <Droplets /> },
              { title: "Sarang Walet & Collagen", desc: "Kulit terasa kenyal & halus", icon: <Sparkles /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="p-12 border-brand-border/10 border-r border-b last:border-r-0 md:even:border-r-0 lg:even:border-r lg:nth-3:border-r-0 lg:nth-6:border-r-0 hover:bg-white/5 transition-all group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-4 uppercase tracking-[0.1em]">{item.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. MANFAAT PRODUK */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h3 className="text-xs uppercase tracking-[0.2em] font-black text-brand-accent mb-6">Key Benefits</h3>
              <h2 className="text-4xl md:text-5xl font-display text-brand-text mb-12 italic">Manfaat <span className="not-italic font-sans font-black text-brand-accent uppercase">Sabun Bidoyi</span></h2>
              <div className="grid gap-1">
                {[
                  "Meregenerasi kulit mati",
                  "Menghambat penuaan dini",
                  "Mengatasi jerawat & flek",
                  "Wajah tampak glowing",
                  "Mengurangi bau badan",
                  "Mengatasi gatal jamur",
                  "Kebersihan area kewanitaan"
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-6 py-6 border-b border-brand-border last:border-none group cursor-default">
                    <span className="text-[10px] font-black text-brand-accent/30 group-hover:text-brand-accent transition-colors">0{idx + 1}</span>
                    <span className="font-black text-brand-text uppercase tracking-wider text-sm group-hover:translate-x-2 transition-transform">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop" 
                  alt="Healthy Skin" 
                  className="rounded-[40px] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -left-8 bg-green-600 text-white p-8 rounded-3xl shadow-xl max-w-xs">
                  <p className="text-3xl font-bold mb-2">100%</p>
                  <p className="font-medium opacity-90 leading-tight tracking-tight">Kepuasan pelanggan menjadi prioritas utama kami.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONI */}
      <section className="py-24 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-20">
             <h3 className="text-xs uppercase tracking-[0.2em] font-black text-brand-accent mb-6">User Reviews</h3>
            <h2 className="text-4xl md:text-6xl font-display text-brand-text leading-tight italic">Recommended by <span className="not-italic font-black font-sans text-brand-accent uppercase">Thousands</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: "Siti Rahma", loc: "Surabaya", text: "Baru 2 minggu pemakaian wajah lebih bersih dan jerawat mulai berkurang." },
              { name: "Andi Pratama", loc: "Jakarta", text: "Awalnya coba karena kulit berminyak, ternyata wajah jadi lebih halus." },
              { name: "Lani Wijaya", loc: "Bandung", text: "Wanginya enak, segar banget. Badan jadi gak gampang bau keringat kalau sudah pakai ini." }
            ].map((testi, i) => (
              <div key={i} className="p-10 rounded-[32px] bg-brand-light border border-brand-border flex flex-col justify-between h-full">
                <div>
                  <div className="flex text-brand-gold text-xs gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 fill-current" />)}
                  </div>
                  <p className="text-lg font-black text-brand-text italic leading-relaxed mb-10">"{testi.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm"></div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-accent">{testi.name}</p>
                    <p className="text-[9px] text-slate-400 uppercase tracking-tighter">{testi.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a 
              href={WHATSAPP_LINK}
              className="inline-flex items-center gap-2 bg-brand-accent text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-xl transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              SAYA MAU COBA JUGA
            </a>
          </div>
        </div>
      </section>

      {/* 7. LEGALITAS & TRUST */}
      <section className="py-24 bg-brand-bg border-b border-brand-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-accent mb-12 opacity-50">Certified & Trusted</h3>
            <div className="grid sm:grid-cols-2 gap-12 items-center justify-center">
              <div className="bg-white p-12 rounded-[40px] border border-brand-border shadow-sm flex flex-col items-center group hover:border-brand-accent transition-all">
                <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-8">
                  <ShieldCheck className="w-10 h-10 text-brand-accent" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">BPOM RI Certification</p>
                <p className="text-brand-accent font-black tracking-tighter text-sm">NA18210500991</p>
              </div>
              
              <div className="bg-white p-12 rounded-[40px] border border-brand-border shadow-sm flex flex-col items-center group hover:border-brand-accent transition-all">
                <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-8">
                  <div className="text-[10px] font-black text-brand-accent italic border-2 border-brand-accent px-3 py-1 rounded-md">HALAL</div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Majelis Ulama Indonesia</p>
                <p className="text-brand-accent font-black tracking-tighter text-[10px] break-all max-w-[200px]">ID32110001322330922</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. CARA PEMAKAIAN */}
      <section className="py-24 bg-white border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display text-brand-text text-center mb-20 italic">Simple Ritual for <span className="not-italic font-black font-sans uppercase text-brand-accent tracking-tighter">Perfect Skin</span></h2>
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { step: "01", title: "BASAHI", desc: "Basahi wajah atau kulit dengan air bersih" },
              { step: "02", title: "USAPKAN", desc: "Usapkan busa sabun secara merata ±30 detik" },
              { step: "03", title: "BILAS", desc: "Bilas hingga bersih dengan air mengalir" }
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                <p className="text-[100px] font-black text-brand-light absolute -top-16 left-0 -z-10 group-hover:text-brand-accent/5 transition-colors">{item.step}</p>
                <h3 className="font-black text-xl mb-4 uppercase tracking-[0.2em] text-brand-accent">{item.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 bg-brand-light p-8 rounded-2xl border border-brand-border flex items-center gap-6">
            <Info className="text-brand-accent w-6 h-6 flex-shrink-0" />
            <p className="text-[11px] text-brand-accent/80 font-black tracking-widest uppercase text-center sm:text-left leading-relaxed">
              Anjuran: Gunakan rutin pagi, sore dan malam untuk hasil maksimal yang lebih cepat.
            </p>
          </div>
        </div>
      </section>

            {/* 9. PENAWARAN HARGA */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-24">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-accent mb-6 opacity-50">Direct From Source</h3>
            <h2 className="text-4xl md:text-7xl font-display font-black text-brand-text italic leading-tight">Exclusive Offers <br /> <span className="not-italic font-black font-sans text-brand-accent uppercase tracking-tighter">Save More Today</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Paket 1 */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white border border-brand-border p-12 rounded-[48px] shadow-sm flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 border-b border-brand-border pb-4">Standard Option</p>
                <h3 className="text-4xl font-black mb-2 uppercase tracking-tighter">1 PCS</h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-10">Netto 80 Gram</p>
                <div className="py-6 border-y border-brand-border inline-block min-w-full mb-12 text-center">
                  <p className="text-brand-text font-black text-5xl tracking-tighter">Rp55<span className="text-lg">k</span></p>
                </div>
              </div>
              <a 
                href={WHATSAPP_LINK}
                className="block w-full bg-brand-text text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-center hover:bg-slate-900 transition-all active:scale-95"
              >
                SELECT PACKAGE
              </a>
            </motion.div>

            {/* Paket 2 - Recommended */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-brand-accent p-12 rounded-[48px] shadow-2xl relative overflow-hidden flex flex-col justify-between text-white"
            >
              <div className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] font-black px-6 py-3 rounded-bl-3xl tracking-widest uppercase">
                Best Value
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-8 border-b border-white/10 pb-4">Special Bundle</p>
                <h3 className="text-4xl font-black mb-2 uppercase tracking-tighter">1 BOX <span className="text-lg opacity-40 italic block font-serif">(ISI 5 PCS)</span></h3>
                <p className="text-brand-gold font-black text-[10px] tracking-widest uppercase mb-10">Intensive Skin Treatment</p>
                <div className="py-6 border-y border-white/10 inline-block min-w-full mb-12 text-center">
                  <p className="text-white font-black text-5xl tracking-tighter">Rp200<span className="text-lg opacity-40">k</span></p>
                </div>
              </div>
              
              <a 
                href={WHATSAPP_LINK}
                className="block w-full bg-white text-brand-accent py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-center shadow-xl hover:bg-brand-light transition-all active:scale-95"
              >
                ORDER BUNDLE
              </a>
            </motion.div>
          </div>
          
          <div className="mt-16 bg-slate-50 p-8 rounded-3xl border border-dashed border-slate-300 max-w-4xl mx-auto grid sm:grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-bold text-slate-800 mb-1">Lebih Hemat</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Harga per pcs lebih murah di paket Box</p>
            </div>
            <div>
              <p className="font-bold text-slate-800 mb-1">Stok Aman</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Cukup untuk pemakaian 2-3 bulan</p>
            </div>
            <div>
              <p className="font-bold text-slate-800 mb-1">Family Pack</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Bisa dipakai bersama seluruh keluarga</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA CLOSING SECTION */}
      <section className="py-32 bg-brand-text text-brand-bg relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div {...fadeInUp}>
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-accent mb-12 opacity-50">Final Call</h3>
            <h2 className="text-4xl md:text-8xl font-black mb-12 tracking-tighter font-display italic leading-[0.9]">Elevate Your <br /> <span className="not-italic font-sans text-brand-accent uppercase">Skin Standards</span></h2>
            <p className="text-xl text-slate-400 mb-16 max-w-2xl mx-auto font-medium">
              Don't compromise on your glow. Join thousands of satisfied users who have transformed their routine with Bidoyi Citronella.
            </p>
            
            <div className="flex flex-col items-center gap-10">
              <a 
                href={WHATSAPP_LINK}
                className="group relative inline-flex items-center gap-6 bg-brand-accent text-white px-12 py-8 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all outline-none"
              >
                <div className="p-3 bg-white/20 rounded-full group-hover:bg-white group-hover:text-brand-accent transition-colors">
                  <MessageCircle className="w-8 h-8" />
                </div>
                GET STARTED NOW
              </a>
              
              <div className="flex flex-wrap justify-center items-center gap-10 text-slate-500">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-brand-accent" />
                  <span className="text-[9px] font-black uppercase tracking-widest leading-none">CASH ON DELIVERY</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  <span className="text-[9px] font-black uppercase tracking-widest leading-none">EXPRESS SHIPPING</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid-dark" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path d="M 5 0 L 0 0 0 5" fill="none" stroke="white" strokeWidth="0.1"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid-dark)" />
           </svg>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-accent rounded-full"></div>
              <span className="font-black tracking-[0.2em] text-xs">BIDOYI CITRONELLA</span>
            </div>
            <div className="flex justify-center gap-8 text-slate-400">
              <Instagram className="w-5 h-5 hover:text-brand-accent transition-colors cursor-pointer" />
              <Facebook className="w-5 h-5 hover:text-brand-accent transition-colors cursor-pointer" />
              <MessageCircle className="w-5 h-5 hover:text-brand-accent transition-colors cursor-pointer" />
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between gap-6">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
              © 2026 Bidoyi Citronella Official.
            </p>
            <p className="text-slate-300 text-[9px] max-w-sm uppercase tracking-tighter leading-tight">
              Disclaimer: Results may vary. Safe use according to BPOM regulations.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-6 right-6 z-50 md:hidden"
          >
            <a 
              href={WHATSAPP_LINK}
              className="bg-brand-accent text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Sticky Bottom Bar for Desktop/Tablet */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 bg-brand-text/95 backdrop-blur-xl border-t border-white/10 py-4 transition-transform duration-500 hidden md:block ${isScrolled ? "translate-y-0" : "translate-y-full"}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-8 text-white">
             <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-brand-accent" />
                <span className="text-[10px] font-black uppercase tracking-widest">PROMO AKTIF</span>
             </div>
             <p className="text-sm font-bold tracking-tight">Dapatkan Potongan Harga Box Hari Ini!</p>
          </div>
          <a 
            href={WHATSAPP_LINK}
            className="bg-brand-accent text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-brand-accent/20"
          >
            KLAIM DISKON SEKARANG
          </a>
        </div>
      </div>
    </div>
  );
}
