import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Package, Store, Eye, Trash2, Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductActions } from '@/components/admin/ProductActions';

export default async function AdminProductsPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    const products = await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            shop: { select: { name: true, image: true } },
            category: { select: { name: true } },
            orderItems: { select: { quantity: true, price: true } }
        }
    });

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2 flex items-center gap-3">
                        <Package className="text-primary" /> Tous les Produits
                    </h1>
                    <p className="text-muted-foreground">Administrez l'inventaire global de la marketplace.</p>
                </div>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 md:p-6 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/20">
                    <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground w-full sm:w-auto">
                        Catalogue Total : <span className="text-foreground">{products.length} articles</span>
                    </div>
                </div>

                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead>
                            <tr className="bg-secondary/50 text-xs font-black text-muted-foreground uppercase tracking-widest">
                                <th className="px-6 py-4">Produit</th>
                                <th className="px-6 py-4">Vendeur</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Prix</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4 text-center">Ventes</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.map((product) => {
                                const totalSold = product.orderItems.reduce((acc, item) => acc + item.quantity, 0);

                                return (
                                    <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center font-bold text-primary overflow-hidden shadow-inner shrink-0">
                                                    {product.images && product.images[0] ? (
                                                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <Package size={20} className="text-muted-foreground" />
                                                    )}
                                                </div>
                                                <div className="flex flex-col max-w-[200px] overflow-hidden">
                                                    <span className="text-sm font-bold text-foreground truncate" title={product.name}>{product.name}</span>
                                                    <span className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-widest">{product.id.substring(0, 8)}...</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-foreground">
                                            <div className="flex items-center gap-2">
                                                <Store size={14} className="text-muted-foreground" />
                                                <span className="font-bold">{product.shop.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="outline" className="text-[10px] font-bold">
                                                {product.category?.name || 'Général'}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-primary">
                                            {product.price.toLocaleString('fr-FR')} F
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'} className="font-bold">
                                                {product.stock}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-center font-bold text-muted-foreground">
                                            {totalSold}
                                        </td>
                                        <td className="px-6 py-4">
                                            <ProductActions productId={product.id} />
                                        </td>
                                    </tr>
                                );
                            })}
                            {products.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">Aucun produit déclaré sur la plateforme.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
