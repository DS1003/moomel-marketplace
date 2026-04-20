import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Linkedin, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
    return (
        <footer className="bg-neutral-950 pt-32 pb-16 text-white overflow-hidden relative">
            {/* Subtle Architectural Background Text */}
            <div className="absolute -bottom-20 -right-20 opacity-[0.03] select-none pointer-events-none hidden lg:block">
                <span className="text-[25rem] font-serif font-black italic tracking-tighter">Moomel</span>
            </div>

            <div className="container relative z-10 mx-auto px-6 md:px-16 lg:px-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-12 mb-28">
                    {/* Brand & Mission */}
                    <div className="space-y-12">
                        <Link href="/" className="inline-block transition-transform duration-500 hover:scale-105">
                            <div className="relative h-20 w-40">
                                <Image
                                    src="https://moomel.sn/wp-content/uploads/2024/12/Logo-512-4-e1770384711347.png"
                                    alt="Moomel Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </Link>
                        <p className="text-white text-[13px] font-regular leading-relaxed max-w-xs uppercase tracking-[0.2em]">
                            Le luxe authentique du Sénégal, sculpté pour l'éternité et la pureté.
                        </p>
                        <div className="flex gap-8">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="group transition-all duration-500">
                                    <Icon size={18} className="text-neutral-600 group-hover:text-primary transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation - L'Univers */}
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.5em] mb-12 text-primary/40 italic">L'Univers</h3>
                        <ul className="space-y-5 text-[14px] font-light text-neutral-400">
                            <li><Link href="/shop" className="hover:text-white transition-colors">La Boutique</Link></li>
                            <li><Link href="/shop?cat=rituels" className="hover:text-white transition-colors">Nos Rituels</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">Notre Héritage</Link></li>
                            <li><Link href="/journal" className="hover:text-white transition-colors">Le Journal</Link></li>
                        </ul>
                    </div>

                    {/* Support - Conciergerie */}
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.5em] mb-12 text-primary/40 italic">Conciergerie</h3>
                        <ul className="space-y-5 text-[14px] font-light text-neutral-400">
                            <li><Link href="/contact" className="hover:text-white transition-colors">Nous Contacter</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition-colors">Assistance & FAQ</Link></li>
                            <li><Link href="/shipping" className="hover:text-white transition-colors">Livraison & Suivi</Link></li>
                            <li><Link href="/returns" className="hover:text-white transition-colors">Retours & Échanges</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter - Le Cercle */}
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.5em] mb-12 text-primary/40 italic">Le Cercle Moomel</h3>
                        <p className="text-[14px] font-light text-neutral-400 mb-10 leading-relaxed">
                            Inscrivez-vous pour accéder à nos avant-premières et conseils d'experts.
                        </p>
                        <form className="relative flex items-center group max-w-[280px]">
                            <Input
                                placeholder="E-mail"
                                className="h-14 bg-white/5 border-white/10 text-white placeholder:text-neutral-600 focus-visible:ring-primary/40 rounded-full pl-8 pr-16 transition-all"
                            />
                            <button className="absolute right-2 h-10 w-10 rounded-full bg-white text-neutral-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 group-hover:scale-110 shadow-xl">
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-600">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
                        <p>© 2026 Moomel. Tous droits réservés.</p>
                        <span className="hidden md:inline h-1 w-1 bg-neutral-800 rounded-full" />
                        <Link href="/terms" className="hover:text-white transition-colors">CGV</Link>
                        <Link href="/privacy" className="hover:text-white transition-colors">Confidentialité</Link>
                    </div>
                    <div className="flex gap-10">
                        <span className="opacity-40 italic">Moomel Marketplace v2.0</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
