import Image from "next/image";
import styles from "./curb-preview.module.css";

export default function PhoneScreenshot({ name, alt, mode, theme, className = "", priority = false }: { name: string; alt: string; mode: "light" | "dark"; theme?: string; className?: string; priority?: boolean }) {
  return (
    <span className={`${styles.device} ${className}`}>
      <span className={styles.deviceScreen}>
        <span className={styles.deviceCapture}>
          <Image
            src={theme ? `/curb/themes/${theme}/${mode}/${name}.webp` : `/curb/iphone-18-pro-max/red/${mode}/${name}.png`}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 700px) 55vw, 28vw"
          />
        </span>
      </span>
      <Image
        src={`/curb/iphone-18-pro-max/frame-${mode === "dark" ? "burgundy" : "silver"}.png`}
        alt=""
        aria-hidden="true"
        fill
        priority={priority}
        unoptimized
        sizes="(max-width: 700px) 60vw, 30vw"
        className={styles.deviceFrame}
      />
    </span>
  );
}
