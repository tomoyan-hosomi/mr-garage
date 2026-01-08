import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const notoSansJP = Noto_Sans_JP({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-noto-sans-jp',
});

export const metadata: Metadata = {
    title: 'MR.Garage | 丹波篠山の信頼できる自動車販売・板金',
    description: '新車・中古車の販売から、板金塗装、車検整備、保険対応まで。MR.Garageは丹波篠山市の皆様のカーライフをトータルサポートします。',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ja">
            <body className={`${notoSansJP.className} bg-slate-50 min-h-screen flex flex-col`}>
                <Navbar />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
