'use client';

import React, { createContext, useContext, ReactNode } from 'react';

interface SettingsContextType {
    site_name: string;
    site_description: string;
    primary_color: string;
    [key: string]: string;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({
    children,
    settings
}: {
    children: ReactNode;
    settings: Record<string, string>;
}) {
    const value = {
        site_name: settings.site_name || 'Moomel Marketplace',
        site_description: settings.site_description || 'Votre marketplace de produits cosmétiques naturels.',
        primary_color: settings.primary_color || '#B88636',
        ...settings
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        return {
            site_name: 'Moomel Marketplace',
            site_description: 'Votre marketplace de produits cosmétiques naturels.',
            primary_color: '#B88636',
        };
    }
    return context;
}
