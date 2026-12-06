import styles from './Spinner.module.scss';

interface Props {
  label?: string;
  className?: string;
}

export function Spinner({ label = 'Загрузка', className }: Props) {
  const classes = [styles.spinner, className].filter(Boolean).join(' ');
  return (
    <span className={classes} role="status" aria-label={label} />
  );
}
