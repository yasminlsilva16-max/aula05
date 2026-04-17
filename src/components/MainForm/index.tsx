import styles from './styles.module.css';

interface MainFormProps {
  children: React.ReactNode;
}

export function MainForm({ children }: MainFormProps) {
  return <div className={styles.card}>{children}</div>;
}