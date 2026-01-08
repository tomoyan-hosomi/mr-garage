import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function CompanyPage() {
    return (
        <div className="bg-slate-50 min-h-screen py-16">
            <div className="container mx-auto px-4">

                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 border-l-8 border-red-600 pl-6">会社概要</h1>

                    <div className="bg-white rounded-2xl shadow-sm p-8 mb-12 border border-slate-100">
                        <dl className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="pb-6 border-b md:border-b-0 border-slate-100">
                                <dt className="text-slate-500 text-sm mb-1">会社名</dt>
                                <dd className="text-lg font-bold text-slate-900">MR.Garage</dd>
                            </div>
                            <div className="pb-6 border-b md:border-b-0 border-slate-100">
                                <dt className="text-slate-500 text-sm mb-1">代表者</dt>
                                <dd className="text-lg font-bold text-slate-900">山田 太郎</dd>
                            </div>
                            <div className="pb-6 border-b md:border-b-0 border-slate-100">
                                <dt className="text-slate-500 text-sm mb-1">創業</dt>
                                <dd className="text-lg font-bold text-slate-900">2010年4月</dd>
                            </div>

                            <div className="md:col-span-3 pb-6 border-b border-slate-100">
                                <dt className="text-slate-500 text-sm mb-1">所在地</dt>
                                <dd className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-red-600" />
                                    〒000-0000 兵庫県丹波篠山市ダミー町1-1
                                </dd>
                            </div>

                            <div className="pb-6 md:pb-0">
                                <dt className="text-slate-500 text-sm mb-1">電話番号</dt>
                                <dd className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    <Phone className="h-5 w-5 text-red-600" />
                                    000-0000-0000
                                </dd>
                            </div>

                            <div className="pb-6 md:pb-0">
                                <dt className="text-slate-500 text-sm mb-1">営業時間</dt>
                                <dd className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-red-600" />
                                    9:00 - 18:00
                                </dd>
                            </div>

                            <div>
                                <dt className="text-slate-500 text-sm mb-1">定休日</dt>
                                <dd className="text-lg font-bold text-slate-900">水曜日</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Google Map Embed Placeholder */}
                    <div className="bg-slate-200 w-full aspect-video rounded-2xl flex items-center justify-center mb-12 shadow-inner">
                        <span className="text-slate-500 font-bold text-xl">Google Map Loading...</span>
                    </div>

                    <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 text-center">
                        <h2 className="text-2xl font-bold mb-4">代表挨拶</h2>
                        <p className="leading-relaxed opacity-90 max-w-2xl mx-auto">
                            「地域の皆様に愛される店づくり」をモットーに、技術と信頼を積み重ねてまいりました。
                            お車のことならどんな小さなことでもご相談ください。
                            誠心誠意、サポートさせていただきます。
                        </p>
                        <p className="mt-6 font-bold text-lg">代表 山田 太郎</p>
                    </div>

                </div>
            </div>
        </div>
    );
}
