import type { CategoryId } from '@/entities/category/@x/option';

export interface Option {
  id: string;
  title: string;
  category: CategoryId;
  tag?: string;
  description?: string;
  meta?: string;
  imageUrl: string | null;
}

export interface Pair {
  left: Option;
  right: Option;
}
