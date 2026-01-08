'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Car } from '@/lib/cars';
import { Loader2, UploadCloud } from 'lucide-react';
import Link from 'next/link';

type Props = {
    car?: Car;
    action: (formData: FormData) => Promise<void>;
};

export default function CarForm({ car, action }: Props) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        try {
            await action(formData);
            // Redirect handled in server action, but we can do local cleanup if needed
        } catch (error) {
            console.error(error);
            alert('エラーが発生しました。');
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-100">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Left Column: Basic Info */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">基本情報</h2>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">車名 <span className="text-red-500">*</span></label>
                        <input type="text" name="name" defaultValue={car?.name} required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">価格 (万円) <span className="text-red-500">*</span></label>
                            <input type="number" step="0.1" name="price" defaultValue={car?.price} required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">年式 (年) <span className="text-red-500">*</span></label>
                            <input type="number" name="year" defaultValue={car?.year} required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">走行距離 <span className="text-red-500">*</span></label>
                        <input type="text" name="mileage" defaultValue={car?.mileage} placeholder="例: 3.5万km" required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">タグ (カンマ区切り)</label>
                        <input type="text" name="tags" defaultValue={car?.tags.join(', ')} placeholder="ハイブリッド, 禁煙車" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">主要装備 (カンマ区切り)</label>
                        <textarea name="features" defaultValue={car?.features.join(', ')} rows={3} placeholder="ナビ, ETC, バックカメラ" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>
                </div>

                {/* Right Column: Specs & Image */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">スペック・画像</h2>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">排気量</label>
                            <input type="text" name="specs.displacement" defaultValue={car?.specs.displacement} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">燃料</label>
                            <input type="text" name="specs.fuel" defaultValue={car?.specs.fuel} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">カラー</label>
                            <input type="text" name="specs.color" defaultValue={car?.specs.color} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">ミッション</label>
                            <input type="text" name="specs.mission" defaultValue={car?.specs.mission} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">車両画像</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors relative">
                            <input type="file" name="image" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                            <UploadCloud className="mx-auto h-8 w-8 text-slate-400 mb-2" />
                            <p className="text-sm text-slate-500">クリックまたはドラッグ＆ドロップでアップロード</p>
                            {car?.image && (
                                <p className="mt-2 text-xs text-green-600 font-bold">※ 現在登録済み画像あり (変更する場合のみアップロード)</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">説明文</label>
                        <textarea name="description" defaultValue={car?.description} rows={5} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500" />
                    </div>

                </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100">
                <Link href="/admin" className="text-slate-500 font-bold hover:text-slate-800">
                    キャンセル
                </Link>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                    {isSubmitting && <Loader2 className="animate-spin h-5 w-5" />}
                    {car ? '更新する' : '登録する'}
                </button>
            </div>

        </form>
    );
}
