import PanelLayoutShell from '@/app/_components/layout/PanelLayoutShell';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function SellerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user?.role !== 'SELLER' && session.user?.role !== 'ADMIN')) {
        redirect('/auth/signin');
    }

    return (
        <PanelLayoutShell>
            {children}
        </PanelLayoutShell>
    );
}
