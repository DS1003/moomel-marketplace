'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Facebook } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function RegisterPage() {
    const router = useRouter();
    const [userType, setUserType] = useState<'customer' | 'seller'>('customer');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const name = formData.get('name') as string;

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name, role: userType === 'seller' ? 'SELLER' : 'CUSTOMER' }),
            });

            if (res.ok) {
                router.push('/auth/signin');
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
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Visual Side */}
            <div className="relative hidden lg:block h-full overflow-hidden bg-neutral-900">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={userType}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={userType === 'customer'
                                ? "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2574&auto=format&fit=crop"
                                : "https://images.unsplash.com/photo-1556228720-1987594b8d40?q=80&w=2000&auto=format&fit=crop"
                            }
                            alt="Background"
                            fill
                            className="object-cover opacity-60"
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="relative z-10 flex flex-col justify-between h-full p-12 text-white">
                    <Link href="/" className="font-serif text-3xl font-bold tracking-tight">moomel</Link>

                    <div className="max-w-md space-y-6">
                        <Badge variant="glass" className="mb-4">
                            {userType === 'customer' ? 'Créer un compte' : 'Devenir Vendeur'}
                        </Badge>
                        <h1 className="font-serif text-5xl font-medium leading-tight">
                            {userType === 'customer'
                                ? "Votre voyage beauté commence ici."
                                : "Votre succès commence avec Moomel."}
                        </h1>
                        <p className="text-lg text-white/80 font-light leading-relaxed">
                            {userType === 'customer'
                                ? "Créez votre compte pour profiter d'une expérience personnalisée et commander vos produits préférés."
                                : "Rejoignez notre réseau de producteurs locaux et vendez vos créations authentiques en quelques clics."}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p className="text-sm text-white/60">
                            © 2026 Moomel. Tous droits réservés.
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="flex items-center justify-center p-8 lg:p-12 bg-background">
                <Card className="w-full max-w-md border-none shadow-none bg-transparent">
                    <CardContent className="p-0 space-y-8">
                        {/* Header & Toggle */}
                        <div className="text-center space-y-6">
                            <Link href="/" className="lg:hidden font-serif text-3xl font-bold tracking-tight text-foreground mb-8 block">moomel</Link>

                            <h2 className="font-serif text-3xl font-bold text-foreground">Inscription</h2>

                            <div className="bg-secondary/50 p-1 rounded-full inline-flex relative">
                                <motion.div
                                    className="absolute inset-y-1 w-[calc(50%-4px)] bg-background rounded-full shadow-sm"
                                    animate={{
                                        x: userType === 'customer' ? '0%' : '100%',
                                        left: userType === 'customer' ? '4px' : 'auto',
                                        right: userType === 'seller' ? '4px' : 'auto',
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                                <button
                                    onClick={() => setUserType('customer')}
                                    className={`relative z-10 px-6 py-2 text-sm font-bold transition-colors ${userType === 'customer' ? 'text-foreground' : 'text-muted-foreground'}`}
                                >
                                    Client
                                </button>
                                <button
                                    onClick={() => setUserType('seller')}
                                    className={`relative z-10 px-6 py-2 text-sm font-bold transition-colors ${userType === 'seller' ? 'text-foreground' : 'text-muted-foreground'}`}
                                >
                                    Vendeur
                                </button>
                            </div>
                        </div>

                        {/* Traditional Form */}
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {error && (
                                <div className="p-3 text-sm text-red-500 bg-red-50 rounded-xl border border-red-100 italic">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none" htmlFor="name">
                                    Nom complet
                                </label>
                                <Input id="name" name="name" placeholder="Moussa Diop" type="text" required className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none" htmlFor="email">
                                    Email
                                </label>
                                <Input id="email" name="email" placeholder="mub@example.com" type="email" required className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none" htmlFor="password">
                                    Mot de passe
                                </label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="h-12 bg-secondary/30 border-transparent focus:bg-background transition-colors pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <Button className="w-full h-12 text-base" size="lg" disabled={loading}>
                                {loading ? 'Création en cours...' : 'Créer un compte'}
                            </Button>
                        </form>

                        <div className="text-center text-sm">
                            <span className="text-muted-foreground">Vous avez déjà un compte ? </span>
                            <Link href="/auth/signin" className="text-primary font-bold hover:underline">
                                Se connecter
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
