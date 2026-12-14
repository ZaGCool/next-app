"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./not-found.module.less";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404 Page</h1>
    </div>
  );
}
