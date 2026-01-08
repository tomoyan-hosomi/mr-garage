import Link from 'next/link';
import { Car as CarType } from '@/lib/cars';
import { ArrowRight, Gauge, Calendar, Tag } from 'lucide-react';

export default function CarCard({ car }: { car: CarType }) {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1 duration-300 border border-slate-100 group">
            <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                {/* In real app use next/image */}
                <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url(${car.image})` }}
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {car.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="bg-slate-900/80 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-sm">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-3 truncate" title={car.name}>{car.name}</h3>

                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{car.year}年</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Gauge className="h-3 w-3" />
                        <span>{car.mileage}</span>
                    </div>
                </div>

                <div className="flex items-end justify-between border-t border-slate-100 pt-4">
                    <div>
                        <span className="text-xs text-slate-500 block mb-1">車両本体価格</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-red-600">{car.price}</span>
                            <span className="text-sm text-slate-600 font-bold">万円</span>
                        </div>
                    </div>
                    <Link href={`/cars/${car.id}`} className="bg-slate-900 text-white p-2 rounded-full hover:bg-slate-700 transition-colors">
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
