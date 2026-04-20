'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingBag, Plus, Box, Truck, Package } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function SellerDashboard() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/seller/stats')
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="p-8 text-center font-serif text-xl">Chargement...</div>;
    if (!data) return <div className="p-8 text-center font-serif text-xl text-red-500">Erreur lors du chargement des données.</div>;

    const IconMap: any = {
        DollarSign,
        ShoppingBag,
        Box,
        TrendingUp
    };

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Ma Boutique : {data.shopName}</h1>
                    <p className="text-muted-foreground">Bienvenue. Voici les performances de vos produits aujourd'hui.</p>
                </div>
                <Button asChild className="gap-2">
                    <Link href="/seller/products/new">
                        <Plus size={20} /> Ajouter un produit
                    </Link>
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.stats.map((stat: any, i: number) => {
                    const Icon = IconMap[stat.icon] || Box;
                    return (
                        <div key={i} className="bg-card p-6 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                                    <Icon size={24} />
                                </div>
                                <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">
                                    {stat.trend}
                                </div>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders to fulfill */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-border flex justify-between items-center">
                            <h3 className="font-serif font-bold text-xl text-foreground">Commandes à traiter</h3>
                            <Badge className="text-xs font-bold">{data.recentOrders.length} Nouvelles</Badge>
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            {data.recentOrders.length === 0 ? (
                                <p className="text-center text-muted-foreground py-8 italic">Aucune commande en attente.</p>
                            ) : (
                                data.recentOrders.map((order: any) => (
                                    <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50 border border-border">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-background border border-input flex items-center justify-center text-primary">
                                                <Truck size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-foreground tracking-tight">Commande #{order.id}</h4>
                                                <p className="text-xs text-muted-foreground">{order.total} FCFA</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Button size="sm">Détails</Button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="bg-card rounded-3xl border border-border shadow-sm p-6">
                        <h3 className="font-serif font-bold text-xl mb-6 text-foreground">Mes Produits Recent</h3>
                        <div className="space-y-4">
                            {data.products.length === 0 ? (
                                <p className="text-muted-foreground italic">Aucun produit ajouté.</p>
                            ) : (
                                data.products.map((p: any) => (
                                    <div key={p.id} className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl bg-secondary relative overflow-hidden">
                                            {p.images?.[0] ? (
                                                <img src={p.images[0]} alt={p.name} className="object-cover w-full h-full" />
                                            ) : (
                                                <div className="absolute inset-0 bg-muted/50" />
                                            )}
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-sm text-foreground">{p.name}</h4>
                                            <p className="text-xs text-muted-foreground">{p.stock} en stock</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-primary">{p.price} F</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Action center / Tips */}
                <div className="space-y-6">
                    <div className="bg-foreground text-background rounded-3xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                        <h3 className="text-xl font-serif font-bold mb-4 relative z-10 text-primary-foreground">Optimisez vos ventes</h3>
                        <p className="text-muted-foreground/80 text-sm mb-6 leading-relaxed relative z-10">
                            Saviez-vous que les produits avec plus de 3 photos vendent 40% mieux ?
                        </p>
                        <Button className="w-full bg-background text-foreground hover:bg-secondary">
                            Améliorer mon catalogue
                        </Button>
                    </div>

                    <div className="bg-card rounded-3xl border border-border shadow-sm p-6">
                        <h3 className="font-bold text-lg mb-4 text-foreground">Stock critique</h3>
                        <div className="space-y-4">
                            {data.lowStockProducts?.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic">Aucun produit en rupture de stock.</p>
                            ) : (
                                data.lowStockProducts?.map((p: any) => (
                                    <div key={p.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-2xl border border-red-100">
                                        <div className="p-2 bg-white rounded-xl text-red-500 shadow-sm">
                                            <Package size={18} />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="text-xs font-bold text-red-900 leading-none mb-1">{p.name}</h4>
                                            <p className="text-[10px] text-red-600 font-bold uppercase tracking-wider">Seulement {p.stock} en stock</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
