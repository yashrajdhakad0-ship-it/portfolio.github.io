const items = [
  "BUILDING ON THE WEB",
  "PUNE, INDIA",
  "DSA IN C++",
  "STILL DEBUGGING",
  "2ND YEAR CSE",
  
];

export default function Marquee({ color = "bg-ink" }: { color?: string }) {
  const line = [...items, ...items];
  return (
    <div className={`${color}  py-3`}>
      <div className="flex w-max animate-marquee gap-8">
        {[...line, ...line].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-paper/90"
          >
            {item}
            <span aria-hidden className="text-paper/40">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
