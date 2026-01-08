'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Phone, Mail, MapPin } from 'lucide-react';

function ContactForm() {
    const searchParams = useSearchParams();
    const carName = searchParams.get('car');

    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center">
                <h3 className="text-2xl font-bold text-green-800 mb-4">お問い合わせ完了</h3>
                <p className="text-green-700">
                    お問い合わせありがとうございます。<br />
                    内容を確認次第、担当者よりご連絡させていただきます。
                </p>
                <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-green-700 font-bold underline hover:text-green-900"
                >
                    フォームに戻る
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">お名前 <span className="text-red-500">*</span></label>
                <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                    placeholder="山田 太郎"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">電話番号 <span className="text-red-500">*</span></label>
                    <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                        placeholder="090-0000-0000"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">メールアドレス <span className="text-red-500">*</span></label>
                    <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                        placeholder="example@email.com"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">お問い合わせ種別</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow bg-white">
                    <option>中古車・新車について</option>
                    <option>車検・整備について</option>
                    <option>板金・修理について</option>
                    <option>保険について</option>
                    <option>その他</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">お問い合わせ内容 <span className="text-red-500">*</span></label>
                <textarea
                    required
                    rows={5}
                    defaultValue={carName ? `【${carName}】の在庫確認・見積もりをお願いします。` : ''}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                    placeholder="ご質問やご要望をご記入ください。"
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-red-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'submitting' ? '送信中...' : '送信する'}
            </button>
        </form>
    );
}

export default function ContactPage() {
    return (
        <div className="bg-slate-50 min-h-screen py-16">
            <div className="container mx-auto px-4">

                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="order-2 lg:order-1">
                        <h1 className="text-3xl font-bold text-slate-900 mb-6">お問い合わせ</h1>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            お車に関するご相談は、お電話またはフォームよりお気軽にお問い合わせください。
                            お急ぎの場合は、営業時間内にお電話いだけるとスムーズです。
                        </p>

                        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
                            <h2 className="font-bold text-lg mb-4 text-slate-900 border-b border-slate-100 pb-2">店舗情報</h2>
                            <ul className="space-y-4 text-slate-600">
                                <li className="flex items-start gap-4">
                                    <MapPin className="h-6 w-6 text-red-600 shrink-0" />
                                    <span>〒000-0000<br />兵庫県丹波篠山市ダミー町1-1</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <Phone className="h-6 w-6 text-red-600 shrink-0" />
                                    <a href="tel:0000000000" className="hover:text-red-600 font-bold text-lg">000-0000-0000</a>
                                </li>
                                <li className="flex items-center gap-4">
                                    <Mail className="h-6 w-6 text-red-600 shrink-0" />
                                    <span>info@mr-garage-dummy.com</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-slate-900 text-white rounded-2xl p-8">
                            <h3 className="font-bold text-lg mb-2">営業時間</h3>
                            <p className="text-3xl font-bold mb-1">9:00 - 18:00</p>
                            <p className="text-slate-400">定休日：水曜日</p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">お問い合わせフォーム</h2>
                        <Suspense fallback={<div className="text-center py-10">Loading form...</div>}>
                            <ContactForm />
                        </Suspense>
                    </div>

                </div>
            </div>
        </div>
    );
}
