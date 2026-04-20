'use client';

import { useState, useRef, useEffect } from 'react';
import { BadgeCheck, Truck, CreditCard, Clock, XCircle, ChevronDown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { updateOrderStatus } from '@/lib/actions/admin-actions';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderActionsProps {
    orderId: string;
    currentStatus: string;
}

const statusConfig: Record<string, { label: string; icon: any; color: string; hoverColor: string }> = {
    'PENDING': { label: 'En attente', icon: Clock, color: 'bg-orange-100 text-orange-700', hoverColor: 'hover:bg-orange-200' },
    'PAID': { label: 'Payée', icon: CreditCard, color: 'bg-purple-100 text-purple-700', hoverColor: 'hover:bg-purple-200' },
    'SHIPPED': { label: 'Expédiée', icon: Truck, color: 'bg-blue-100 text-blue-700', hoverColor: 'hover:bg-blue-200' },
    'DELIVERED': { label: 'Livrée', icon: BadgeCheck, color: 'bg-green-100 text-green-700', hoverColor: 'hover:bg-green-200' },
    'CANCELLED': { label: 'Annulée', icon: XCircle, color: 'bg-red-100 text-red-700', hoverColor: 'hover:bg-red-200' },
};

export function OrderActions({ orderId, currentStatus }: OrderActionsProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleUpdate = async (status: string) => {
        if (status === currentStatus) {
            setIsOpen(false);
            return;
        }

        setLoading(true);
        setIsOpen(false);
        try {
            await updateOrderStatus(orderId, status as any);
            router.refresh();
        } catch (err: any) {
            alert(err.message || 'Erreur lors de la mise à jour');
        } finally {
            setLoading(false);
        }
    };

    const config = statusConfig[currentStatus] || statusConfig['PENDING'];
    const Icon = config.icon;

    return (
        <div className="relative" ref={dropdownRef}>
            <Button
                variant="ghost"
                onClick={() => !loading && setIsOpen(!isOpen)}
                className={`h-9 gap-2 rounded-full px-4 text-[10px] font-black uppercase tracking-widest transition-all ${config.color} ${config.hoverColor}`}
                disabled={loading}
            >
                {loading ? <Loader2 className="animate-spin" size={12} /> : <Icon size={12} />}
                {config.label}
                <ChevronDown size={14} className={`opacity-50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 5 }}
                        className="absolute right-0 mt-2 w-48 bg-card border border-border shadow-2xl rounded-2xl z-50 p-2 overflow-hidden"
                    >
                        {Object.entries(statusConfig).map(([key, value]) => {
                            const SvgIcon = value.icon;
                            return (
                                <button
                                    key={key}
                                    onClick={() => handleUpdate(key)}
                                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold transition-all ${currentStatus === key ? 'bg-primary/10 text-primary cursor-default' : 'hover:bg-muted text-muted-foreground hover:text-foreground'}`}
                                >
                                    <SvgIcon size={14} className={currentStatus === key ? 'text-primary' : ''} />
                                    {value.label}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
