'use client';

import { ShoppingBag, Heart, ChevronRight, Package, MapPin, Star } from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function UserDashboard() {
    const { data: session } = useSession();

    const orders = [
        { id: '1234', status: 'En livraison', date: '05 Fév 2026', total: '25.000 F', items: 2 },
        { id: '1230', status: 'Livré', date: '28 Jan 2026', total: '12.500 F', items: 1 },
    ];

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-card p-8 rounded-[2.5rem] border border-border shadow-sm">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-primary/20 border-4 border-background shadow-md flex items-center justify-center text-primary text-3xl font-serif font-bold">
                        {session?.user?.name?.[0] || 'A'}
                    </div>
                    <div>
                        <h1 className="text-2xl font-serif font-bold text-foreground mb-1">Bonjour, {session?.user?.name || 'Awa'}</h1>
                        <p className="text-muted-foreground text-sm flex items-center gap-1"><MapPin size={14} /> Dakar, Sénégal</p>
                    </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Button variant="outline" className="flex-1 md:flex-none">Éditer Profil</Button>
                    <Button className="flex-1 md:flex-none">Acheter à nouveau</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Orders */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-serif font-bold text-foreground">Commandes Récentes</h3>
                        <Link href="/dashboard/orders" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">Tout voir <ChevronRight size={16} /></Link>
                    </div>

                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-card p-6 rounded-3xl border border-border shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/50 transition-all group">
                                <div className="flex gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground">
                                        <Package size={28} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-foreground mb-1">Commande #MOO-{order.id}</h4>
                                        <p className="text-xs text-muted-foreground">{order.items} articles • {order.total}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between w-full md:w-auto gap-6 border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
                                    <div className="flex flex-col md:items-end">
                                        <Badge variant={order.status === 'Livré' ? 'secondary' : 'default'} className="mb-1">
                                            {order.status}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">{order.date}</span>
                                    </div>
                                    <Button size="icon" variant="ghost" className="rounded-xl group-hover:bg-primary group-hover:text-primary-foreground">
                                        <ChevronRight size={20} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Wishlist Sidebar */}
                <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-foreground">Ma Liste de Souhaits</h3>
                    <div className="bg-card rounded-[2.5rem] border border-border shadow-sm p-6 space-y-6">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-16 h-16 rounded-2xl bg-secondary relative overflow-hidden shrink-0">
                                    <div className="absolute inset-0 bg-muted/50" />
                                </div>
                                <div className="flex-grow">
                                    <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">Beurre de Karité</h4>
                                    <p className="text-xs text-muted-foreground">8.500 F</p>
                                </div>
                                <button className="p-2 text-muted-foreground hover:text-red-500 transition-colors">
                                    <Heart size={18} fill={i === 1 ? "currentColor" : "none"} />
                                </button>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full border-dashed border-2 hover:border-primary hover:text-primary">
                            Gérer mes favoris
                        </Button>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-primary p-6 rounded-[2rem] text-primary-foreground">
                            <ShoppingBag size={24} className="mb-4 text-primary-foreground/70" />
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Achats</p>
                            <h4 className="text-2xl font-bold">12</h4>
                        </div>
                        <div className="bg-foreground p-6 rounded-[2rem] text-background">
                            <Star size={24} className="mb-4 text-primary" />
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Avis</p>
                            <h4 className="text-2xl font-bold">5</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
