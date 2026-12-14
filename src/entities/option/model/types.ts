export type ItemCategory = 'film' | 'food' | 'drink' | 'custom';

export interface Option {
  id: string;
  title: string;
  category: ItemCategory;
  tag?: string;
  description?: string;
  meta?: string;
  imageUrl: string | null;
}

export interface Pair {
  left: Option;
  right: Option;
}
