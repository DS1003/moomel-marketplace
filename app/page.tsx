"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Star, ShoppingBag, Truck, ShieldCheck, Zap, Heart, MessageSquare, Play, Globe, Award, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/ui/product-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const slides = [
  {
    image: "https://moomel.sn/wp-content/uploads/2024/10/c2-blg-2-opt.jpg",
    badge: "Collection 2026",
    title: "L'Art de la",
    titleItalic: "Beauté Pure",
    description: "Découvrez une sélection exclusive de soins naturels, célébrant l'authenticité et le savoir-faire africain.",
  },
  {
    image: "https://moomel.sn/wp-content/uploads/2024/10/dry-hibiscus-extract.jpg",
    badge: "Édition Limitée",
    title: "Le Secret des",
    titleItalic: "Huiles Rares",
    description: "Une pression à froid artisanale pour préserver toute la puissance des trésors botaniques du Sénégal.",
  },
  {
    image: "https://moomel.sn/wp-content/uploads/2024/10/Lhuile-de-Baobab.jpeg",
    badge: "Nouveauté",
    title: "Éclat Divin &",
    titleItalic: "Soin Intense",
    description: "Sublimez votre grain de peau avec nos nouveaux sérums à base de Moringa et Baobab bio.",
  }
]

const Reveal = ({ children, delay = 0, y = 20, className = "" }: { children: React.ReactNode, delay?: number, y?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, delay, ease: [0.19, 1, 0.22, 1] }}
    className={className}
  >
    {children}
  </motion.div>
)

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products')
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-background selection:bg-primary/10">
      {/* 2026 Refined Hero Section */}
      <section className="relative h-[85dvh] min-h-[550px] w-full overflow-hidden bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentSlide].image}
              alt="Hero Background"
              fill
              className="object-cover transition-transform duration-[6000ms] scale-100 group-hover:scale-105"
              priority
            />
            {/* Soft Editorial Gradient */}
            <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="container relative z-10 mx-auto h-full flex items-center px-4 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
                exit: { opacity: 0, transition: { duration: 0.3 } }
              }}
              className="max-w-2xl"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="mb-6 flex items-center gap-3"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/60">
                  {slides[currentSlide].badge}
                </span>
                <div className="h-px w-6 bg-border" />
              </motion.div>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="font-serif text-5xl md:text-7xl font-light leading-[1.05] tracking-tight text-foreground mb-8"
              >
                <span className="block">{slides[currentSlide].title}</span>
                <span className="block italic opacity-80">{slides[currentSlide].titleItalic}</span>
              </motion.h1>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="mb-10 max-w-md"
              >
                <p className="text-base font-light text-muted-foreground leading-relaxed">
                  {slides[currentSlide].description}
                </p>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/shop">
                  <Button size="lg" className="h-11 min-w-[160px] rounded-lg text-[11px] font-medium uppercase tracking-wider bg-foreground text-background hover:bg-foreground/90 transition-all duration-300">
                    Découvrir
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="ghost" className="h-11 min-w-[160px] rounded-lg text-[11px] font-medium uppercase tracking-wider text-foreground border border-border hover:bg-foreground/5 transition-colors">
                    L'Héritage
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Indicators */}
        <div className="absolute right-8 bottom-8 z-20 flex flex-col gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className="group flex flex-row items-center justify-end gap-3"
            >
              <span className={cn(
                "text-[10px] font-medium transition-all uppercase tracking-widest",
                i === currentSlide ? "text-foreground" : "text-foreground/20"
              )}>
                0{i + 1}
              </span>
              <div className={cn(
                "h-[1px] transition-all duration-500",
                i === currentSlide ? "w-8 bg-foreground" : "w-4 bg-foreground/20"
              )} />
            </button>
          ))}
        </div>
      </section>

      {/* 2026 Enhanced Marketplace Quick Sections */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-12">
          {/* Recently Viewed - Compact Elite Style */}
          <div className="mb-20">
            <Reveal y={10}>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-foreground/80">Recently Viewed</h3>
                <div className="h-px flex-1 mx-8 bg-border/40" />
              </div>
            </Reveal>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
              {[
                { name: "After Sun Tan", price: "21,000 CFA", oldPrice: "22,34 CFA", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=200" },
                { name: "Anthelios Hydrating", price: "35,26 CFA", oldPrice: "43,00 CFA", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=200" },
                { name: "Bariederm-CICA", price: "40,40 CFA", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=200" },
                { name: "Beauty Curly Locks", price: "19,76 CFA", img: "https://images.unsplash.com/photo-1614806687431-7e56bc441ae3?q=80&w=200" },
                { name: "Body Energizing", price: "64,34 CFA", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200" },
                { name: "Care Body & Hair", price: "41,79 CFA", img: "https://images.unsplash.com/photo-1556228578-8ef7062241a?q=80&w=200" }
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.05} y={5} className="flex-shrink-0">
                  <div className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-border hover:bg-secondary/5 transition-all duration-500 w-[240px]">
                    <div className="relative w-12 h-16 rounded-lg overflow-hidden bg-secondary/20">
                      <Image src={item.img} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium text-foreground line-clamp-1">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-foreground">{item.price}</span>
                        {item.oldPrice && <span className="text-[9px] text-muted-foreground line-through decoration-primary/40 text-foreground/40">{item.oldPrice}</span>}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Week Bestsellers - Sophisticated Grid */}
          <div>
            <Reveal y={15}>
              <div className="flex items-center justify-between mb-12">
                <div className="space-y-2">
                  <h2 className="text-2xl md:text-3xl font-serif font-light text-foreground">Week Bestsellers</h2>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">Les plus plébiscités de la semaine</p>
                </div>
                <Link href="/shop">
                  <Button variant="outline" className="rounded-full h-10 px-8 border-foreground/10 hover:border-foreground/50 text-[10px] font-medium uppercase tracking-widest transition-all gap-2 group">
                    More Products
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-x-6 gap-y-12">
              {[
                { name: "After Sun Tan Intensifying", cat: "Sunscreen, After Sun", price: "21,00 CFA", oldPrice: "22,34 CFA", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400", label: "HOT", discount: "-6%" },
                { name: "Anthelios Hydrating Lotion", cat: "Sunscreen, Body Sunscreen", price: "35,26 CFA", oldPrice: "43,00 CFA", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=400", discount: "-18%" },
                { name: "Bariederm-CICA Daily Serum", cat: "Sunscreen, After Sun", price: "40,40 CFA", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=400" },
                { name: "Beauty Curly Locks Hair Mask", cat: "Hair, Hair Masks", price: "19,76 CFA", img: "https://images.unsplash.com/photo-1614806687431-7e56bc441ae3?q=80&w=400" },
                { name: "Body Energizing Talasso-Scrub", cat: "Conditioners, Scrubs", price: "64,34 CFA", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=400" },
                { name: "Care Body & Hair Oil", cat: "Sunscreen, Hair Sun", price: "41,79 CFA", img: "https://images.unsplash.com/photo-1556228578-8ef7062241a?q=80&w=400" }
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.05} y={20}>
                  <div className="group flex flex-col gap-4">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary/10 flex items-center justify-center p-8 group-hover:bg-secondary/20 transition-colors duration-500">
                      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                        {item.discount && <span className="bg-[#B7C9AD] text-white px-3 py-1 rounded-full text-[9px] font-bold tracking-wider">{item.discount}</span>}
                        {item.label && <span className="bg-[#B7C9AD] text-white px-3 py-1 rounded-full text-[9px] font-bold tracking-wider">{item.label}</span>}
                      </div>

                      <button className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center text-foreground/40 hover:text-foreground opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Heart size={18} strokeWidth={1.2} />
                      </button>

                      <Image src={item.img} alt={item.name} fill className="object-contain p-8 group-hover:scale-110 transition-transform duration-1000" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-[13px] font-medium text-foreground/90 line-clamp-1 group-hover:text-foreground transition-colors">{item.name}</h4>
                      <p className="text-[10px] text-muted-foreground font-light">{item.cat}</p>
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-[12px] font-bold text-foreground">{item.price}</span>
                        {item.oldPrice && <span className="text-[11px] text-muted-foreground line-through decoration-primary/40 text-foreground/40">{item.oldPrice}</span>}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shop By Univers - Horizontal Scroll */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium mb-3">Univers Moomel</span>
              <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">Parcourir la Collection</h2>
            </div>
          </Reveal>

          <div className="relative group">
            <div className="flex justify-center flex-wrap gap-8 md:gap-16 px-4">
              {[
                { name: "Sérums", href: "/shop?cat=serums", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=200" },
                { name: "Corps", href: "/shop?cat=corps", image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=200" },
                { name: "Visage", href: "/shop?cat=visage", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=200" },
                { name: "Huiles", href: "/shop?cat=huiles", image: "https://moomel.sn/wp-content/uploads/2024/10/Lhuile-de-Baobab.jpeg" },
                { name: "Savons", href: "/shop?cat=nettoyants", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200" },
                { name: "Rituels", href: "/shop?cat=rituels", image: "https://moomel.sn/wp-content/uploads/2024/10/dry-hibiscus-extract.jpg" },
              ].map((cat, i) => (
                <div key={i} className="flex-shrink-0">
                  <Reveal delay={i * 0.05}>
                    <Link href={cat.href} className="group flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-secondary/30 transition-all duration-700 group-hover:shadow-[0_0_0_8px_rgba(0,0,0,0.02)]">
                        <Image src={cat.image} alt={cat.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-all">{cat.name}</span>
                    </Link>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bento - Refined Spacing */}
      <section className="py-24 px-4 md:px-8">
        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 h-auto md:h-[550px]">
          {/* Large Main Banner */}
          <Reveal className="md:col-span-2 h-full" y={20}>
            <div className="relative group overflow-hidden rounded-xl h-full shadow-sm">
              <Image
                src="https://moomel.sn/wp-content/uploads/2024/10/c2-blg-2-opt.jpg"
                alt="Main Banner"
                fill
                className="object-cover transition-transform duration-[3000ms] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-black/50 via-transparent to-transparent text-white">
                <span className="inline-block text-[10px] font-medium uppercase tracking-[0.2em] mb-4 opacity-80">Prestige Edition</span>
                <h2 className="font-serif text-3xl md:text-5xl mb-6 leading-tight font-light tracking-tight">L'Incomparable <br /><span className="italic opacity-60">Lumière d'Afrique</span></h2>
                <Button className="rounded-lg h-10 px-8 bg-white text-black hover:bg-white/90 transition-all duration-300 font-medium uppercase tracking-wider text-[11px]">
                  Explorer le Rituel
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Side Banner */}
          <Reveal delay={0.2} y={30}>
            <div className="relative group overflow-hidden rounded-xl bg-neutral-900 h-full flex flex-col justify-end p-8 shadow-sm">
              <Image
                src="https://moomel.sn/wp-content/uploads/2024/10/Lhuile-de-Baobab.jpeg"
                alt="Product Banner"
                fill
                className="object-cover opacity-50 transition-transform duration-[3000ms] group-hover:scale-110"
              />
              <div className="relative z-10 text-white">
                <h3 className="font-serif text-2xl mb-6 italic leading-relaxed font-light tracking-tight">Huile de <br />Baobab Reine</h3>
                <Link href="/shop/huiles" className="inline-flex items-center gap-4 text-[11px] font-medium uppercase tracking-widest text-primary hover:text-white transition-all">
                  SHOP THE LOOK
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Popular Section - Editorial Carousel */}
      <section className="py-32 bg-background overflow-hidden border-t border-border/30">
        <div className="container mx-auto px-4 md:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="h-[1px] w-8 bg-foreground/20" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">Chapter 02 &mdash; L'Éclat Absolu</span>
                </div>
                <h2 className="font-serif text-4xl md:text-6xl font-light text-foreground leading-[1.1]">
                  Les Iconiques <br />
                  <span className="italic opacity-60 ml-12 md:ml-20">Moomel</span>
                </h2>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/shop" className="group flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/40 hover:text-foreground transition-all duration-500">
                  Explorer la Boutique
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-500">
                    <ArrowRight size={14} />
                  </div>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <motion.div
              drag="x"
              dragConstraints={{ right: 0, left: -1200 }}
              dragTransition={{ bounceStiffness: 100, bounceDamping: 15 }}
              className="flex gap-8 md:gap-14 cursor-grab active:cursor-grabbing pb-12"
            >
              {/* Brand Story Card - The 'Soul' of the section */}
              <div className="w-[300px] md:w-[450px] flex-shrink-0">
                <Reveal delay={0.1} y={40}>
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary/10 p-10 flex flex-col justify-between group">
                    <div className="relative z-10 space-y-4">
                      <Sparkles className="text-foreground/20" size={24} />
                      <h3 className="font-serif text-3xl font-light leading-snug">L'Héritage <br /><span className="italic">Botanique</span></h3>
                      <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-[240px]">
                        Chaque flacon renferme des siècles de rituels ancestraux, magnifiés par la science contemporaine.
                      </p>
                    </div>
                    <div className="relative z-10">
                      <Link href="/about" className="text-[10px] font-medium uppercase tracking-widest border-b border-foreground/20 pb-1 hover:border-foreground transition-all">
                        Notre Engagement
                      </Link>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-1000" />
                  </div>
                </Reveal>
              </div>

              {loading ? (
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className="w-[280px] md:w-[350px] flex-shrink-0 animate-pulse bg-secondary/10 rounded-2xl aspect-[4/5]" />
                ))
              ) : products.length > 0 ? (
                products.slice(0, 4).map((product, i) => (
                  <div key={product.id} className="w-[280px] md:w-[350px] flex-shrink-0">
                    <Reveal delay={0.2 + i * 0.1}>
                      <ProductCard
                        {...product}
                        price={`${product.price} F`}
                        image={product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974'}
                        category={product.category?.name || 'Général'}
                        shopName={product.shop?.name}
                        label={i === 0 ? "Best Seller" : undefined}
                      />
                    </Reveal>
                  </div>
                ))
              ) : (
                /* Fallback Iconic Products - Ensuring section is never empty */
                [
                  { id: 'f1', name: 'Sérum Éclat Moringa', price: '25.000 F', cat: 'Soins Visage', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500', label: 'Culte' },
                  { id: 'f2', name: 'Huile de Baobab Pure', price: '18.500 F', cat: 'Huiles', img: 'https://moomel.sn/wp-content/uploads/2024/10/Lhuile-de-Baobab.jpeg', label: 'Best Seller' },
                  { id: 'f3', name: 'Élixir Hibiscus Rouge', price: '22.000 F', cat: 'Sérums', img: 'https://moomel.sn/wp-content/uploads/2024/10/dry-hibiscus-extract.jpg', label: 'Nouveau' },
                  { id: 'f4', name: 'Baume Corps Karité Solide', price: '12.000 F', cat: 'Corps', img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=500', label: 'Rare' }
                ].map((p, i) => (
                  <div key={p.id} className="w-[280px] md:w-[350px] flex-shrink-0">
                    <Reveal delay={0.2 + i * 0.1}>
                      <ProductCard
                        id={p.id}
                        name={p.name}
                        price={p.price}
                        image={p.img}
                        category={p.cat}
                        label={p.label}
                      />
                    </Reveal>
                  </div>
                ))
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diagnostic Experience - Reveal */}
      <section className="py-24 bg-background overflow-hidden border-t border-border/30">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <Reveal>
                <div className="space-y-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">Consultation Privée</span>
                  <h2 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight font-light italic text-foreground">Révélez votre <br />propre <span className="not-italic opacity-60">Essence</span></h2>
                  <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-lg">L'intelligence des plantes rencontre l'expertise sensorielle pour une routine parfaitement ajustée.</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Peau Sèche", desc: "Soins onctueux et régénérants.", badge: "Hydratation" },
                  { title: "Éclat", desc: "Unifier et illuminer le teint.", badge: "Lumière" },
                  { title: "Détox", desc: "Purifier et libérer les pores.", badge: "Pureté" },
                  { title: "Soin Intense", desc: "Préserver la jeunesse.", badge: "Age-Defy" },
                ].map((item, i) => (
                  <Reveal key={i} delay={0.1 + (i * 0.05)}>
                    <div className="group cursor-pointer p-6 rounded-xl border border-border/50 hover:border-foreground/20 transition-all duration-500 bg-secondary/5">
                      <span className="inline-block mb-3 text-[9px] font-medium uppercase tracking-widest text-muted-foreground">{item.badge}</span>
                      <h4 className="font-medium text-[15px] mb-1 tracking-tight text-foreground">{item.title}</h4>
                      <p className="text-[13px] text-muted-foreground leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.3}>
                <div className="pt-4">
                  <Button className="h-11 px-10 rounded-lg bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 font-medium uppercase tracking-wider text-[11px]">
                    COMMENCER L'EXPÉRIENCE
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.4} y={50}>
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-sm group">
                  <Image
                    src="https://moomel.sn/wp-content/uploads/2024/10/dry-hibiscus-extract.jpg"
                    alt="Secret de Beauté"
                    fill
                    className="object-cover transition-transform duration-[6000ms] group-hover:scale-110 opacity-90"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Marketplace Section - Grid */}
      <section className="py-32 bg-background border-t border-border/30">
        <div className="container mx-auto px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-20 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-medium">Sélection des Créateurs</span>
              <h2 className="font-serif text-4xl md:text-6xl font-light text-foreground">
                Le Coin des <span className="italic opacity-60">Vendeurs</span>
              </h2>
              <div className="w-12 h-px bg-border mx-auto" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {loading ? (
              Array(8).fill(0).map((_, i) => (
                <div key={i} className="animate-pulse bg-secondary/10 rounded-2xl aspect-[4/5] w-full" />
              ))
            ) : products.length > 4 ? (
              products.slice(4, 12).map((product, i) => (
                <Reveal key={product.id} delay={0.1 * (i % 4)} y={30}>
                  <ProductCard
                    {...product}
                    price={`${product.price} F`}
                    image={product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974'}
                    category={product.category?.name || 'Général'}
                    shopName={product.shop?.name}
                  />
                </Reveal>
              ))
            ) : (
              /* Fallback Marketplace Products */
              [
                { id: 'm1', name: 'Savon Noir Artisanal', price: '4.500 F', cat: 'Nettoyants', shop: 'Maison Koba', img: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=500' },
                { id: 'm2', name: 'Beurre de Karité Fouetté', price: '8.000 F', cat: 'Corps', shop: 'Teranga Bliss', img: 'https://images.unsplash.com/photo-1614806687431-7e56bc441ae3?q=80&w=500' },
                { id: 'm3', name: 'Huile de Datte de Désert', price: '15.000 F', cat: 'Soins', shop: 'Désert d’Or', img: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=500' },
                { id: 'm4', name: 'Gommage Bio au Café', price: '6.500 F', cat: 'Corps', shop: 'Café & Soin', img: 'https://images.unsplash.com/photo-1628191010210-a59de33e5baa?q=80&w=500' }
              ].map((p, i) => (
                <Reveal key={p.id} delay={0.1 * (i % 4)} y={30}>
                  <ProductCard
                    id={p.id}
                    name={p.name}
                    price={p.price}
                    image={p.img}
                    category={p.cat}
                    shopName={p.shop}
                  />
                </Reveal>
              ))
            )}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-20 text-center">
              <Link href="/shop">
                <Button variant="outline" className="rounded-lg px-12 h-12 border-foreground/10 hover:border-foreground/40 text-[11px] font-medium uppercase tracking-[0.2em] transition-all">
                  Découvrir tous les vendeurs
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partners - Infinite Carousel */}
      <section className="py-24 bg-background border-y border-border/30 overflow-hidden">
        <div className="container mx-auto px-4 mb-12">
          <Reveal>
            <p className="text-center text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground opacity-60 italic">LA RÉFÉRENCE DU LUXE AFRICAIN</p>
          </Reveal>
        </div>

        <div className="relative flex overflow-hidden">
          <motion.div
            className="flex items-center gap-20 md:gap-32 whitespace-nowrap px-10"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {/* Items */}
            <div className="flex items-center gap-20 md:gap-32 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
              {['FORBES AFRICA', 'VOGUE LUXE', 'BAZAAR', 'LE MONDE', 'ELLE', 'L\'OFFICIEL'].map(name => (
                <span key={name} className="text-xl md:text-3xl font-serif font-light tracking-tight italic text-foreground flex-shrink-0">{name}</span>
              ))}
            </div>
            {/* Duplicate */}
            <div className="flex items-center gap-20 md:gap-32 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
              {['FORBES AFRICA', 'VOGUE LUXE', 'BAZAAR', 'LE MONDE', 'ELLE', 'L\'OFFICIEL'].map(name => (
                <span key={name} className="text-xl md:text-3xl font-serif font-light tracking-tight italic text-foreground flex-shrink-0">{name}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full Editorial Story - Reveal */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-4 lg:px-20">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <Reveal className="w-full lg:w-1/2 relative" y={40}>
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-sm z-10 group">
                  <Image src="https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=2000" alt="Héritage Moomel" fill className="object-cover transition-transform duration-[5000ms] group-hover:scale-105" />
                </div>
              </div>
            </Reveal>

            <div className="w-full lg:w-1/2 space-y-10">
              <Reveal delay={0.2}>
                <div className="space-y-6 text-center lg:text-left">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">L'Âme du Projet</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-light italic text-foreground tracking-tight">L'Âme de la <br /><span className="not-italic opacity-60">Terre Mère</span></h2>
                  <div className="w-16 h-px bg-border mx-auto lg:mx-0 my-8" />
                  <p className="text-xl font-light leading-relaxed text-muted-foreground italic font-serif max-w-xl">"Un serment de vérité entre la nature sauvage et votre peau précieuse."</p>
                  <p className="text-base font-light text-muted-foreground max-w-lg">Le destin des coopératives locales et l'excellence du savoir-faire artisanal sénégalais.</p>
                </div>
              </Reveal>

              <div className="flex flex-col sm:flex-row gap-12 justify-center lg:justify-start pt-6">
                <Reveal delay={0.4}>
                  <div className="flex flex-col items-center lg:items-start group">
                    <span className="text-4xl font-serif font-light mb-1 tracking-tight text-foreground">120k+</span>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">CLIENTES</span>
                  </div>
                </Reveal>
                <Reveal delay={0.5}>
                  <div className="flex flex-col items-center lg:items-start group">
                    <span className="text-4xl font-serif font-light mb-1 tracking-tight text-foreground">100%</span>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">ETHIQUE</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Section - Final CTA */}
      <section className="py-24 bg-foreground text-background rounded-2xl mx-4 md:mx-12 overflow-hidden relative mb-20">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: `url("https://moomel.sn/wp-content/uploads/2024/10/dry-hibiscus-extract.jpg")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <Reveal y={20}>
            <div className="space-y-8 max-w-3xl mx-auto">
              <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] opacity-60 mb-2">L'Expérience Officielle</span>
              <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight">Écrivez votre <br /><span className="italic opacity-40">Héritage</span></h2>
              <p className="text-background/60 text-base font-light mb-10 max-w-md mx-auto">Rejoignez le cercle de celles qui célèbrent leur authenticité.</p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/shop">
                  <Button size="lg" className="h-11 px-10 rounded-lg bg-background text-foreground hover:bg-background/90 transition-all duration-300 font-medium uppercase tracking-wider text-[11px]">
                    BOUTIQUE
                  </Button>
                </Link>
                <Link href="/journal">
                  <Button size="lg" variant="ghost" className="h-11 px-10 rounded-lg text-background border-background/20 hover:bg-background/10 transition-all duration-300 font-medium uppercase tracking-wider text-[11px]">
                    LE JOURNAL
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fixed Background Texture - Subtler */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.01] mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </div>
  )
}
