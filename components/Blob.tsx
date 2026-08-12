import { clsx } from "clsx";

type BlobProps = {
  color?: "lavender" | "mint" | "blush" | "sun";
  className?: string;
  style?: React.CSSProperties;
};

const colorMap: Record<string, string> = {
  lavender: "bg-lavender",
  mint: "bg-mint",
  blush: "bg-blush",
  sun: "bg-sun",
};

export default function Blob({ color = "lavender", className, style }: BlobProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        "absolute animate-morph blur-[2px] opacity-70",
        colorMap[color],
        className
      )}
      style={style}
    />
  );
}
