export function LogoMark({ size = 36, color = "#2330f5" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 48 38" aria-hidden="true">
      <path d="M0 2h13l11 22L35 2h13L31 36H17z" fill={color} />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="logo">
      <LogoMark color={light ? "#4a57ff" : "#2330f5"} />
      <span className="logo-text">
        <strong>VEDOMA</strong>
        <small>DIGITAL</small>
      </span>
    </span>
  );
}
