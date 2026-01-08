'use client';

import { removeCar } from '@/actions/cars';
import { Trash2 } from 'lucide-react';
import { useTransition } from 'react';

export default function DeleteButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition();

    return (
        <button
            onClick={() => {
                if (confirm('本当に削除しますか？')) {
                    startTransition(() => removeCar(id));
                }
            }}
            disabled={isPending}
            className="text-red-600 hover:text-red-900 disabled:opacity-50"
            title="削除"
        >
            <Trash2 className="h-5 w-5" />
        </button>
    );
}
