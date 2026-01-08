import Link from 'next/link';
import { Menu, Car, Wrench, Phone, Info, Home } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
                        <img src="/logo.png" alt="MR.Garage" className="h-10 w-auto" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center font-medium">
                        <Link href="/" className="hover:text-brand-gold transition-colors flex items-center gap-1">
                            <Home className="h-4 w-4" /> ホーム
                        </Link>
                        <Link href="/cars" className="hover:text-brand-gold transition-colors flex items-center gap-1">
                            <Car className="h-4 w-4" /> 車両一覧
                        </Link>
                        <Link href="/service" className="hover:text-brand-gold transition-colors flex items-center gap-1">
                            <Wrench className="h-4 w-4" /> サービス
                        </Link>
                        <Link href="/company" className="hover:text-brand-gold transition-colors flex items-center gap-1">
                            <Info className="h-4 w-4" /> 会社概要
                        </Link>
                        <Link href="/contact" className="bg-brand-gold hover:bg-yellow-600 text-slate-900 px-4 py-2 rounded-full font-bold transition-all shadow-lg hover:shadow-yellow-600/50 flex items-center gap-2">
                            <Phone className="h-4 w-4" /> お問い合わせ
                        </Link>
                    </div>

                    {/* Mobile Menu Button (Placeholder for functionality) */}
                    <div className="md:hidden">
                        <button className="text-white focus:outline-none">
                            <Menu className="h-8 w-8" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
