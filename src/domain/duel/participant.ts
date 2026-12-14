import type { User } from '@/entities/user/model/types';
import type { PlayerId } from './dice';

export type Participants = Record<PlayerId, User>;
