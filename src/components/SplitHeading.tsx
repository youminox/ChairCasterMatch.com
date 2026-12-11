interface SplitHeadingProps {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
}

export default function SplitHeading({ text, accent, className = "" }: SplitHeadingProps) {
  return (
    <h2 className={className}>
      {text}{" "}
      {accent ? <span className={accent.className || "text-[#0284c7]"}>{accent.text}</span> : null}
    </h2>
  );
}
