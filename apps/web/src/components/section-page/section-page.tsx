import styles from "./section-page.module.css";

type SectionPageProps = {
  title: string;
  body: string;
};

export function SectionPage({ title, body }: SectionPageProps) {
  return (
    <section className={styles.section}>
      <h1>{title}</h1>
      <p>{body}</p>
    </section>
  );
}
