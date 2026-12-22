import type { Category, CategoryId } from './types';

export const CATEGORIES: Category[] = [
  { id: 'film', title: 'Фильм', available: true },
  { id: 'food', title: 'Еда', available: false },
  { id: 'drink', title: 'Напитки', available: false },
];

export function getCategory(id: CategoryId): Category {
  const findCategory = CATEGORIES.find((category) => category.id === id);

  if (findCategory === undefined) throw new Error(`Категория ${id} не найдена`);
  return findCategory;
}

