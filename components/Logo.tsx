import { T } from './tokens';

interface LogoProps {
  size?: number;
  style?: React.CSSProperties;
}

// Graphical mark — same figure served as the browser-tab icon (app/icon.svg).
// Blueprint-blue frame with amber registration ticks, cream fill, mono monogram.
export default function Logo({ size = 40, style }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Shannonware"
      style={style}
    >
      <rect width="64" height="64" fill="#ede2bc" />
      <rect x="5" y="5" width="54" height="54" fill="none" stroke={T.blue} strokeWidth="3" />
      <path d="M5 17 L5 5 L17 5" fill="none" stroke={T.amber} strokeWidth="3" />
      <path d="M59 47 L59 59 L47 59" fill="none" stroke={T.amber} strokeWidth="3" />
      <text
        x="32"
        y="41"
        textAnchor="middle"
        style={{ fontFamily: T.mono, fontSize: 25, fontWeight: 'bold' }}
        fill={T.blue}
      >
        SW
      </text>
    </svg>
  );
}
