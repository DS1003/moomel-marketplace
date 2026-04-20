'use client';

import { useState } from 'react';
import { Trash2, Eye, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteProduct } from '@/lib/actions/admin-actions';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ProductActionsProps {
    productId: string;
}

export function ProductActions({ productId }: ProductActionsProps) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;

        setLoading(true);
        try {
            await deleteProduct(productId);
            router.refresh();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la suppression');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            <Link href={`/product/${productId}`} target="_blank">
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary rounded-xl">
                    <Eye size={16} />
                </Button>
            </Link>
            <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-muted-foreground hover:text-red-500 rounded-xl"
                onClick={handleDelete}
                disabled={loading}
            >
                {loading ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={16} />}
            </Button>
        </div>
    );
}
