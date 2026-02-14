import type { Work } from "@/types/work";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import styles from "./WorkItem.module.css";

type WorkItemProps = {
  work: Work;
};

function WorkItem({ work }: WorkItemProps) {
  const { title, imageSrc, description, source } = work;

  return (
    <Card className={styles.container}>
      <CardHeader>
        <CardTitle className={styles.title}>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <img
          src={imageSrc}
          alt={title}
          style={{ width: "100%", height: "auto" }}
        />
        <CardDescription>{description}</CardDescription>
      </CardContent>
      <CardFooter>
        <a href={source} target="_blank" rel="noopener noreferrer">
          リポジトリ
        </a>
      </CardFooter>
    </Card>
  );
}

export default WorkItem;
