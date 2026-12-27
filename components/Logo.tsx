import Image from "next/image";

export function LogoMark({ size = 44 }: { size?: number; color?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={size}
      height={Math.round(size * 0.715)}
      priority
      aria-hidden="true"
      style={{ width: size, height: "auto", objectFit: "contain" }}
    />
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="logo" data-light={light || undefined}>
      <LogoMark />
      <span className="logo-text">
        <strong>VEDOMA</strong>
        <small>DIGITAL</small>
      </span>
    </span>
  );
}
