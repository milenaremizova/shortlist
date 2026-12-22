import type { Option } from '@/entities/option';
import type { CategoryId } from '@/entities/category';

/**
 * Откуда берутся варианты. У каждой категории своя реализация:
 * фильмы — через прокси к ПоискКино (Adapter), еда и напитки — готовые наборы.
 * Хуки получают провайдер через DependenciesContext, поэтому в тестах его легко подменить.
 */
export interface ItemProvider {
  readonly category: CategoryId;
  search(query: string, signal?: AbortSignal): Promise<Option[]>;
}

// TODO(этап 3): PresetProvider — food.json / drinks.json, фото через прокси к Pexels
