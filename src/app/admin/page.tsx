import Link from 'next/link';
import { getCars } from '@/lib/db';
import DeleteButton from './_components/DeleteButton';
import { Plus, Pencil, ExternalLink } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    const cars = await getCars();

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">車両管理ダッシュボード</h1>
                    <Link
                        href="/admin/new"
                        className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors flex items-center gap-2"
                    >
                        <Plus className="h-5 w-5" /> 新規登録
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="px-6 py-4 font-bold text-slate-700 text-sm">画像</th>
                                    <th className="px-6 py-4 font-bold text-slate-700 text-sm">車名 / ID</th>
                                    <th className="px-6 py-4 font-bold text-slate-700 text-sm">価格</th>
                                    <th className="px-6 py-4 font-bold text-slate-700 text-sm">年式 / 走行距離</th>
                                    <th className="px-6 py-4 font-bold text-slate-700 text-sm text-right">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {cars.map((car) => (
                                    <tr key={car.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <div className="w-16 h-12 bg-slate-200 rounded overflow-hidden">
                                                <div
                                                    className="w-full h-full bg-cover bg-center"
                                                    style={{ backgroundImage: `url(${car.image})` }}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-slate-900">{car.name}</div>
                                            <div className="text-xs text-slate-400">ID: {car.id}</div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600 font-bold">
                                            {car.price}万円
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            <div>{car.year}年</div>
                                            <div>{car.mileage}</div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link
                                                    href={`/cars/${car.id}`}
                                                    target="_blank"
                                                    className="text-slate-400 hover:text-slate-600"
                                                    title="サイトで表示"
                                                >
                                                    <ExternalLink className="h-5 w-5" />
                                                </Link>
                                                <Link
                                                    href={`/admin/edit/${car.id}`}
                                                    className="text-blue-600 hover:text-blue-900"
                                                    title="編集"
                                                >
                                                    <Pencil className="h-5 w-5" />
                                                </Link>
                                                <DeleteButton id={car.id} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {cars.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                            登録された車両はありません。
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
