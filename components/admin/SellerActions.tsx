'use client';

import { useState } from 'react';
import { Trash2, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteShop } from '@/lib/actions/admin-actions';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface SellerActionsProps {
    shopId: string;
}

export function SellerActions({ shopId }: SellerActionsProps) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette boutique ? Ses produits seront également supprimés et le rôle de l\'utilisateur redeviendra Client.')) return;

        setLoading(true);
        try {
            await deleteShop(shopId);
            router.refresh();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la suppression');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            <Link href={`/shop?sellerId=${shopId}`} target="_blank">
                <Button size="sm" variant="outline" className="gap-2 h-8 rounded-full border-primary/20 hover:bg-primary/5 text-primary">
                    <ExternalLink size={14} /> Voir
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
