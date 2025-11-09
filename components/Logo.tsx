import { memo } from "react";

type LogoProps = {
  variant?: "default" | "dark" | "mono";
  size?: number;
};

const palettes = {
  default: {
    background: "transparent",
    primary: "#1CC2FF",
    accent: "#FF9F1C",
    text: "#0A1F33"
  },
  dark: {
    background: "transparent",
    primary: "#40D5FF",
    accent: "#FFBF69",
    text: "#F5FBFF"
  },
  mono: {
    background: "transparent",
    primary: "#0A1F33",
    accent: "#0A1F33",
    text: "#0A1F33"
  }
} satisfies Record<Required<LogoProps>["variant"], Record<string, string>>;

const Logo = memo(function Logo({ variant = "default", size = 240 }: LogoProps) {
  const palette = palettes[variant];

  return (
    <svg
      width={size}
      height={(size / 240) * 72}
      viewBox="0 0 240 72"
      role="img"
      aria-label="PostuLink"
    >
      <defs>
        <linearGradient id={`linkGlow-${variant}`} x1="15%" y1="15%" x2="95%" y2="95%">
          <stop offset="0%" stopColor={palette.primary} stopOpacity="0.9" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={`pulse-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.primary} stopOpacity="0.7" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <g transform="translate(0, 8)">
        <path
          d="M12 23C12 10.2975 22.2975 0 35 0H58C70.7025 0 81 10.2975 81 23C81 35.7025 70.7025 46 58 46H52.3"
          fill="none"
          stroke={`url(#linkGlow-${variant})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M69.5 23.5C69.5 30.4036 63.9036 36 57 36C50.0964 36 44.5 30.4036 44.5 23.5C44.5 16.5964 50.0964 11 57 11C63.9036 11 69.5 16.5964 69.5 23.5Z"
          fill={palette.text}
          opacity={variant === "dark" ? 0.4 : 0.12}
        />
        <circle cx="35" cy="23" r="14" fill={`url(#pulse-${variant})`} opacity="0.4" />
        <circle cx="35" cy="23" r="8" fill={palette.primary} />
        <circle cx="58" cy="23" r="15" fill={palette.accent} opacity="0.18" />
        <circle cx="58" cy="23" r="6.5" fill={palette.accent} />
      </g>

      <g transform="translate(94, 8)" fill={palette.text}>
        <path d="M9.84 37V0.88h13.64c7.88 0 12.64 4.64 12.64 11.04 0 6.72-5.12 11.2-13.72 11.2h-6.84V37H9.84Zm18.16-25.04c0-3.2-2.16-5.2-6.08-5.2h-6.4v10.32h6.4c3.92 0 6.08-2.08 6.08-5.12Z" />
        <path d="M42.32 26.4c0-6.32 4.72-10.72 10.96-10.72s10.96 4.4 10.96 10.72c0 6.32-4.72 10.72-10.96 10.72s-10.96-4.48-10.96-10.72Zm17.04 0c0-3.68-2.48-6.32-6.08-6.32-3.6 0-6.08 2.64-6.08 6.32 0 3.68 2.48 6.32 6.08 6.32 3.6 0 6.08-2.72 6.08-6.32Z" />
        <path d="M70.32 37V0h6.72v14.64h0.16c1.44-2.56 4.4-4.96 8.88-4.96 6.56 0 11.12 4.88 11.12 11.92V37h-6.72V23.68c0-4.64-2.56-7.44-6.32-7.44-3.76 0-6.4 2.72-6.4 7.36V37h-7.44Z" />
        <path d="M101.6 26.32c0-6.24 4.24-10.64 9.92-10.64 3.76 0 6.24 1.6 7.76 3.76h0.16V0h6.72v37h-6.72V33.6h-0.16c-1.44 2.24-4.08 3.84-7.92 3.84-5.52 0-9.76-4.48-9.76-11.12Zm17.92 0c0-3.6-2.48-6.24-6.08-6.24-3.52 0-6.16 2.64-6.16 6.24s2.64 6.24 6.16 6.24c3.6 0 6.08-2.64 6.08-6.24Z" />
        <path d="M134.88 37V16.24h6.72v3.2h0.16c1.2-2.24 3.84-4.48 8.08-4.48 5.44 0 9.28 3.6 9.28 9.76V37h-6.72V25.52c0-3.8-2-5.92-5.36-5.92-3.28 0-5.44 2.32-5.44 5.92V37h-6.72Z" />
      </g>
    </svg>
  );
});

export default Logo;
