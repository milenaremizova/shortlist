import type { Option } from '@/entities/option/@x/history';

export type HistoryMode = 'rating' | 'evening' | 'duel';

export interface HistoryEntry {
  id: string;
  mode: HistoryMode;
  createdAt: string;
  title: string;
  items: Option[];
}

export interface HistoryRepository {
  list(): Promise<HistoryEntry[]>;
  save(entry: HistoryEntry): Promise<void>;
  remove(id: string): Promise<void>;
}
