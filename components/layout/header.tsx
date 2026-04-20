"use client"

import Link from "next/link"
import Image from "next/image"
import * as React from "react" // Added back
import { usePathname } from "next/navigation"
import { Search, ShoppingBag, Menu, X, User, ChevronDown, Heart } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { TopBar } from "./top-bar"
import { Badge } from "@/components/ui/badge"

export function Header() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const [isSearchOpen, setIsSearchOpen] = React.useState(false)
    const [activeHover, setActiveHover] = React.useState<string | null>(null)
    const pathname = usePathname()

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    if (pathname?.startsWith("/admin")) return null

    const navLinks = [
        { href: "/", label: "Accueil" },
        {
            href: "/shop",
            label: "Boutique",
            hasMenu: true,
            menuItems: [
                { label: "Soins Visage", href: "/shop?cat=visage", desc: "Sérums, crèmes et nettoyants bio" },
                { label: "Corps & Bain", href: "/shop?cat=corps", desc: "Gommages, huiles et laits" },
                { label: "Cheveux", href: "/shop?cat=cheveux", desc: "Masques, shampoings solides" },
                { label: "Huiles Précieuses", href: "/shop?cat=huiles", desc: "Baobab, Moringa, Hibiscus" },
            ]
        },
        { href: "/brands", label: "Marques" },
        { href: "/journal", label: "Journal" },
        { href: "/about", label: "À propos" },
    ]

    return (
        <>
            <TopBar />
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className={cn(
                    "sticky top-0 left-0 right-0 z-40 transition-all duration-500",
                    isScrolled
                        ? "bg-background/80 backdrop-blur-xl border-b border-border py-1 shadow-sm"
                        : "bg-background/40 backdrop-blur-md border-b border-transparent py-2.5"
                )}
                onMouseLeave={() => setActiveHover(null)}
                suppressHydrationWarning
            >
                <div className="container mx-auto px-4 md:px-8" suppressHydrationWarning>
                    <div className="flex items-center justify-between">
                        {/* Desktop Nav - Left */}
                        <nav className="hidden lg:flex items-center gap-10 flex-1">
                            {navLinks.slice(0, 3).map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1, duration: 0.8 }}
                                    className="relative group"
                                    onMouseEnter={() => setActiveHover(link.label)}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            "text-[11px] font-medium uppercase tracking-[0.2em] transition-all hover:text-foreground/60 py-1 flex items-center gap-1.5",
                                            pathname === link.href ? "text-foreground" : "text-foreground/70"
                                        )}
                                    >
                                        {link.label}
                                        {link.hasMenu && <ChevronDown size={12} strokeWidth={1.5} className="opacity-40 group-hover:rotate-180 transition-transform" />}
                                    </Link>
                                    <span className="absolute bottom-1 left-0 w-0 h-[1px] bg-foreground transition-all duration-500 group-hover:w-full" />
                                </motion.div>
                            ))}
                        </nav>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="lg:hidden p-2 -ml-2 text-foreground"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} strokeWidth={1.2} />
                        </button>

                        {/* Logo - Centered */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                            className="flex justify-center flex-1"
                        >
                            <Link href="/" className="relative group z-50">
                                <motion.div
                                    whileHover={{ scale: 1.02, filter: "brightness(1.1)" }}
                                    transition={{ duration: 0.4 }}
                                    className="relative h-9 w-28 md:h-11 md:w-34"
                                >
                                    <Image
                                        src="https://moomel.sn/wp-content/uploads/2024/12/Logo-512-4.png"
                                        alt="Moomel Logo"
                                        className="w-full h-full object-contain"
                                        fill
                                        priority

                                    />
                                </motion.div>
                            </Link>
                        </motion.div>

                        {/* Actions & Right Nav */}
                        <div className="flex items-center justify-end gap-2 md:gap-4 flex-1">
                            <nav className="hidden lg:flex items-center gap-10 mr-8">
                                {navLinks.slice(3).map((link, i) => (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                                        className="relative group"
                                    >
                                        <Link
                                            href={link.href}
                                            className={cn(
                                                "text-[11px] font-medium uppercase tracking-[0.2em] transition-all hover:text-foreground/60 py-1",
                                                pathname === link.href ? "text-foreground" : "text-foreground/70"
                                            )}
                                        >
                                            {link.label}
                                        </Link>
                                        <span className="absolute bottom-1 left-0 w-0 h-[1px] bg-foreground transition-all duration-500 group-hover:w-full" />
                                    </motion.div>
                                ))}
                            </nav>

                            <motion.div
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="flex items-center gap-2"
                            >
                                <button
                                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                                    className="p-2 text-foreground/80 hover:text-foreground transition-colors"
                                >
                                    <Search size={22} strokeWidth={1.2} />
                                </button>

                                <Link href="/auth/signin" className="hidden md:block p-2 text-foreground/80 hover:text-foreground transition-colors">
                                    <User size={22} strokeWidth={1.2} />
                                </Link>

                                <Link href="/cart" className="relative p-2 text-foreground/80 hover:text-foreground transition-colors">
                                    <ShoppingBag size={22} strokeWidth={1.2} />
                                    <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[8px] font-bold text-background shadow-sm">2</span>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                    {activeHover === "Boutique" && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 right-0 bg-white border-t border-neutral-100 shadow-xl py-12 text-foreground"
                            onMouseEnter={() => setActiveHover("Boutique")}
                            onMouseLeave={() => setActiveHover(null)}
                        >
                            <div className="container mx-auto px-6 grid grid-cols-4 gap-8">
                                <div className="col-span-1 border-r border-neutral-100 pr-8">
                                    <h4 className="font-serif text-2xl font-medium mb-4">La Boutique</h4>
                                    <p className="text-muted-foreground text-sm mb-6 font-light">Découvrez nos gammes de produits séléctionnés avec soin auprès des meilleurs artisans locaux.</p>
                                    <Link href="/shop" className="text-foreground font-medium text-sm hover:underline tracking-tight">Voir tout le catalogue &rarr;</Link>
                                </div>
                                <div className="col-span-3 grid grid-cols-3 gap-6">
                                    {navLinks.find(l => l.label === "Boutique")?.menuItems?.map((item) => (
                                        <Link key={item.label} href={item.href} className="group p-4 rounded-xl hover:bg-neutral-50 transition-colors">
                                            <h5 className="font-medium text-base mb-1 group-hover:text-primary transition-colors tracking-tight">{item.label}</h5>
                                            <p className="text-xs text-muted-foreground font-light">{item.desc}</p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Search Overlay */}
                <AnimatePresence>
                    {isSearchOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 right-0 bg-white border-y border-neutral-100 shadow-lg p-4 text-foreground"
                        >
                            <div className="container mx-auto max-w-2xl relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                                <input
                                    className="w-full bg-neutral-100 rounded-full py-3 pl-12 pr-12 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                    placeholder="Rechercher un produit, une marque, une catégorie..."
                                    autoFocus
                                />
                                <button onClick={() => setIsSearchOpen(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                    <X size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "-100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                        className="fixed inset-0 z-[60] bg-background flex flex-col p-8 lg:hidden overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-16">
                            <div className="relative h-12 w-36">
                                <Image
                                    src="https://moomel.sn/wp-content/uploads/2024/12/Logo-512-4.png"
                                    alt="Moomel Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-full bg-secondary/50 hover:bg-secondary transition-colors text-foreground">
                                <X size={24} strokeWidth={1} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-8 flex-1">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1, duration: 0.8 }}
                                    className="space-y-4"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-4xl font-serif font-light text-foreground hover:text-foreground/60 transition-colors block tracking-tight"
                                    >
                                        {link.label}
                                    </Link>
                                    {link.hasMenu && (
                                        <div className="pl-6 border-l border-border flex flex-col gap-6 py-2">
                                            {link.menuItems?.map((sub) => (
                                                <Link
                                                    key={sub.label}
                                                    href={sub.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="text-muted-foreground hover:text-foreground text-[11px] font-medium uppercase tracking-[0.2em] transition-colors"
                                                >
                                                    {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mt-12 pt-12 border-t border-border"
                        >
                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <Link href="/auth/signin" className="flex flex-col items-center justify-center p-6 bg-secondary/30 rounded-xl gap-3 shadow-sm border border-border/50" onClick={() => setIsMobileMenuOpen(false)}>
                                    <User size={20} strokeWidth={1.2} className="text-foreground/60" />
                                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Compte</span>
                                </Link>
                                <Link href="/wishlist" className="flex flex-col items-center justify-center p-6 bg-secondary/30 rounded-xl gap-3 shadow-sm border border-border/50" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Heart size={20} strokeWidth={1.2} className="text-foreground/60" />
                                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Favoris</span>
                                </Link>
                            </div>
                            <Button className="w-full h-12 rounded-lg bg-foreground text-background font-medium uppercase tracking-widest text-[11px]" size="lg" asChild onClick={() => setIsMobileMenuOpen(false)}>
                                <Link href="/auth/signin">Se connecter</Link>
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
