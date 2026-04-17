import styles from './styles.module.css';

interface DefaultButtonProps {
  children: React.ReactNode;
}

export function DefaultButton({ children }: DefaultButtonProps) {
  return (
    <button type="submit" className={styles.button}>
      {children}
    </button>
  );
}