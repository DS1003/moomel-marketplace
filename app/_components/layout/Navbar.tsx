'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/_components/providers/LanguageProvider';
import LanguageSwitcher from '@/app/_components/ui/LanguageSwitcher';
import { useSettings } from '@/app/_components/providers/SettingsProvider';
import { ShoppingCart, User, Menu, X, LayoutDashboard, Search, Heart, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const settings = useSettings();
    const { data: session } = useSession();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isPanelPage = pathname?.includes('/admin') || pathname?.includes('/seller') || pathname?.includes('/dashboard');

    if (isPanelPage) return null;

    const menuItems = [
        { label: t.nav.home, href: '/' },
        { label: t.nav.brands, href: '#' },
        { label: t.nav.shop, href: '/shop' },
        { label: t.nav.treasures, href: '#' },
        { label: t.nav.about, href: '/about' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b ${isScrolled
                        ? 'bg-white/80 backdrop-blur-xl border-white/20 shadow-sm py-3'
                        : 'bg-transparent border-transparent py-6'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group relative z-50">
                            <motion.div
                                layout
                                className={`relative overflow-hidden rounded-full bg-white shadow-sm border border-neutral-100 ${isScrolled ? 'w-10 h-10' : 'w-12 h-12 md:w-14 md:h-14'}`}
                            >
                                <Image
                                    src="https://res.cloudinary.com/dgro5x4h8/image/upload/v1765297757/Logo_512_vwh0kd.png"
                                    alt="Moomel Logo"
                                    fill
                                    className="object-contain p-1 group-hover:scale-110 transition-transform duration-500"
                                    priority
                                />
                            </motion.div>
                            <div className={`flex flex-col transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-100 text-white'}`}>
                                <span className={`font-serif font-bold leading-none tracking-tight ${isScrolled ? 'text-2xl text-[#292524]' : 'text-2xl md:text-3xl text-white mix-blend-difference'}`}>
                                    moomel
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className={`hidden lg:flex items-center gap-1 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 border border-white/10 ${isScrolled ? 'text-[#54361F]' : 'text-white'}`}>
                            {menuItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`px-4 py-2 text-sm font-medium transition-all rounded-full relative group hover:bg-white/20 ${isActive ? 'bg-white/20 font-bold' : ''}`}
                                    >
                                        <span className={`relative z-10 ${isScrolled ? 'text-[#54361F]' : 'text-white'}`}>{item.label}</span>
                                    </Link>
                                )
                            })}
                        </div>

                        {/* Right Side Actions */}
                        <div className={`hidden lg:flex items-center gap-6 ${isScrolled ? 'text-[#54361F]' : 'text-white'}`}>
                            {/* Search */}
                            <button className="hover:scale-110 transition-transform">
                                <Search size={20} className={isScrolled ? '' : 'drop-shadow-md'} />
                            </button>

                            {/* Wishlist */}
                            <Link href="#" className="relative hover:scale-110 transition-transform">
                                <Heart size={20} className={isScrolled ? '' : 'drop-shadow-md'} />
                                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#B88636] text-white text-[10px] flex items-center justify-center rounded-full font-bold shadow-sm">0</span>
                            </Link>

                            {/* Cart */}
                            <Link href="/cart" className="relative hover:scale-110 transition-transform">
                                <ShoppingCart size={20} className={isScrolled ? '' : 'drop-shadow-md'} />
                                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#B88636] text-white text-[10px] flex items-center justify-center rounded-full font-bold shadow-sm">0</span>
                            </Link>

                            <div className="h-6 w-px bg-current opacity-20 mx-2"></div>

                            {/* Login / User */}
                            {!session ? (
                                <Link href="/auth/signin" className={`text-sm font-bold tracking-wide hover:underline ${isScrolled ? '' : 'drop-shadow-md'}`}>
                                    {t.nav.login}
                                </Link>
                            ) : (
                                <div className="relative group cursor-pointer">
                                    <div className="w-10 h-10 rounded-full bg-white border-2 border-white/30 overflow-hidden shadow-lg">
                                        {session.user?.image ? (
                                            <Image src={session.user.image} alt="User" fill className="object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-[#B88636] text-white font-bold text-lg">
                                                {session.user?.name?.[0]?.toUpperCase() || 'U'}
                                            </div>
                                        )}
                                    </div>

                                    {/* Dropdown */}
                                    <div className="absolute top-full right-0 mt-4 w-56 bg-white rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-neutral-100">
                                        <div className="px-4 py-3 border-b border-neutral-100 mb-2">
                                            <p className="text-sm font-bold text-[#292524]">{session.user?.name}</p>
                                            <p className="text-xs text-neutral-400 truncate">{session.user?.email}</p>
                                        </div>
                                        <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-600 hover:bg-[#F9F7F2] hover:text-[#B88636] rounded-xl transition-colors">
                                            <LayoutDashboard size={16} /> Tab. de bord
                                        </Link>
                                        {session.user?.role === 'ADMIN' && (
                                            <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-600 hover:bg-[#F9F7F2] hover:text-[#B88636] rounded-xl transition-colors">
                                                <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center text-[8px] text-white font-bold">A</span> Admin
                                            </Link>
                                        )}
                                        <button onClick={() => signOut()} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-1">
                                            <LogOut size={16} /> Déconnexion
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <div className="lg:hidden flex items-center gap-4 text-[#54361F]">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className={`p-2 transition-colors rounded-full bg-white/20 backdrop-blur-md ${isScrolled ? 'text-[#292524]' : 'text-white mix-blend-difference'}`}
                            >
                                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Fullscreen Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: '-100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '-100%' }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                        className="fixed inset-0 bg-[#292524] z-[90] flex flex-col justify-center items-center text-[#F9F7F2]"
                    >
                        <div className="flex flex-col gap-8 text-center">
                            {menuItems.map((item, i) => (
                                <Link
                                    key={i}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-4xl font-serif font-medium hover:text-[#B88636] transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <div className="mt-12 flex gap-6">
                            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center"><Search size={20} /></button>
                            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center"><ShoppingCart size={20} /></button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
