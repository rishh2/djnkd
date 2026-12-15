export default function NkdLogo({ height = 34, variant = 'light' }) {
  const mainFill = variant === 'dark' ? '#0f100e' : '#ffffff';
  const accentFill = variant === 'dark' ? '#0f100e' : '#c2f018';

  return (
    <svg
      viewBox="0 0 260 92"
      height={height}
      style={{ width: 'auto', display: 'block' }}
      aria-label="NKD Monogram"
    >
      <path d="M14 78 V14 L62 62 V14 L78 26 V84 L30 36 V78 Z" fill={mainFill} />
      <path
        d="M90 14 L106 26 V78 L90 78 Z M106 46 L142 18 H162 L124 48 L164 78 H142 L106 50 Z"
        fill={accentFill}
      />
      <path
        d="M168 18 H222 L252 48 L222 78 H168 V64 H215 L233 48 L215 32 H168 Z"
        fill={mainFill}
      />
    </svg>
  );
}
