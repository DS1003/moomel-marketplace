'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function TopBar() {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="bg-primary text-primary-foreground text-xs md:text-sm py-2 px-4 relative z-50 overflow-hidden" suppressHydrationWarning>
            <div className="container mx-auto flex items-center justify-center text-center">
                <p className="font-medium">
                    ✨ Livraison offerte partout au Sénégal dès 25.000 FCFA d'achat !
                </p>
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
}
