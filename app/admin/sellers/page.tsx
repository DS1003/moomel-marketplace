import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Store, ShoppingBag, DollarSign, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SellerActions } from '@/components/admin/SellerActions';

export default async function AdminSellersPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    const sellers = await prisma.shop.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            owner: { select: { name: true, email: true } },
            products: {
                select: {
                    id: true,
                    orderItems: { select: { price: true, quantity: true } }
                }
            },
        }
    });

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2 flex items-center gap-3">
                        <Store className="text-primary" /> Vendeurs
                    </h1>
                    <p className="text-muted-foreground">Supervisez toutes les boutiques présentes sur Moomel Marketplace.</p>
                </div>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 md:p-6 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/20">
                    <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground w-full sm:w-auto">
                        Total Boutiques : <span className="text-foreground">{sellers.length}</span>
                    </div>
                </div>

                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead>
                            <tr className="bg-secondary/50 text-xs font-black text-muted-foreground uppercase tracking-widest">
                                <th className="px-6 py-4">Boutique</th>
                                <th className="px-6 py-4">Propriétaire</th>
                                <th className="px-6 py-4">Produits Actifs</th>
                                <th className="px-6 py-4">Chiffre d'Affaire</th>
                                <th className="px-6 py-4">Création</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {sellers.map((shop) => {
                                const totalRevenue = shop.products.reduce((acc, product) => {
                                    return acc + product.orderItems.reduce((subAcc, item) => subAcc + (item.price * item.quantity), 0);
                                }, 0);

                                return (
                                    <tr key={shop.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary overflow-hidden shadow-inner">
                                                    {shop.image ? (
                                                        <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        shop.name.substring(0, 2).toUpperCase()
                                                    )}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-foreground">{shop.name}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-foreground flex flex-col">
                                            <span className="font-bold">{shop.owner.name}</span>
                                            <span className="text-xs text-muted-foreground">{shop.owner.email}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-muted-foreground">
                                            {shop.products.length} <ShoppingBag className="inline-block w-4 h-4 ml-1 opacity-50" />
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-primary">
                                            {totalRevenue.toLocaleString('fr-FR')} F
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground">
                                            {new Date(shop.createdAt).toLocaleDateString('fr-FR', {
                                                day: '2-digit', month: 'short', year: 'numeric'
                                            })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <SellerActions shopId={shop.id} />
                                        </td>
                                    </tr>
                                );
                            })}
                            {sellers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">Aucun vendeur trouvé.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
