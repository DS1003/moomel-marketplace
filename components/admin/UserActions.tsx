'use client';

import { useState } from 'react';
import { Trash2, ShieldCheck, User as UserIcon, Store, Loader2, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteUser, updateUserRole } from '@/lib/actions/admin-actions';
import { useRouter } from 'next/navigation';

interface UserActionsProps {
    userId: string;
    currentRole: string;
}

export function UserActions({ userId, currentRole }: UserActionsProps) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) return;

        setLoading(true);
        try {
            await deleteUser(userId);
            router.refresh();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la suppression');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateRole = async (role: 'CUSTOMER' | 'SELLER' | 'ADMIN') => {
        setLoading(true);
        try {
            await updateUserRole(userId, role);
            router.refresh();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la mise à jour');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            <div className="flex bg-secondary/30 p-1 rounded-xl">
                <Button
                    size="icon"
                    variant="ghost"
                    title="Changer en Client"
                    disabled={loading || currentRole === 'CUSTOMER'}
                    onClick={() => handleUpdateRole('CUSTOMER')}
                    className={`h-8 w-8 rounded-lg ${currentRole === 'CUSTOMER' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
                >
                    <UserIcon size={14} />
                </Button>
                <Button
                    size="icon"
                    variant="ghost"
                    title="Changer en Vendeur"
                    disabled={loading || currentRole === 'SELLER'}
                    onClick={() => handleUpdateRole('SELLER')}
                    className={`h-8 w-8 rounded-lg ${currentRole === 'SELLER' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
                >
                    <Store size={14} />
                </Button>
                <Button
                    size="icon"
                    variant="ghost"
                    title="Changer en Admin"
                    disabled={loading || currentRole === 'ADMIN'}
                    onClick={() => handleUpdateRole('ADMIN')}
                    className={`h-8 w-8 rounded-lg ${currentRole === 'ADMIN' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
                >
                    <ShieldCheck size={14} />
                </Button>
            </div>

            <div className="w-px h-6 bg-border mx-1" />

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
