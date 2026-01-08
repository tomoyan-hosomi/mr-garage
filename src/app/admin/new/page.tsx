import { addCar } from '@/actions/cars';
import CarForm from '../_components/CarForm';

export default function NewCarPage() {
    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-2xl font-bold text-slate-900 mb-8">車両の新規登録</h1>
                <CarForm action={addCar} />
            </div>
        </div>
    );
}
