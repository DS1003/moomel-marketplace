'use client';

import { motion } from 'framer-motion';

interface RevenueChartProps {
    data: Record<string, number>;
}

export function RevenueChart({ data }: RevenueChartProps) {
    const values = Object.values(data);
    const labels = Object.keys(data);
    const maxValue = Math.max(...values, 1000);

    return (
        <div className="flex items-end justify-between h-64 gap-4 px-2">
            {labels.map((month) => {
                const val = data[month] || 0;
                const height = (val / maxValue) * 100;
                return (
                    <div key={month} className="flex-1 flex flex-col items-center gap-4 group">
                        <div className="w-full relative flex items-end justify-center h-full">
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${Math.max(height, 2)}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="w-full max-w-[40px] bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-all duration-300 relative border-t-2 border-primary/40"
                            >
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap z-10">
                                    {val.toLocaleString()} F
                                </div>
                            </motion.div>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{month}</span>
                    </div>
                );
            })}
        </div>
    );
}

interface CategoryBreakdownProps {
    categories: { name: string; count: number }[];
}

export function CategoryBreakdown({ categories }: CategoryBreakdownProps) {
    const maxCount = Math.max(...categories.map(c => c.count), 1);

    return (
        <div className="space-y-7">
            {categories.map((cat, i) => (
                <div key={i} className="space-y-3 group">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{cat.name}</span>
                        <span className="text-[10px] font-black uppercase tracking-tighter text-muted-foreground">{cat.count} Produits</span>
                    </div>
                    <div className="h-2.5 w-full bg-secondary/50 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(cat.count / maxCount) * 100}%` }}
                            transition={{ duration: 1.2, delay: i * 0.1, ease: "circOut" }}
                            className="h-full bg-primary rounded-full shadow-[0_0_15px_rgba(184,134,54,0.1)] relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                        </motion.div>
                    </div>
                </div>
            ))}
        </div>
    );
}
