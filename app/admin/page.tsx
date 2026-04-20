import { Users, Store, Package, DollarSign, ArrowUpRight, ArrowDownRight, ChevronRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { getAdminDashboardStats } from '@/lib/actions/admin-actions';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function AdminDashboard() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    const data = await getAdminDashboardStats();

    const stats = [
        { label: 'Utilisateurs (Clients)', value: data.stats.totalUsers.toString(), icon: Users, trend: '+12%', isUp: true },
        { label: 'Vendeurs (Boutiques)', value: data.stats.totalSellers.toString(), icon: Store, trend: '+5%', isUp: true },
        { label: 'Total Produits', value: data.stats.totalProducts.toString(), icon: Package, trend: '+18%', isUp: true },
        { label: 'Chiffre d\'Affaires Global', value: `${data.stats.totalRevenue.toLocaleString('fr-FR')} F`, icon: DollarSign, trend: '+24%', isUp: true },
    ];

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Bienvenue, Administrateur</h1>
                <p className="text-muted-foreground">Voici un aperçu de l'activité de votre marketplace aujourd'hui.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="bg-card p-6 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                                    <Icon size={24} />
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {stat.trend} {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                </div>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                        <h3 className="font-serif font-bold text-xl text-foreground">Dernières Commandes Globales</h3>
                        <Link href="/admin/orders">
                            <Button variant="link" className="text-sm font-bold">Tout voir</Button>
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-secondary text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                                    <th className="px-6 py-4">Client</th>
                                    <th className="px-6 py-4">Produits</th>
                                    <th className="px-6 py-4">Montant</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {data.recentOrders.length > 0 ? (
                                    data.recentOrders.map((order) => (
                                        <tr key={order.id} className="hover:bg-muted/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden">
                                                        {order.user?.image ? (
                                                            <img src={order.user.image} alt={order.user.name || 'User'} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center font-bold text-xs">{order.user?.name?.charAt(0) || 'U'}</div>
                                                        )}
                                                    </div>
                                                    <span className="text-sm font-bold text-foreground">{order.user?.name || 'Client Inconnu'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {order.items.length} {order.items.length === 1 ? 'article' : 'articles'}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-foreground">{order.total.toLocaleString('fr-FR')} F</td>
                                            <td className="px-6 py-4">
                                                <Badge variant={order.status === 'DELIVERED' ? 'default' : 'secondary'} className="text-[10px] uppercase font-bold">
                                                    {order.status}
                                                </Badge>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">Aucune commande pour le moment</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* New Sellers */}
                <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-border">
                        <h3 className="font-serif font-bold text-xl text-foreground">Nouveaux Vendeurs</h3>
                    </div>
                    <div className="p-6 flex flex-col gap-6 flex-1">
                        {data.newSellers.length > 0 ? (
                            data.newSellers.map((seller) => (
                                <div key={seller.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground font-bold overflow-hidden shadow-inner">
                                            {seller.image ? (
                                                <img src={seller.image} alt={seller.name} className="w-full h-full object-cover" />
                                            ) : (
                                                seller.name.substring(0, 2).toUpperCase()
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-foreground line-clamp-1">{seller.name}</h4>
                                            <p className="text-xs text-muted-foreground">Propriétaire: {seller.owner.name}</p>
                                        </div>
                                    </div>
                                    <Link href={`/admin/sellers`}>
                                        <Button size="icon" variant="ghost">
                                            <ChevronRight size={20} />
                                        </Button>
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center text-muted-foreground py-8">
                                <Store className="w-8 h-8 opacity-20 mb-3" />
                                <p className="text-sm">Aucun vendeur inscrit</p>
                            </div>
                        )}
                        <div className="mt-auto pt-4">
                            <Link href="/admin/sellers" className="block">
                                <Button variant="outline" className="w-full border-dashed border-2">
                                    Gérer tout
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
