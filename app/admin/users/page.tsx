import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Users, Search, MoreVertical, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { UserActions } from '@/components/admin/UserActions';

export default async function AdminUsersPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    // Using directly Prisma inside Server Component
    const users = await prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            shop: { select: { id: true, name: true } },
            orders: { select: { id: true } },
        }
    });

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2 flex items-center gap-3">
                        <Users className="text-primary" /> Utilisateurs
                    </h1>
                    <p className="text-muted-foreground">Gérez tous les membres inscrits sur Moomel Marketplace.</p>
                </div>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 md:p-6 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/20">
                    <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground w-full sm:w-auto">
                        Total : <span className="text-foreground">{users.length}</span>
                    </div>
                </div>

                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead>
                            <tr className="bg-secondary/50 text-xs font-black text-muted-foreground uppercase tracking-widest">
                                <th className="px-6 py-4">Utilisateur</th>
                                <th className="px-6 py-4">Rôle</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Commandes</th>
                                <th className="px-6 py-4">Boutique</th>
                                <th className="px-6 py-4">Inscription</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary overflow-hidden shadow-inner">
                                                {user.image ? (
                                                    <img src={user.image} alt={user.name || 'User'} className="w-full h-full object-cover" />
                                                ) : (
                                                    user.name?.charAt(0) || user.email?.charAt(0) || 'U'
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-foreground">{user.name || 'Utilisateur Anonyme'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={user.role === 'ADMIN' ? 'destructive' : user.role === 'SELLER' ? 'default' : 'secondary'} className="text-[10px] font-bold">
                                            {user.role}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-foreground flex items-center gap-2">
                                        <Mail size={14} className="text-muted-foreground" /> {user.email}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-muted-foreground">
                                        {user.orders.length}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {user.shop ? (
                                            <Badge variant="outline" className="border-primary/30 text-primary">
                                                {user.shop.name}
                                            </Badge>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString('fr-FR', {
                                            day: '2-digit', month: 'short', year: 'numeric'
                                        })}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <UserActions userId={user.id} currentRole={user.role} />
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">Aucun utilisateur trouvé.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
