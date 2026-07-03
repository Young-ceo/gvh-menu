'use server';

import { db } from "@/db";
import { categories, menuItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getCategories() {
  return await db.query.categories.findMany({
    orderBy: [asc(categories.order)],
    with: {
      menuItems: {
        orderBy: [asc(menuItems.name)],
      },
    },
  });
}

export async function toggleMenuItemAvailability(id: string, isAvailable: boolean) {
  await db
    .update(menuItems)
    .set({ isAvailable, updatedAt: new Date() })
    .where(eq(menuItems.id, id));
  revalidatePath('/admin');
  revalidatePath('/menu');
  revalidatePath('/');
}

export async function addCategory(name: string, order: number = 0) {
  await db.insert(categories).values({ name, order });
  revalidatePath('/admin');
  revalidatePath('/menu');
}

export async function addMenuItem(data: {
  name: string;
  description?: string;
  price: string;
  categoryId: string;
  imageUrl?: string;
}) {
  await db.insert(menuItems).values({
    name: data.name,
    description: data.description,
    price: data.price,
    categoryId: data.categoryId,
    imageUrl: data.imageUrl,
    isAvailable: true,
  });
  revalidatePath('/admin');
  revalidatePath('/menu');
}

export async function deleteMenuItem(id: string) {
  await db.delete(menuItems).where(eq(menuItems.id, id));
  revalidatePath('/admin');
  revalidatePath('/menu');
}

export async function deleteCategory(id: string) {
  await db.delete(categories).where(eq(categories.id, id));
  revalidatePath('/admin');
  revalidatePath('/menu');
}
