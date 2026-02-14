import { createFileRoute } from "@tanstack/react-router";
import PageTitle from "@/components/parts/PageTitle";
import P from "@/components/parts/P";
import styles from "./about.module.css";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About" }],
  }),
  component: About,
});

function About() {
  return (
    <div className={styles.container}>
      <PageTitle>About</PageTitle>
      <div className={styles.content}>
        <P>
          滋賀県出身のエンジニアです。大学のサークル活動でゲームを制作したことをきっかけにIT業界へ興味を持ち、エンジニアとして就職しました。フルスタックなWeb開発、React
          Nativeを活用したモバイルアプリ開発等に従事しています。
        </P>
        <P>
          サービス開発においてはUI/UXがどうなっているかを常に意識し、ユーザーの使いやすいものづくりを心がけています。
        </P>
        <P>
          また、開発環境の改善や生産性向上も意識しながら、日々の業務に取り組んでいます。
        </P>
      </div>
    </div>
  );
}
