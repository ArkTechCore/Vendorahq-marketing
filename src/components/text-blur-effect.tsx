type TextBlurEffectProps = {
  children: string;
  className?: string;
};
export default function TextBlurEffect({
  children,
  className,
}: TextBlurEffectProps) {
  return (
    <span className={className}>
      {children}
    </span>
  );
}