import type { HistoryEntry } from '@/entities/history';

export interface HistoryRepository {
  list(): Promise<HistoryEntry[]>;
  save(entry: HistoryEntry): Promise<void>;
  remove(id: string): Promise<void>;
}
