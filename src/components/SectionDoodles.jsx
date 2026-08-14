import { motion } from "framer-motion";

// Long, slow pen strokes running the full width of the empty band between
// sections. Each one draws itself in on scroll, meandering and occasionally
// looping back on itself the way an idle hand does. Coordinates: 1440x160,
// stretched to the band's width so the lines always span the page.
//
// Every band draws one stroke left-to-right and one right-to-left, so the two
// pens meet in the middle. Which of the pair leads alternates section to
// section, so the pattern never reads as mechanical.
//
// Direction comes from `reverse`: animating pathOffset 1 -> 0 alongside
// pathLength 0 -> 1 keeps the visible span pinned to the path's end
// ((1-t) .. 1), so the stroke grows backwards from the far end.

const SETS = {
  about: [
    {
      d: "M0,104 C130,58 250,44 352,76 C424,99 408,142 356,138 C312,135 314,94 372,82 C486,58 572,120 706,112 C846,104 902,46 1042,60 C1160,72 1224,124 1332,110 C1388,103 1418,88 1440,80",
      opacity: 0.4,
      duration: 2.6,
    },
    {
      d: "M0,138 C170,116 268,148 428,140 C588,132 668,96 828,104 C988,112 1064,146 1224,138 C1332,132 1392,118 1440,112",
      opacity: 0.22,
      reverse: true,
      duration: 2.9,
      delay: 0.35,
    },
  ],

  gallery: [
    {
      d: "M0,72 C150,120 312,128 470,96 C628,64 706,26 884,44 C1044,60 1124,118 1284,108 C1362,103 1404,88 1440,78",
      opacity: 0.4,
      reverse: true,
      duration: 2.6,
    },
    {
      d: "M0,116 C186,146 326,140 504,118 C684,96 782,68 942,82 C1102,96 1182,134 1342,126 C1392,123 1420,116 1440,112",
      opacity: 0.22,
      duration: 2.9,
      delay: 0.35,
    },
  ],

  reviews: [
    {
      d: "M0,88 C164,50 326,132 506,110 C664,90 762,40 922,58 C1032,70 1082,110 1152,104 C1214,99 1220,52 1172,50 C1130,48 1124,94 1174,106 C1256,126 1352,96 1440,68",
      opacity: 0.4,
      duration: 2.8,
    },
    {
      d: "M0,132 C204,110 344,152 544,138 C744,124 824,84 1004,96 C1164,107 1266,146 1440,126",
      opacity: 0.22,
      reverse: true,
      duration: 2.9,
      delay: 0.35,
    },
  ],

  contact: [
    {
      d: "M46,74 C14,68 8,98 38,102 C74,107 80,68 46,60 C4,50 -4,112 64,122 C224,146 344,82 524,88 C704,94 784,140 964,128 C1124,117 1244,66 1440,86",
      opacity: 0.4,
      reverse: true,
      duration: 2.8,
    },
    {
      d: "M0,140 C204,132 384,156 584,144 C784,132 884,102 1064,112 C1244,122 1324,146 1440,136",
      opacity: 0.22,
      duration: 2.9,
      delay: 0.35,
    },
  ],
};

export default function SectionDoodles({ set, dark = false }) {
  const strokes = SETS[set] ?? [];
  const stroke = dark ? "#d1a52f" : "#7d5c18";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full sm:h-36"
    >
      {strokes.map((s) => (
        <motion.path
          key={s.d}
          d={s.d}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity={s.opacity}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, pathOffset: s.reverse ? 1 : 0 }}
          whileInView={{ pathLength: 1, pathOffset: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: s.duration,
            ease: "easeInOut",
            delay: s.delay ?? 0,
          }}
        />
      ))}
    </svg>
  );
}
