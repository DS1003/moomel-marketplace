import { Settings, Percent, Wallet, Shield, Globe, Palette, Bell } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default async function AdminSettingsPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-foreground mb-2 flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-primary/10">
                            <Settings className="text-primary" size={32} />
                        </div>
                        Configuration du Système
                    </h1>
                    <p className="text-muted-foreground text-lg font-light italic">Personnalisez et optimisez les paramètres globaux de votre marketplace.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="rounded-full px-8 font-bold border-2">Sauvegarder</Button>
                    <Button className="rounded-full px-8 font-bold shadow-xl shadow-primary/20 transition-all hover:scale-105">Appliquer</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* Brand Identity */}
                <div className="bg-card rounded-[40px] border border-border/50 shadow-sm overflow-hidden flex flex-col p-8 lg:p-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                            <Globe size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-2xl text-foreground tracking-tight">Identité de Marque</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Nom du Site</label>
                            <Input defaultValue="Moomel Marketplace" className="h-14 bg-secondary/20 border-transparent rounded-2xl text-base px-6 focus:bg-background focus:ring-primary/20 transition-all font-medium" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Slogan Principal (Hero)</label>
                            <Input defaultValue="Le luxe authentique du Sénégal, sculpté pour l'éternité." className="h-14 bg-secondary/20 border-transparent rounded-2xl text-base px-6 focus:bg-background focus:ring-primary/20 transition-all" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Langues Actives</label>
                            <div className="flex flex-wrap gap-3">
                                <Badge variant="default" className="px-6 py-2 rounded-full cursor-pointer font-bold transition-all hover:scale-105">Français</Badge>
                                <Badge variant="secondary" className="px-6 py-2 rounded-full cursor-pointer font-bold opacity-50 hover:opacity-100 transition-all">Anglais</Badge>
                                <Badge variant="secondary" className="px-6 py-2 rounded-full cursor-pointer font-bold opacity-50 hover:opacity-100 transition-all">Wolof</Badge>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Economic Policy */}
                <div className="bg-card rounded-[40px] border border-border/50 shadow-sm overflow-hidden flex flex-col p-8 lg:p-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center border border-green-100">
                            <Wallet size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-2xl text-foreground tracking-tight">Politique Économique</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Commission Vendeur (%)</label>
                                <div className="relative">
                                    <Input type="number" defaultValue={10} className="h-14 bg-secondary/20 border-transparent rounded-2xl text-base px-6 font-bold" />
                                    <Percent size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Frais de Service (Fixe FCFA)</label>
                                <Input type="number" defaultValue={500} className="h-14 bg-secondary/20 border-transparent rounded-2xl text-base px-6 font-bold" />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Seuil de Livraison Gratuite (FCFA)</label>
                            <div className="relative group">
                                <Input type="number" defaultValue={25000} className="h-14 bg-secondary/20 border-transparent rounded-2xl text-base px-6 font-bold" />
                                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black text-muted-foreground">FCFA</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Appearance & Theme */}
                <div className="bg-card rounded-[40px] border border-border/50 shadow-sm overflow-hidden flex flex-col p-8 lg:p-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                            <Palette size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-2xl text-foreground tracking-tight">Thème & Apparence</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="flex flex-col items-center gap-4 p-8 rounded-[32px] bg-neutral-900 border-2 border-primary ring-8 ring-primary/5 cursor-pointer group transition-all">
                            <div className="h-10 w-10 rounded-full bg-primary shadow-[0_0_20px_rgba(184,134,54,0.3)]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Classic Gold</span>
                        </div>
                        <div className="flex flex-col items-center gap-4 p-8 rounded-[32px] bg-secondary/20 grayscale hover:grayscale-0 hover:bg-neutral-50 border-2 border-transparent transition-all cursor-pointer">
                            <div className="h-10 w-10 rounded-full bg-emerald-700 shadow-lg shadow-emerald-700/10" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Botanical</span>
                        </div>
                        <div className="flex flex-col items-center gap-4 p-8 rounded-[32px] bg-secondary/20 grayscale hover:grayscale-0 hover:bg-neutral-50 border-2 border-transparent transition-all cursor-pointer">
                            <div className="h-10 w-10 rounded-full bg-rose-400 shadow-lg shadow-rose-400/10" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Rosé Luxe</span>
                        </div>
                    </div>
                </div>

                {/* Critical Security */}
                <div className="bg-card rounded-[40px] border border-border/50 shadow-sm overflow-hidden flex flex-col p-8 lg:p-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center border border-red-100">
                            <Shield size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-2xl text-foreground tracking-tight">Système & Sécurité</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-6 rounded-[32px] bg-neutral-50 border border-border/50 group hover:border-orange-200 transition-all">
                            <div className="flex items-center gap-6">
                                <div className="h-14 w-14 rounded-2xl bg-white border border-border/50 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-orange-50 transition-all duration-500">
                                    <Bell className="text-orange-500" size={24} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-foreground">Mode Maintenance</span>
                                    <span className="text-xs text-muted-foreground font-light max-w-[200px]">Désactiver temporairement les ventes publiques.</span>
                                </div>
                            </div>
                            <Button variant="outline" className="rounded-full px-8 h-12 border-orange-200 text-orange-600 hover:bg-orange-50 font-black text-[10px] uppercase tracking-widest transition-all hover:px-10">Activer</Button>
                        </div>
                        <div className="flex items-center justify-between p-6 rounded-[32px] bg-neutral-50 border border-border/50 group hover:border-green-200 transition-all">
                            <div className="flex items-center gap-6">
                                <div className="h-14 w-14 rounded-2xl bg-white border border-border/50 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-green-50 transition-all duration-500">
                                    <Shield className="text-green-500" size={24} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-foreground">Authentification 2FA</span>
                                    <span className="text-xs text-muted-foreground font-light max-w-[200px]">Sécurisation renforcée des comptes.</span>
                                </div>
                            </div>
                            <Badge variant="default" className="rounded-full px-8 py-3 bg-green-500 text-white font-black text-[10px] uppercase tracking-widest shadow-lg shadow-green-500/20">Actif</Badge>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
