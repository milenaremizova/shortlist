import type { Option } from "@/entities/option/model/types";

export interface Comparison {
  leftId: string;
  rightId: string;
  winnerId: string;
}

export interface Ranking {
  places: Option[];
  isFinal: boolean;
}

export interface SessionProgress {
  done: number;
  estimated: number;
}

export interface PoolDraft {
  title: string;
  items: Option[];
}
