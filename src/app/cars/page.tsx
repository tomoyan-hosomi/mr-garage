import { getCars } from '@/lib/db';
import CarCard from '@/components/CarCard';
import { Search } from 'lucide-react';

export default async function CarsPage() {
    const cars = await getCars();
    return (
        <div className="py-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">在庫車両一覧</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        プロの目で厳選した良質な中古車を多数取り揃えております。<br />
                        気になるお車がございましたら、お気軽にお問い合わせください。
                    </p>
                </div>

                {/* Search/Filter (Placeholder) */}
                <div className="bg-white p-4 rounded-xl shadow-sm mb-12 flex flex-col md:flex-row gap-4 items-center border border-slate-100">
                    <div className="flex-1 w-full relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="車種名で検索..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                    </div>
                    <select className="w-full md:w-auto px-4 py-2 border border-slate-200 rounded-lg focus:outline-none text-slate-600 bg-white">
                        <option>メーカーを選択</option>
                        <option>トヨタ</option>
                        <option>ホンダ</option>
                        <option>日産</option>
                        <option>マツダ</option>
                        <option>スズキ</option>
                    </select>
                    <select className="w-full md:w-auto px-4 py-2 border border-slate-200 rounded-lg focus:outline-none text-slate-600 bg-white">
                        <option>価格帯を選択</option>
                        <option>〜100万円</option>
                        <option>100〜200万円</option>
                        <option>200万円〜</option>
                    </select>
                    <button className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-700 transition-colors w-full md:w-auto">
                        検索
                    </button>
                </div>

                {/* Cars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cars.map((car) => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>

                {/* No Results (Conditional rendering example if we had proper search) */}
                {cars.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        お探しの条件に一致する車両は見つかりませんでした。
                    </div>
                )}

            </div>
        </div>
    );
}
