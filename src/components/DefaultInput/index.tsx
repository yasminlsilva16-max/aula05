import styles from './styles.module.css';

interface DefaultInputProps {
  placeholder: string;
  type?: string;
  Icon: React.ElementType;
}

export function DefaultInput({ placeholder, type = 'text', Icon }: DefaultInputProps) {
  return (
    <div className={styles.inputGroup}>
      <Icon className={styles.icon} />
      <input
        type={type}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
}