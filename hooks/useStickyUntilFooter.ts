import { useEffect, useState } from "react";

export default function useStickyUntilFooter(sentinelId: string) {
  const [isFixed, setIsFixed] = useState(true);

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId);
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFixed(!entry.isIntersecting);
      },
      {
        rootMargin: "0px 0px -100px 0px",
        threshold: 0,
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinelId]);

  return isFixed;
}
