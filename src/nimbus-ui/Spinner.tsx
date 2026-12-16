export function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return <span className={`nb-spinner nb-spinner-${size}`} />;
}
