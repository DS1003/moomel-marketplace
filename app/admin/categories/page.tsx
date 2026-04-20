'use client';

import { useState, useEffect } from 'react';
import { Tag, Plus, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { getCategories, createCategory, deleteCategory } from '@/lib/actions/admin-actions';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AdminCategoriesPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [newName, setNewName] = useState('');
    const [newSlug, setNewSlug] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (status === 'unauthenticated' || (session?.user && session.user.role !== 'ADMIN')) {
            router.push('/auth/signin');
        } else if (status === 'authenticated') {
            fetchCategories();
        }
    }, [status, session]);

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName || !newSlug) return;

        setActionLoading(true);
        setError('');
        try {
            await createCategory(newName, newSlug);
            setNewName('');
            setNewSlug('');
            await fetchCategories();
        } catch (err: any) {
            setError(err.message || 'Erreur lors de la création');
        } finally {
            setActionLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) return;

        setActionLoading(true);
        try {
            await deleteCategory(id);
            await fetchCategories();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la suppression');
        } finally {
            setActionLoading(false);
        }
    };

    const autoSlug = (name: string) => {
        setNewName(name);
        setNewSlug(name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <Loader2 className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2 flex items-center gap-3">
                        <Tag className="text-primary" /> Catégories
                    </h1>
                    <p className="text-muted-foreground">Gérez les catégories de produits de votre marketplace.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form to add */}
                <div className="lg:col-span-1">
                    <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden p-6 sticky top-24">
                        <h3 className="font-serif font-bold text-xl mb-6">Nouvelle Catégorie</h3>
                        <form onSubmit={handleCreate} className="space-y-4">
                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2 italic">
                                    <AlertCircle size={16} /> {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Nom</label>
                                <Input
                                    placeholder="ex: Soins du Visage"
                                    value={newName}
                                    onChange={(e) => autoSlug(e.target.value)}
                                    className="rounded-xl bg-secondary/30"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Slug URL</label>
                                <Input
                                    placeholder="ex: soins-visage"
                                    value={newSlug}
                                    onChange={(e) => setNewSlug(e.target.value)}
                                    className="rounded-xl bg-secondary/30"
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full rounded-xl h-11 font-bold"
                                disabled={actionLoading || !newName}
                            >
                                {actionLoading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} className="mr-2" />}
                                Créer la catégorie
                            </Button>
                        </form>
                    </div>
                </div>

                {/* List */}
                <div className="lg:col-span-2">
                    <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-secondary/50 text-xs font-black text-muted-foreground uppercase tracking-widest">
                                        <th className="px-6 py-4">Nom</th>
                                        <th className="px-6 py-4">Slug</th>
                                        <th className="px-6 py-4 text-center">Produits</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {categories.map((cat) => (
                                        <tr key={cat.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 font-bold text-foreground">
                                                {cat.name}
                                            </td>
                                            <td className="px-6 py-4 text-xs font-mono text-muted-foreground">
                                                /{cat.slug}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge variant="secondary" className="font-bold">
                                                    {cat._count?.products || 0}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="h-8 w-8 text-muted-foreground hover:text-red-500 rounded-lg"
                                                    onClick={() => handleDelete(cat.id)}
                                                    disabled={actionLoading}
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                    {categories.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground italic">
                                                Aucune catégorie définie.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
