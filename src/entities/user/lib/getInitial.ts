import type { User } from '../model/types';

export function getInitial(user: User): string {
  if (user.initial) return user.initial;
  const firstLetter = user.name.charAt(0).toUpperCase();
  return firstLetter;
}
