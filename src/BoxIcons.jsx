/* Hand-drawn style icons of what is in the Delmins kit, in the colours of the red section */
const C = "#fdf2df", Y = "#fbc232", R = "#db432f", G = "#97964a", D = "#7c1f17";
const Svg = ({ children }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke={C} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const PEAS = [[50, 14], [35, 22], [65, 23], [50, 31], [21, 34], [80, 36], [35, 41], [65, 42], [50, 50], [20, 53], [81, 55], [35, 60], [66, 61], [50, 69], [23, 72], [78, 74], [37, 80], [63, 81], [50, 89]];
export const Peas = () => (
  <Svg>
    {PEAS.map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="9.4" fill={C} stroke={R} strokeWidth="2.4" />
        <path d={`M${x - 4.5} ${y + 1}q1-5 5.500-5.500`} stroke={R} strokeWidth="1.8" />
      </g>
    ))}
  </Svg>
);

export const Masala = () => (
  <Svg>
    {/* lid */}
    <g transform="rotate(-24 70 66)">
      <path d="M44 62v9c0 9 12 16 26 16s26-7 26-16v-9" fill={D} />
      <ellipse cx="70" cy="62" rx="26" ry="16" fill={D} />
      <ellipse cx="70" cy="62" rx="18" ry="10" strokeWidth="2" />
    </g>
    {/* bowl with the spice mix */}
    <path d="M5 34v13c0 11 14 19 32 19s32-8 32-19V34" fill={D} />
    <ellipse cx="37" cy="33" rx="32" ry="19" fill={D} />
    <ellipse cx="37" cy="34" rx="22" ry="12" fill={G} strokeWidth="2" />
    {[[25, 33], [31, 39], [32, 28], [38, 34], [43, 41], [45, 29], [51, 35]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" fill={i % 2 ? C : Y} stroke="none" />)}
  </Svg>
);

const LEAF = "M0 0C-5-2-9-4-11-8L-13-9L-13.500-13L-16-15L-15.500-19L-17-22L-15.500-26L-16-29L-13-32L-12.500-36L-8.500-39C-6-43-3-46 0-49C3-46 6-43 8.500-39L12.500-36L13-32L16-29L15.500-26L17-22L15.500-19L16-15L13.500-13L13-9L11-8C9-4 5-2 0 0Z";
const Leaf = ({ turn, size = 1, fill = G }) => (
  <g transform={`translate(50 52) rotate(${turn}) scale(${size})`}>
    <path d={LEAF} fill={fill} strokeWidth={size === 1 ? 2.8 : 5} />
    {size === 1 && <path d="M0-16V-40M0-19l-8-6M0-19l8-6M0-29l-7-6M0-29l7-6" strokeWidth="1.8" />}
  </g>
);
export const Mint = () => (
  <Svg>
    <Leaf turn={-28} /><Leaf turn={62} /><Leaf turn={152} /><Leaf turn={242} />
    {[17, 107, 197, 287].map((t) => <Leaf key={t} turn={t} size={0.36} fill={Y} />)}
  </Svg>
);

const Puri = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="17" fill={Y} stroke={C} />
    <path d="M-7-4L-3-7L1-5L6-7L7-2L4 2L5 6L-1 4L-6 6L-5 1Z" fill={D} stroke="none" />
    <path d="M-10 6q3 5 8 6" stroke={R} strokeWidth="2" />
  </g>
);
export const Puris = () => (
  <Svg>
    <path d="M24 8L78 13C74 30 80 52 72 86L6 78C10 58 24 40 24 8Z" fill={D} />
    <path d="M24 18L77 23" strokeWidth="2" strokeDasharray="4 5" />
    <path d="M22 38C20 50 16 58 14 68" strokeWidth="2" />
    <Puri x={58} y={60} /><Puri x={78} y={79} />
  </Svg>
);
