'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getCars, saveCar, deleteCar, getCarById } from '@/lib/db';
import { Car } from '@/lib/cars';
import fs from 'fs/promises';
import path from 'path';

// Helper to save image
async function saveImage(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create unique filename
    const filename = `${Date.now()}-${file.name.replace(/\s/g, '_')}`;
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');

    // Ensure directory exists
    try {
        await fs.access(uploadDir);
    } catch {
        await fs.mkdir(uploadDir, { recursive: true });
    }

    const filepath = path.join(uploadDir, filename);
    await fs.writeFile(filepath, buffer);

    return `/uploads/${filename}`;
}

export async function addCar(formData: FormData) {
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const year = parseInt(formData.get('year') as string);
    const mileage = formData.get('mileage') as string;
    const description = formData.get('description') as string;

    // Handle features and tags (comma separated in form)
    const features = (formData.get('features') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const tags = (formData.get('tags') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [];

    // Specs
    const specs = {
        displacement: formData.get('specs.displacement') as string,
        fuel: formData.get('specs.fuel') as string,
        color: formData.get('specs.color') as string,
        mission: formData.get('specs.mission') as string,
    };

    // Image
    const imageFile = formData.get('image') as File;
    let imageUrl = '';
    if (imageFile && imageFile.size > 0) {
        imageUrl = await saveImage(imageFile);
    } else {
        // Default placeholder
        imageUrl = "https://placehold.co/600x400?text=No+Image";
    }

    const newCar: Car = {
        id: Date.now().toString(),
        name,
        price,
        year,
        mileage,
        image: imageUrl,
        description,
        features,
        tags,
        specs
    };

    await saveCar(newCar);
    revalidatePath('/cars');
    revalidatePath('/admin');
    redirect('/admin');
}

export async function editCar(id: string, formData: FormData) {
    const existingCar = await getCarById(id);
    if (!existingCar) throw new Error('Car not found');

    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const year = parseInt(formData.get('year') as string);
    const mileage = formData.get('mileage') as string;
    const description = formData.get('description') as string;

    const features = (formData.get('features') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const tags = (formData.get('tags') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [];

    const specs = {
        displacement: formData.get('specs.displacement') as string,
        fuel: formData.get('specs.fuel') as string,
        color: formData.get('specs.color') as string,
        mission: formData.get('specs.mission') as string,
    };

    // Image - only update if provided
    const imageFile = formData.get('image') as File;
    let imageUrl = existingCar.image;
    if (imageFile && imageFile.size > 0) {
        imageUrl = await saveImage(imageFile);
    }

    const updatedCar: Car = {
        ...existingCar,
        name,
        price,
        year,
        mileage,
        image: imageUrl,
        description,
        features,
        tags,
        specs
    };

    await saveCar(updatedCar);
    revalidatePath('/cars');
    revalidatePath(`/cars/${id}`);
    revalidatePath('/admin');
    redirect('/admin');
}

export async function removeCar(id: string) {
    await deleteCar(id);
    revalidatePath('/cars');
    revalidatePath('/admin');
}
