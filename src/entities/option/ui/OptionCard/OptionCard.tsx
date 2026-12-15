import type { Option } from '../../model/types';
import { Tag } from '@/shared/ui/Tag';

import styles from './OptionCard.module.scss';

interface Props {
  option: Option;
  onClick: () => void;
}

export function OptionCard({ option, onClick }: Props) {
  return (
    <button type="button" className={styles.card} onClick={onClick}>
      {option.imageUrl ? (
        <img src={option.imageUrl} alt="" className={styles.image} />
      ) : (
        <span className={styles.placeholder} aria-hidden="true"></span>
      )}
      <span className={styles.body}>
        {option.tag && <Tag className={styles.tag}>{option.tag}</Tag>}
        <span className={styles.title}>{option.title}</span>
        {option.meta && <span className={styles.meta}>{option.meta}</span>}
        {option.description && <span className={styles.description}>{option.description}</span>}
      </span>
    </button>
  );
}
