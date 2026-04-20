'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    LogOut,
    Package,
    Truck,
    BarChart3,
    Store,
    User as UserIcon,
    Heart,
    History,
    ShoppingCart,
    Bell,
    Search,
    ChevronRight,
    Menu,
    X,
    Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut, useSession } from 'next-auth/react';

interface SidebarLink {
    name: string;
    href: string;
    icon: any;
}

export default function PanelLayoutShell({
    children,
}: {
    children: React.ReactNode
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();
    const { data: session } = useSession();

    const isAdmin = pathname.startsWith('/admin');
    const isSeller = pathname.startsWith('/seller');
    const isUser = pathname.startsWith('/dashboard');

    let links: SidebarLink[] = [];
    let panelTitle = "Mon Espace";
    let panelSubTitle = "Utilisateur";

    if (isAdmin) {
        links = [
            { name: 'Vue d\'ensemble', href: '/admin', icon: LayoutDashboard },
            { name: 'Vendeurs', href: '/admin/sellers', icon: Store },
            { name: 'Produits', href: '/admin/products', icon: Package },
            { name: 'Catégories', href: '/admin/categories', icon: Tag },
            { name: 'Utilisateurs', href: '/admin/users', icon: Users },
            { name: 'Commandes', href: '/admin/orders', icon: Truck },
            { name: 'Statistiques', href: '/admin/stats', icon: BarChart3 },
            { name: 'Paramètres', href: '/admin/settings', icon: Settings },
        ];
        panelTitle = "Administration";
        panelSubTitle = "Marketplace Control";
    } else if (isSeller) {
        links = [
            { name: 'Ma Boutique', href: '/seller', icon: LayoutDashboard },
            { name: 'Mes Produits', href: '/seller/products', icon: Package },
            { name: 'Commandes Client', href: '/seller/orders', icon: Truck },
            { name: 'Stock', href: '/seller/stock', icon: ShoppingBag },
            { name: 'Ventes', href: '/seller/sales', icon: BarChart3 },
            { name: 'Profil Boutique', href: '/seller/settings', icon: Store },
        ];
        panelTitle = "Vendeur";
        panelSubTitle = "Shop Manager";
    } else {
        links = [
            { name: 'Mon Compte', href: '/dashboard', icon: LayoutDashboard },
            { name: 'Mes Commandes', href: '/dashboard/orders', icon: ShoppingBag },
            { name: 'Liste de Souhaits', href: '/dashboard/wishlist', icon: Heart },
            { name: 'Historique d\'achats', href: '/dashboard/history', icon: History },
            { name: 'Profil & Sécurité', href: '/dashboard/profile', icon: UserIcon },
        ];
    }

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-white">
            <div className="p-8 pb-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-bold font-serif shadow-lg shadow-primary-900/10 transition-transform group-hover:rotate-6">
                        M
                    </div>
                    <div>
                        <span className="font-serif font-bold text-lg text-neutral-900 block leading-none mb-1">{panelTitle}</span>
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{panelSubTitle}</span>
                    </div>
                </Link>
                <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-neutral-400">
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto">
                {links.map((link) => {
                    const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                    const Icon = link.icon;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center gap-3 px-4 py-3.5 text-sm font-bold rounded-2xl transition-all duration-300 group relative ${isActive
                                ? 'bg-neutral-900 text-white shadow-xl shadow-neutral-900/10'
                                : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
                                }`}
                        >
                            <Icon size={18} className={`${isActive ? 'text-primary-300' : 'text-neutral-400 group-hover:text-neutral-900'}`} />
                            {link.name}
                            {isActive && (
                                <motion.div layoutId="active-pill" className="absolute left-[-16px] w-1.5 h-6 bg-primary-500 rounded-r-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-neutral-100 space-y-2">
                <Link href="/" className="flex items-center gap-3 px-4 py-2 hover:bg-neutral-50 rounded-xl text-neutral-500 text-sm font-medium transition-all group">
                    <Store size={18} className="group-hover:text-primary-600" /> Boutique Publique
                </Link>
                <button onClick={() => signOut()} className="flex items-center gap-3 px-4 py-2 hover:bg-red-50 rounded-xl text-red-500 text-sm font-medium transition-all group w-full text-left">
                    <LogOut size={18} /> Déconnexion
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FAFAF9] flex">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex flex-col w-64 fixed h-full border-r border-neutral-200 bg-white z-20">
                <SidebarContent />
            </aside>

            {/* Sidebar Mobile */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: -320 }}
                            animate={{ x: 0 }}
                            exit={{ x: -320 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute top-0 left-0 w-80 h-full bg-white shadow-2xl overflow-hidden"
                        >
                            <SidebarContent />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col lg:pl-64">
                {/* Panel Header */}
                <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-neutral-200 h-20 flex items-center justify-between px-4 sm:px-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 lg:hidden text-neutral-600 hover:bg-neutral-100 rounded-xl"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="hidden sm:flex items-center bg-neutral-100 rounded-full px-4 py-2 w-64">
                            <Search size={18} className="text-neutral-400 mr-2" />
                            <input type="text" placeholder="Rechercher..." className="bg-transparent text-sm focus:outline-none w-full" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-neutral-500 hover:bg-neutral-100 rounded-xl relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>
                        <div className="h-8 w-px bg-neutral-200 mx-2 hidden sm:block" />
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-neutral-900">{session?.user?.name || 'User'}</p>
                                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">{isAdmin ? 'Admin' : isSeller ? 'Seller' : 'Member'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary-100 border border-primary-200 overflow-hidden shadow-inner">
                                {/* Imagine Avatar */}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-4 sm:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
