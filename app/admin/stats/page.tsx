import { BarChart3, Activity, PieChart, Users, Package, ShoppingBag } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getDetailedStats } from '@/lib/actions/admin-actions';
import { Badge } from '@/components/ui/badge';
import { RevenueChart, CategoryBreakdown } from '@/components/admin/StatsVisuals';

export default async function AdminStatsPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'ADMIN') {
        redirect('/auth/signin');
    }

    const data = await getDetailedStats();

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-foreground mb-2 flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-primary/10">
                            <BarChart3 className="text-primary" size={32} />
                        </div>
                        Détails Analytiques
                    </h1>
                    <p className="text-muted-foreground text-lg font-light">Analyse approfondie de la performance et de la croissance de la marketplace.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Chart */}
                <div className="bg-card p-10 rounded-[40px] border border-border/50 shadow-sm space-y-10 group">
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <h3 className="font-serif font-bold text-2xl flex items-center gap-3">
                                <Activity size={24} className="text-primary" /> Revenues
                            </h3>
                            <p className="text-xs text-muted-foreground font-medium">Flux de trésorerie mensuel estimé</p>
                        </div>
                        <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-widest px-4 py-2 bg-secondary/80">6 Derniers Mois</Badge>
                    </div>

                    <RevenueChart data={data.revenueByMonth} />
                </div>

                {/* Categories Breakdown */}
                <div className="bg-card p-10 rounded-[40px] border border-border/50 shadow-sm space-y-10">
                    <div className="space-y-1">
                        <h3 className="font-serif font-bold text-2xl flex items-center gap-3">
                            <PieChart size={24} className="text-primary" /> Catalogue
                        </h3>
                        <p className="text-xs text-muted-foreground font-medium">Répartition des produits par catégorie</p>
                    </div>

                    <CategoryBreakdown categories={data.topCategories} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
                <div className="bg-card p-10 rounded-[40px] border border-border/50 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
                        <ShoppingBag size={120} />
                    </div>
                    <div className="p-4 rounded-[20px] bg-blue-50/50 text-blue-600 w-fit mb-8 shadow-sm">
                        <ShoppingBag size={28} />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-2">Volume Total</p>
                    <h4 className="text-4xl font-serif font-bold text-foreground">{data.totalOrders}</h4>
                    <p className="text-sm text-muted-foreground mt-3 font-light leading-relaxed">Commandes confirmées depuis l'ouverture de la plateforme.</p>
                </div>

                <div className="bg-card p-10 rounded-[40px] border border-border/50 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
                        <Users size={120} />
                    </div>
                    <div className="p-4 rounded-[20px] bg-orange-50/50 text-orange-600 w-fit mb-8 shadow-sm">
                        <Users size={28} />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-2">Espace Sénégal</p>
                    <h4 className="text-4xl font-serif font-bold text-foreground">Local</h4>
                    <p className="text-sm text-muted-foreground mt-3 font-light leading-relaxed">Engagement fort pour la promotion du savoir-faire africain.</p>
                </div>

                <div className="bg-card p-10 rounded-[40px] border border-border/50 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
                        <Package size={120} />
                    </div>
                    <div className="p-4 rounded-[20px] bg-green-50/50 text-green-600 w-fit mb-8 shadow-sm">
                        <Package size={28} />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-2">Qualité Bio</p>
                    <h4 className="text-4xl font-serif font-bold text-foreground">Pur</h4>
                    <p className="text-sm text-muted-foreground mt-3 font-light leading-relaxed">Standard de sélection rigoureux pour les produits cosmétiques.</p>
                </div>
            </div>
        </div>
    );
}
