export default function NkdLogo({ height = 34, variant = 'light' }) {
  return (
    <img
      src="/images/nkd-logo.png"
      alt="NKD Logo"
      style={{
        height: `${height}px`,
        width: 'auto',
        display: 'block',
        objectFit: 'contain',
        filter: variant === 'dark' ? 'invert(1)' : 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.45))'
      }}
    />
  );
}
