const FILLS = {
  marble: "#f7edc8",
  "marble-dark": "#f0dc9c",
  "ink-dark": "#1d1509",
};

export default function SectionDivider({
  to,
  dark = false,
  height = "h-20 sm:h-32",
}) {
  const fill = FILLS[to];
  const stroke = dark ? "#d1a52f" : "#7d5c18";
  const curve =
    "M0,80 C120,40 240,120 360,80 C480,40 600,120 720,80 C840,40 960,120 1080,80 C1200,40 1320,120 1440,80";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 ${height} translate-y-px overflow-hidden`}
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d={`${curve} L1440,160 L0,160 Z`} fill={fill} />
        <path
          d={curve}
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeOpacity="0.3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
