import type { Option, ItemCategory } from '@/entities/option';

export function makeItem(id: string, category: ItemCategory = 'film'): Option {
  return { id, title: id, category, imageUrl: null };
}
