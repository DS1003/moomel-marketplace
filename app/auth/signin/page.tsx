'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Facebook, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function SignInPage() {
    const router = useRouter();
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

        try {
            const res = await signIn('credentials', {
                email,
                password,
                redirect: false,
            });

            if (res?.error) {
                setError('Vos identifiants semblent incorrects. Veuillez réessayer.');
            } else {
                const session = await getSession();
                const role = session?.user?.role;

                if (role === 'ADMIN') {
                    router.push('/admin');
                } else if (role === 'SELLER') {
                    router.push('/seller');
                } else {
                    router.push('/dashboard');
                }
                router.refresh();
            }
        } catch (err) {
            setError('Une erreur technique est survenue. Réessayez dans un instant.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-background overflow-hidden" suppressHydrationWarning>
            {/* Visual Side */}
            <div className="relative hidden lg:flex flex-col justify-center items-center h-full p-20 bg-neutral-950 overflow-hidden" suppressHydrationWarning>
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/assets/signin-bg.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
                </motion.div>

                <div className="relative z-10 w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="space-y-10"
                    >
                        <Link href="/" className="font-serif text-5xl font-bold tracking-tight text-white block">moomel</Link>

                        <div className="space-y-6">
                            <Badge variant="glass" className="px-5 py-2 text-[11px] uppercase tracking-[0.3em] font-black border-white/10 bg-white/5 backdrop-blur-sm">
                                Marketplace de Luxe
                            </Badge>
                            <h1 className="font-serif text-6xl font-medium leading-[1.05] text-white">
                                Célébrez <span className="italic text-primary/80">votre</span> beauté naturelle.
                            </h1>
                            <p className="text-xl text-white/60 font-light leading-relaxed max-w-sm">
                                Rejoignez la communauté Moomel et retrouvez vos rituels ancestraux réinventés.
                            </p>
                        </div>

                        <div className="flex items-center gap-6 pt-10">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-10 w-10 rounded-full border-2 border-neutral-950 bg-neutral-800" />
                                ))}
                            </div>
                            <p className="text-sm text-white/40 font-medium">+1000 membres actifs</p>
                        </div>
                    </motion.div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-10 left-10 text-[10px] font-black uppercase tracking-[0.5em] text-white/20 rotate-90 origin-left">
                    Sénégal • Pureté • Culture
                </div>
            </div>

            {/* Form Side */}
            <div className="flex items-center justify-center p-8 lg:p-24 relative bg-background" suppressHydrationWarning>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full max-w-md space-y-12"
                >
                    <div className="space-y-4 text-center lg:text-left">
                        <Link href="/" className="lg:hidden font-serif text-4xl font-bold tracking-tight text-foreground mb-12 block">moomel</Link>
                        <h2 className="font-serif text-4xl font-bold text-foreground tracking-tight">Ravie de vous revoir.</h2>
                        <p className="text-muted-foreground text-lg font-light leading-relaxed">
                            Veuillez renseigner vos identifiants pour accéder à votre espace Moomel.
                        </p>
                    </div>

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-4 text-sm text-red-600 bg-red-50/30 border border-red-100 rounded-2xl flex items-center gap-4 italic"
                            >
                                <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1" htmlFor="email">
                                    Email de connexion
                                </label>
                                <div className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                                    <Input
                                        id="email"
                                        name="email"
                                        placeholder="amina@moomel.sn"
                                        type="email"
                                        required
                                        className="h-16 pl-14 bg-secondary/20 border-transparent focus:bg-background focus:border-primary/20 transition-all rounded-[24px] text-base"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between ml-1">
                                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" htmlFor="password">
                                        Clé d'accès
                                    </label>
                                    <Link href="/auth/recovery" className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary/70 transition-colors">
                                        Oublié ?
                                    </Link>
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                                    <Input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="h-16 pl-14 pr-14 bg-secondary/20 border-transparent focus:bg-background focus:border-primary/20 transition-all rounded-[24px] text-base"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <Button
                            className="w-full h-16 rounded-[24px] text-lg font-bold shadow-2xl shadow-primary/20 group relative overflow-hidden"
                            variant="premium"
                            disabled={loading}
                        >
                            <AnimatePresence mode="wait">
                                {loading ? (
                                    <motion.div
                                        key="loader"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <Loader2 className="animate-spin" size={24} />
                                    </motion.div>
                                ) : (
                                    <motion.span
                                        key="text"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        className="flex items-center gap-3"
                                    >
                                        Commencer l'expérience
                                        <ArrowRight className="group-hover:translate-x-1.5 transition-transform" size={20} />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Button>
                    </form>

                    <div className="relative pt-4">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border/50" />
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.4em]">
                            <span className="bg-background px-8 text-muted-foreground/50 italic">Continuer avec</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <Button variant="outline" className="h-14 border-border/30 rounded-2xl hover:bg-secondary/30 font-bold gap-4 transition-all">
                            <Facebook className="text-[#1877F2]" size={22} />
                            Facebook
                        </Button>
                        <Button variant="outline" className="h-14 border-border/30 rounded-2xl hover:bg-secondary/30 font-bold gap-4 transition-all">
                            <svg className="h-6 w-6" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Google
                        </Button>
                    </div>

                    <div className="pt-8 text-center">
                        <p className="text-muted-foreground font-light italic">
                            Éveillez vos sens avec Moomel?{' '}
                            <Link href="/auth/register" className="text-primary font-bold hover:underline underline-offset-8 decoration-2 not-italic">
                                Devenir membre
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
