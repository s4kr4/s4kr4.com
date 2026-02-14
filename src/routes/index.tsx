import { createFileRoute } from "@tanstack/react-router";
import SocialLinks from "@/components/SocialLinks";
import Profile from "@/components/Profile";
import styles from "./index.module.css";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className={styles.container}>
      <SocialLinks />
      <Profile />
    </div>
  );
}
