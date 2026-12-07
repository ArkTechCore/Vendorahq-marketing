type TextRevealEffectProps = {
  children: string;
  className?: string;
};
export default function TextRevealEffect({
  children,
  className,
}: TextRevealEffectProps) {
  return (
    <span className={className}>
      {children}
    </span>
  );
}