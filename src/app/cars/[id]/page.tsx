import { getCars, getCarById } from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Phone, Info } from 'lucide-react';

export async function generateStaticParams() {
    const cars = await getCars();
    return cars.map((car) => ({
        id: car.id,
    }));
}

export default async function CarDetailPage({ params }: { params: { id: string } }) {
    const car = await getCarById(params.id);

    if (!car) {
        notFound();
    }

    return (
        <div className="py-12 bg-white">
            <div className="container mx-auto px-4">

                {/* Breadcrumb / Back */}
                <div className="mb-8">
                    <Link href="/cars" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        車両一覧に戻る
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left Column: Images */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-slate-100 rounded-2xl overflow-hidden aspect-video relative">
                            {/* Main Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${car.image})` }}
                            />
                        </div>
                        {/* Thumbnails (Placeholder) */}
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-video bg-slate-100 rounded-lg cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center text-slate-300 text-xs">
                                    Photo {i}
                                </div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4 border-l-4 border-red-600 pl-4">車両説明</h2>
                            <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                                {car.description}
                            </p>
                        </div>

                        <div className="pt-8">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-red-600 pl-4">装備・仕様</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {car.features.map(feature => (
                                    <div key={feature} className="flex items-center gap-2 text-slate-700 bg-slate-50 p-3 rounded-lg">
                                        <Check className="h-4 w-4 text-red-600 shrink-0" />
                                        <span className="text-sm font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Info & CTS */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 sticky top-24">
                            <div className="mb-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {car.tags.map(tag => (
                                        <span key={tag} className="bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900 leading-tight mb-2">{car.name}</h1>
                                <p className="text-slate-500 text-sm">{car.id} | {car.specs.displacement}</p>
                            </div>

                            <div className="mb-8 p-4 bg-slate-50 rounded-xl">
                                <span className="text-sm text-slate-500 block mb-1">車両本体価格(税込)</span>
                                <div className="flex items-baseline gap-1 text-red-600">
                                    <span className="text-4xl font-bold">{car.price}</span>
                                    <span className="text-lg font-bold">万円</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500 text-sm">年式</span>
                                    <span className="font-bold text-slate-900">{car.year}年</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500 text-sm">走行距離</span>
                                    <span className="font-bold text-slate-900">{car.mileage}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500 text-sm">カラー</span>
                                    <span className="font-bold text-slate-900">{car.specs.color}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500 text-sm">ミッション</span>
                                    <span className="font-bold text-slate-900">{car.specs.mission}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-500 text-sm">燃料</span>
                                    <span className="font-bold text-slate-900">{car.specs.fuel}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Link
                                    href={`/contact?car=${encodeURIComponent(car.name)}`}
                                    className="bg-red-600 text-white w-full py-4 rounded-xl font-bold text-center hover:bg-red-700 transition-all shadow-lg hover:shadow-red-900/30 flex items-center justify-center gap-2"
                                >
                                    <Info className="h-5 w-5" />
                                    在庫・見積もり確認
                                </Link>
                                <a
                                    href="tel:0000000000"
                                    className="bg-slate-900 text-white w-full py-4 rounded-xl font-bold text-center hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                                >
                                    <Phone className="h-5 w-5" />
                                    電話で問い合わせ
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
