import Link from 'next/link';
import { ArrowRight, Wrench, CarFront, CheckCircle2, ShieldCheck, PaintBucket } from 'lucide-react';

export default function ServicePage() {
    return (
        <div className="bg-slate-50 min-h-screen pb-20">

            {/* Header */}
            <div className="bg-slate-900 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">サービスメニュー</h1>
                    <p className="text-slate-300 max-w-2xl mx-auto">
                        お客様の愛車をトータルサポート。<br />
                        販売から整備、保険まで、車のことなら何でもお任せください。
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-[-40px]">
                <div className="space-y-8">

                    {/* Service 1: New/Used Car Sales */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center border border-slate-100">
                        <div className="w-full md:w-1/3 bg-slate-100 aspect-video rounded-xl flex items-center justify-center text-slate-400">
                            Image Placeholder
                        </div>
                        <div className="w-full md:w-2/3">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-red-100 p-3 rounded-full text-red-600">
                                    <CarFront className="h-8 w-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">新車・中古車販売</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                全メーカーの新車販売はもちろん、厳選された良質な中古車を多数取り扱っております。
                                お客様のご希望に合わせて、全国のオークション会場から最高の一台をお探しすることも可能です。
                                購入後のアフターフォローも万全ですので、安心してお乗りいただけます。
                            </p>
                            <ul className="mb-6 space-y-2">
                                <li className="flex items-center gap-2 text-slate-700 font-medium">
                                    <CheckCircle2 className="h-5 w-5 text-red-500" /> 全メーカー新車取扱い
                                </li>
                                <li className="flex items-center gap-2 text-slate-700 font-medium">
                                    <CheckCircle2 className="h-5 w-5 text-red-500" /> 厳選中古車・オークション代行
                                </li>
                                <li className="flex items-center gap-2 text-slate-700 font-medium">
                                    <CheckCircle2 className="h-5 w-5 text-red-500" /> オートローン・リース対応
                                </li>
                            </ul>
                            <Link href="/cars" className="text-red-600 font-bold hover:text-red-700 inline-flex items-center gap-2">
                                在庫車両を見る <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Service 2: Maintenance */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row-reverse gap-8 items-center border border-slate-100">
                        <div className="w-full md:w-1/3 bg-slate-100 aspect-video rounded-xl flex items-center justify-center text-slate-400">
                            Image Placeholder
                        </div>
                        <div className="w-full md:w-2/3">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <Wrench className="h-8 w-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">車検・整備</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                国家資格を持った整備士が、お客様の愛車を隅々までチェック。
                                車検整備はもちろん、オイル交換などの日常点検から、エンジントラブルなどの重整備まで対応いたします。
                                最新の診断機を使用し、ハイブリッド車や最新モデルの整備もお任せください。
                            </p>
                            <Link href="/contact" className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold inline-flex items-center gap-2 hover:bg-slate-800 transition-colors">
                                車検・整備の予約をする <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Service 3: Body Repair */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center border border-slate-100">
                        <div className="w-full md:w-1/3 bg-slate-100 aspect-video rounded-xl flex items-center justify-center text-slate-400">
                            Image Placeholder
                        </div>
                        <div className="w-full md:w-2/3">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                                    <PaintBucket className="h-8 w-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">板金・塗装</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                「ぶつけてしまった！」「こすってしまった！」そんな時もお任せください。
                                小さなキズ・ヘコミから、フレーム修正を伴う大きな事故修理まで、熟練の技術で元通りに修復します。
                                リサイクルパーツを使用した格安修理のご相談も承ります。
                            </p>
                            <Link href="/contact" className="text-red-600 font-bold hover:text-red-700 inline-flex items-center gap-2">
                                修理の相談をする <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Service 4: Insurance */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row-reverse gap-8 items-center border border-slate-100">
                        <div className="w-full md:w-1/3 bg-slate-100 aspect-video rounded-xl flex items-center justify-center text-slate-400">
                            Image Placeholder
                        </div>
                        <div className="w-full md:w-2/3">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-green-100 p-3 rounded-full text-green-600">
                                    <ShieldCheck className="h-8 w-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">保険・事故対応</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                自動車保険の加入・見直しもお任せください。お客様のライフスタイルに最適なプランをご提案します。
                                万が一の事故の際も、レッカー搬送から修理、保険会社との協定まで、トータルでサポートいたしますので安心です。
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
