export type CategoryId = 'film' | 'food' | 'drink';

export interface Category {
  id: CategoryId;
  title: string;
  available: boolean;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  id: string;
  title: string;
}
