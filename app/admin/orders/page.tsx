import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Truck, Search, Calendar, BadgeCheck, XCircle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { OrderActions } from '@/components/admin/OrderActions';

export default async function AdminOrdersPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: { select: { name: true, email: true, image: true } },
            items: {
                include: {
                    product: {
                        select: { name: true, shop: { select: { name: true } } }
                    }
                }
            }
        }
    });

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-foreground mb-2 flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-primary/10">
                            <Truck className="text-primary" size={32} />
                        </div>
                        Commandes Globales
                    </h1>
                    <p className="text-muted-foreground text-lg font-light">Supervisez et gérez l'intégralité des flux de vente de Moomel.</p>
                </div>
            </div>

            <div className="bg-card rounded-[32px] border border-border/50 shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/10">
                    <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                        <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                        Flux en direct : <span className="text-foreground">{orders.length} commandes</span>
                    </div>
                </div>

                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead>
                            <tr className="bg-secondary/30 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                                <th className="px-8 py-6">Référence</th>
                                <th className="px-8 py-6">Acheteur</th>
                                <th className="px-8 py-6">Provenance</th>
                                <th className="px-8 py-6 text-center">Volume</th>
                                <th className="px-8 py-6">Total</th>
                                <th className="px-8 py-6">État</th>
                                <th className="px-8 py-6 text-right">Date & Heure</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {orders.map((order) => {
                                const shops = Array.from(new Set(order.items.map(item => item.product.shop.name)));
                                const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);

                                return (
                                    <tr key={order.id} className="hover:bg-muted/20 transition-all group">
                                        <td className="px-8 py-6">
                                            <span className="text-[10px] font-bold text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full tracking-widest group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                ORD-{order.id.slice(-6).toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-xs ring-2 ring-background ring-offset-2 ring-offset-border/20 overflow-hidden">
                                                    {order.user.image ? (
                                                        <img src={order.user.image} className="w-full h-full object-cover" />
                                                    ) : (
                                                        order.user.name?.charAt(0) || 'U'
                                                    )}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-foreground">{order.user.name || 'Client Moomel'}</span>
                                                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">{order.user.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-wrap gap-2 max-w-[200px]">
                                                {shops.map((shop, index) => (
                                                    <Badge key={index} variant="outline" className="text-[9px] font-black uppercase tracking-wider py-0.5 border-primary/20 bg-primary/[0.02]">
                                                        {shop}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-bold text-center text-muted-foreground">
                                            {totalItems} <span className="text-[10px] opacity-40">pcs</span>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-serif font-bold text-foreground">
                                            {order.total.toLocaleString('fr-FR')} <span className="text-[10px] font-sans font-black">FCFA</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <OrderActions orderId={order.id} currentStatus={order.status} />
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex flex-col items-end">
                                                <span className="text-[11px] font-bold text-foreground">
                                                    {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                                                        day: '2-digit', month: 'short', year: 'numeric'
                                                    })}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground">
                                                    {new Date(order.createdAt).toLocaleTimeString('fr-FR', {
                                                        hour: '2-digit', minute: '2-digit'
                                                    })}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
