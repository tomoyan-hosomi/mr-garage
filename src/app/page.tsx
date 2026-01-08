import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench, CarFront } from 'lucide-react';
import { getCars } from '@/lib/db';

export default async function Home() {
    const cars = await getCars();
    // Get latest 3 cars (assuming order in JSON is relevant, or sort if needed)
    const latestCars = cars.slice(0, 3);
    return (
        <div className="flex flex-col gap-16 pb-16">

            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center bg-slate-900 text-white overflow-hidden">
                {/* Background Image Overlay (Placeholder color for now) */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/70 to-transparent z-10"></div>
                {/* In a real project, use <Image> here for the background */}
                <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-70"></div>

                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-2xl space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            愛車との出会いから<br />
                            <span className="text-brand-gold">未来の安心</span>まで。
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300">
                            丹波篠山の地域密着カーサービス。新車・中古車販売、板金、整備、保険まで。
                            あなたのカーライフをトータルでサポートします。
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link href="/cars" className="bg-brand-gold hover:bg-yellow-600 text-slate-900 px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 text-lg shadow-lg hover:shadow-yellow-600/50">
                                在庫車両を見る <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link href="/contact" className="bg-white hover:bg-gray-100 text-slate-900 px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 text-lg">
                                お問い合わせ
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Summary */}
            <section className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">当店の主なサービス</h2>
                    <p className="text-slate-600">
                        お車に関することなら何でもお任せください。熟練のスタッフが誠心誠意対応いたします。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "新車・中古車販売",
                            desc: "厳選した中古車と全メーカーの新車を取り扱っております。全国のオートオークションからご希望の1台をお探しします。",
                            icon: <CarFront className="h-10 w-10 text-red-600" />
                        },
                        {
                            title: "車検・整備",
                            desc: "国家資格整備士による確かな整備。定期点検から急なトラブルまで、安心してお任せください。",
                            icon: <Wrench className="h-10 w-10 text-red-600" />
                        },
                        {
                            title: "板金・塗装",
                            desc: "小さなキズから大きな事故修理まで。最新の設備と熟練の技術で、新車同様の輝きを取り戻します。",
                            icon: <CheckCircle2 className="h-10 w-10 text-red-600" />
                        },
                        {
                            title: "保険・事故対応",
                            desc: "万が一の時も安心。自動車保険の加入から事故時のレッカー搬送、協定までトータルサポート。",
                            icon: <ShieldCheck className="h-10 w-10 text-red-600" />
                        }
                    ].map((service, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                            <div className="mb-6 bg-red-50 w-20 h-20 rounded-full flex items-center justify-center group-hover:bg-red-100 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {service.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/service" className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700 underline-offset-4 hover:underline">
                        サービス詳細を見る <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            {/* Latest Cars Section with Placeholder */}
            <section className="bg-slate-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">最新入庫車両</h2>
                            <p className="text-slate-600">厳選された特選中古車をチェック</p>
                        </div>
                        <Link href="/cars" className="hidden md:flex items-center gap-2 text-red-600 font-bold hover:text-red-700">
                            すべての車両を見る <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {latestCars.map((car) => (
                            <div key={car.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                                <div className="aspect-[4/3] bg-slate-200 relative">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${car.image})` }}
                                    />
                                    <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        特選車
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">{car.name}</h3>
                                    <div className="flex gap-4 text-xs text-slate-500 mb-4">
                                        <span>{car.year}年</span>
                                        <span>{car.mileage}</span>
                                        <span>車検付</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xl font-bold text-red-600">{car.price}<span className="text-sm text-slate-600 font-normal">万円</span></span>
                                        <Link href={`/cars/${car.id}`} className="text-sm font-bold text-slate-900 hover:text-red-600">
                                            詳細を見る →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center md:hidden">
                        <Link href="/cars" className="bg-white border border-slate-300 text-slate-700 px-6 py-3 rounded-full font-bold inline-block">
                            すべての在庫を見る
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
