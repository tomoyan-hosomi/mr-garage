import Link from 'next/link';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-white text-xl font-bold flex items-center gap-2">
                            MR.Garage
                        </h3>
                        <p className="text-sm leading-relaxed">
                            地域密着の信頼できるカーサービス。<br />
                            新車・中古車販売から、板金・塗装、車検まで<br />
                            お車のことは何でもご相談ください。
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="hover:text-white transition-colors"><Facebook className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Instagram className="h-6 w-6" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold">メニュー</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-red-500">ホーム</Link></li>
                            <li><Link href="/cars" className="hover:text-red-500">在庫車両一覧</Link></li>
                            <li><Link href="/service" className="hover:text-red-500">サービスメニュー</Link></li>
                            <li><Link href="/company" className="hover:text-red-500">会社概要</Link></li>
                            <li><Link href="/contact" className="hover:text-red-500">お問い合わせ</Link></li>
                        </ul>
                    </div>

                    {/* Service Menu */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold">サービス</h3>
                        <ul className="space-y-2 text-sm">
                            <li>車検・整備</li>
                            <li>板金・塗装</li>
                            <li>新車・中古車販売</li>
                            <li>保険・事故対応</li>
                            <li>パーツ販売・取付</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold">お問い合わせ</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-brand-gold shrink-0" />
                                <span>〒000-0000<br />丹波篠山市ダミー町1-1</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-brand-gold shrink-0" />
                                <span>000-0000-0000</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-brand-gold shrink-0" />
                                <span>info@mr-garage-dummy.com</span>
                            </li>
                            <li className="pt-2 text-xs text-slate-500">
                                営業時間: 9:00 - 18:00<br />定休日: 水曜日
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-xs text-slate-500">
                        © {new Date().getFullYear()} MR.Garage All Rights Reserved.
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="text-xs text-slate-500 hover:text-white transition-colors">プライバシーポリシー</Link>
                        <Link href="/admin" className="text-xs text-slate-600 hover:text-brand-gold transition-colors flex items-center gap-1">
                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                            管理画面
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
