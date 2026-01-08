import { getCarById } from '@/lib/db';
import { editCar } from '@/actions/cars';
import CarForm from '../../_components/CarForm';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function EditCarPage({ params }: { params: { id: string } }) {
    const car = await getCarById(params.id);

    if (!car) {
        notFound();
    }

    // Bind ID to server action
    const updateAction = editCar.bind(null, params.id);

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-2xl font-bold text-slate-900 mb-8">車両情報の編集</h1>
                <CarForm car={car} action={updateAction} />
            </div>
        </div>
    );
}
