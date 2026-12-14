import type { ReactNode } from 'react';

import { Avatar } from '@/shared/ui/Avatar';
import { ListRow } from '@/shared/ui/ListRow';

import { getInitial } from '../../lib/getInitial';
import type { User } from '../../model/types';
import styles from './UserBadge.module.scss';

interface Props {
  user: User;
  status?: ReactNode;
  active?: boolean;
  className?: string;
}

export function UserBadge({ user, status, active = false, className }: Props) {
  return(
    <ListRow
      className={className}
      leading={
      <Avatar
        initial={getInitial(user)}
        size='lg'
        tone={active ? 'accent' : 'muted'}
      />}
      title={user.name}
      subtitle={status && active ? <span className={styles.active}>{status}</span> : status}
    />
  )
}
