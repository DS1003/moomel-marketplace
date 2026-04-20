'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/_components/providers/LanguageProvider';
import { useSettings } from '@/app/_components/providers/SettingsProvider';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    const settings = useSettings();
    const { t } = useLanguage();
    const pathname = usePathname();

    const isPanelPage = pathname?.includes('/admin') || pathname?.includes('/seller') || pathname?.includes('/dashboard');

    if (isPanelPage) return null;

    return (
        <footer className="relative bg-[#292524] text-[#F9F7F2] overflow-hidden pt-20 md:pt-28 pb-10">
            {/* Ambient Lighting */}
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#B88636]/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#BE123C]/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-20">

                    {/* Brand Column */}
                    <div className="md:col-span-5 flex flex-col items-start gap-8">
                        <Link href="/" className="inline-flex items-center gap-3 group">
                            <div className="relative w-12 h-12 bg-white rounded-full p-1 shadow-2xl shadow-[#B88636]/20 transition-transform duration-700 group-hover:rotate-180">
                                <Image
                                    src="https://res.cloudinary.com/dgro5x4h8/image/upload/v1765297757/Logo_512_vwh0kd.png"
                                    alt="Moomel Logo"
                                    fill
                                    className="object-contain p-1"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-serif tracking-tight text-[#F9F7F2]">
                                    {settings.site_name}
                                </span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D9B87D] font-medium">Marketplace</span>
                            </div>
                        </Link>
                        <p className="text-[#A8A29E] text-lg font-light leading-relaxed max-w-sm">
                            {t.footer.desc}
                        </p>

                        <div className="flex gap-4">
                            {[
                                { label: 'Instagram', icon: Instagram },
                                { label: 'Facebook', icon: Facebook },
                                { label: 'Twitter', icon: Twitter },
                                { label: 'LinkedIn', icon: Linkedin }
                            ].map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={index}
                                        href="#"
                                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#292524] hover:bg-[#D9B87D] hover:border-[#D9B87D] hover:-translate-y-1 transition-all duration-300"
                                        aria-label={social.label}
                                    >
                                        <Icon size={18} />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    <div className="hidden md:block md:col-span-1"></div>

                    {/* Navigation Links */}
                    <div className="md:col-span-3">
                        <h3 className="text-xl font-serif text-[#D9B87D] mb-8">{t.footer.navigation}</h3>
                        <ul className="space-y-4">
                            {[
                                { label: t.nav.home, href: '/' },
                                { label: t.nav.shop, href: '/shop' },
                                { label: t.nav.about, href: '/about' },
                                { label: t.nav.contact, href: '/contact' }
                            ].map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="group flex items-center gap-3 text-[#E7E5E4] hover:text-white transition-colors duration-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#B88636] scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                                        <span className="text-base font-light group-hover:translate-x-1 transition-transform duration-300">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className="md:col-span-3">
                        <h3 className="text-xl font-serif text-[#D9B87D] mb-8">{t.footer.legal}</h3>
                        <ul className="space-y-4">
                            {['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Return Policy'].map((item, index) => (
                                <li key={index}>
                                    <Link href="#" className="text-[#A8A29E] hover:text-[#D9B87D] transition-colors duration-300 font-light text-sm flex items-center gap-2 group">
                                        <span className="h-px w-0 bg-[#D9B87D] group-hover:w-4 transition-all duration-300"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 py-8 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-[#78716C] font-light">
                    <p className="mb-4 md:mb-0 tracking-wide">
                        © {new Date().getFullYear()} {settings.site_name}. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        <span className="hover:text-[#D9B87D] transition-colors cursor-pointer">Sénégal 🇸🇳</span>
                        <span className="flex items-center gap-2">
                            Designed with elegance in <span className="text-[#B88636]">Dakar</span>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
