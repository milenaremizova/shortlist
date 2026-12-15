import type { ReactNode } from 'react';

import { ListRow } from '@/shared/ui/ListRow';

import type { Option } from '../../model/types';
import styles from './OptionRow.module.scss';

interface Props {
  option: Option;
  action?: ReactNode;
  detailed?: boolean;
  className?: string;
}

export function OptionRow({ option, action, detailed = false, className }: Props) {
  return (
    <ListRow
      className={className}
      truncate={!detailed}
      leading={
        detailed &&
        option.imageUrl && (
          <img
            className={styles.poster}
            src={option.imageUrl}
            alt=""
            width={40}
            height={60}
            loading="lazy"
          />
        )
      }
      title={option.title}
      subtitle={detailed && option.meta}
      trailing={action}
    />
  );
}
