import type { CategoryId } from '@/entities/category';
import type { Option } from '@/entities/option';

export function makeItem(id: string, category: CategoryId = 'film'): Option {
  return { id, title: id, category, imageUrl: null };
}
