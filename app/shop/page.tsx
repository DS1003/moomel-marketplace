'use client';

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Grid2X2, List, Check, Loader2 } from 'lucide-react';
import { ProductCard } from '@/components/ui/product-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function ShopPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/categories')
            .then(res => res.json())
            .then(data => setCategories(Array.isArray(data) ? data : []))
            .catch(err => {
                console.error('Error fetching categories:', err);
                setCategories([]);
            });
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const url = new URL('/api/products', window.location.origin);
                if (search) url.searchParams.append('search', search);
                if (selectedCategory) url.searchParams.append('categoryId', selectedCategory);

                const res = await fetch(url.toString());
                const data = await res.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(fetchProducts, 500);
        return () => clearTimeout(debounce);
    }, [search, selectedCategory]);

    return (
        <div className="bg-background min-h-screen pb-20">
            {/* Header / Hero */}
            <div className="relative bg-[#292524] text-white py-16 md:py-24 overflow-hidden mb-12">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block"
                    >
                        Notre Catalogue
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-serif font-medium mb-6"
                    >
                        L'Excellence Naturelle
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto font-light text-lg"
                    >
                        Explorez une collection curatée de soins d'exception, alliant tradition ancestrale et expertise moderne.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4">
                {/* Toolbar */}
                <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-xl p-4 rounded-3xl border border-white/20 shadow-sm mb-12 flex flex-col md:flex-row gap-6 justify-between items-center transition-all duration-300">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                        <Input
                            type="text"
                            placeholder="Rechercher un élixir..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-12 bg-secondary/50 border-0 focus-visible:ring-primary/20 h-11 rounded-2xl"
                        />
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                        <Button variant="outline" className="gap-2 rounded-2xl h-11 border-input hover:bg-secondary">
                            <SlidersHorizontal size={16} /> <span className="hidden sm:inline">Filtres</span>
                        </Button>

                        <div className="h-8 w-px bg-border mx-2 hidden md:block"></div>

                        <div className="flex items-center gap-2 bg-secondary/50 p-1.5 rounded-2xl">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn("p-2 rounded-xl transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-foreground")}
                            >
                                <Grid2X2 size={20} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={cn("p-2 rounded-xl transition-all", viewMode === 'list' ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-foreground")}
                            >
                                <List size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex gap-12">
                    {/* Sidebar Filters (Desktop) */}
                    <aside className="hidden lg:block w-72 shrink-0">
                        <div className="sticky top-40 space-y-10">
                            <div>
                                <h3 className="font-serif text-xl font-medium mb-6 border-b pb-2">Catégories</h3>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center h-5 w-5">
                                            <input
                                                type="checkbox"
                                                checked={!selectedCategory}
                                                onChange={() => setSelectedCategory(null)}
                                                className="peer appearance-none h-5 w-5 border border-muted-foreground/30 rounded-md checked:bg-primary checked:border-primary transition-all"
                                            />
                                            <Check size={12} className="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                        </div>
                                        <span className={cn("text-muted-foreground group-hover:text-primary transition-colors", !selectedCategory && "text-primary font-bold")}>Toutes</span>
                                    </label>
                                    {categories.map((cat) => (
                                        <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative flex items-center h-5 w-5">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategory === cat.id}
                                                    onChange={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                                                    className="peer appearance-none h-5 w-5 border border-muted-foreground/30 rounded-md checked:bg-primary checked:border-primary transition-all"
                                                />
                                                <Check size={12} className="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                            </div>
                                            <span className={cn("text-muted-foreground group-hover:text-primary transition-colors", selectedCategory === cat.id && "text-primary font-bold")}>{cat.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-serif text-xl font-medium mb-6 border-b pb-2">Prix</h3>
                                <input type="range" className="w-full accent-primary h-1 bg-secondary rounded-lg cursor-pointer" />
                                <div className="flex justify-between mt-3 text-sm font-medium text-muted-foreground">
                                    <span>2.000 F</span>
                                    <span>50.000 F</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-grow">
                        {loading ? (
                            <div className="flex justify-center items-center py-20">
                                <Loader2 className="animate-spin text-primary" size={40} />
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-20 text-muted-foreground italic">
                                Aucun élixir trouvé.
                            </div>
                        ) : (
                            <div className={cn("grid gap-x-8 gap-y-12", viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
                                {products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        {...product}
                                        price={`${product.price} F`}
                                        image={product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974'}
                                        category={product.category?.name || 'Général'}
                                        className={viewMode === 'list' ? "flex-row" : ""}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        <div className="mt-20 flex justify-center gap-2">
                            {[1, 2, 3, '...'].map((page, i) => (
                                <Button
                                    key={i}
                                    variant={i === 0 ? 'default' : 'outline'}
                                    className={cn("h-12 w-12 rounded-full p-0 text-base font-bold", i !== 0 && "bg-transparent border-transparent hover:bg-secondary")}
                                >
                                    {page}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
