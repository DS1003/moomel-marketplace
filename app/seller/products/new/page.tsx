'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        fetch('/api/categories').then(res => res.json()).then(setCategories);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        const description = formData.get('description') as string;
        const price = parseFloat(formData.get('price') as string);
        const stock = parseInt(formData.get('stock') as string);
        const image = formData.get('image') as string;
        const categoryId = formData.get('categoryId') as string;

        try {
            const res = await fetch('/api/seller/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, description, price, stock, images: image ? [image] : [], categoryId }),
            });

            if (res.ok) {
                router.push('/seller');
                router.refresh();
            } else {
                const data = await res.text();
                setError(data || 'Une erreur est survenue');
            }
        } catch (err) {
            setError('Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <Link href="/seller" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors font-medium">
                <ArrowLeft size={20} /> Retour au tableau de bord
            </Link>

            <div className="mb-8">
                <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Ajouter un nouveau produit</h1>
                <p className="text-muted-foreground">Présentez votre création à la communauté Moomel.</p>
            </div>

            <Card className="rounded-3xl border-border shadow-sm overflow-hidden">
                <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 text-sm text-red-500 bg-red-50 rounded-2xl border border-red-100 italic">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1" htmlFor="name">Nom du produit</label>
                            <Input id="name" name="name" placeholder="ex: Huile de Baobab Pure" required className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-all rounded-xl" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1" htmlFor="categoryId">Catégorie</label>
                            <select
                                id="categoryId"
                                name="categoryId"
                                required
                                className="w-full h-12 bg-secondary/30 border-transparent focus:bg-background border rounded-xl px-4 transition-all outline-none focus:ring-1 focus:ring-primary/20 appearance-none"
                            >
                                <option value="">Sélectionner une catégorie</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1" htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                rows={4}
                                placeholder="Décrivez les bienfaits et l'origine de votre produit..."
                                className="w-full p-4 bg-secondary/30 border-transparent focus:bg-background border rounded-2xl transition-all outline-none focus:ring-1 focus:ring-primary/20"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-foreground ml-1" htmlFor="price">Prix (FCFA)</label>
                                <Input id="price" name="price" type="number" placeholder="5000" required className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-all rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-foreground ml-1" htmlFor="stock">Stock disponible</label>
                                <Input id="stock" name="stock" type="number" placeholder="10" required className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-all rounded-xl" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1" htmlFor="image">URL de l'image (optionnel)</label>
                            <Input id="image" name="image" placeholder="https://..." className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-all rounded-xl" />
                            <p className="text-[10px] text-muted-foreground ml-1 italic">Pour l'instant, utilisez une URL d'image publique (Unsplash, etc.)</p>
                        </div>

                        <div className="pt-4">
                            <Button className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg shadow-primary/20" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Publication en cours...
                                    </>
                                ) : 'Publier le produit'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
