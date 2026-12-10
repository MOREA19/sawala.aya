import { SvgIcon, type IconProps } from "./base";

export function Instagram(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="5" />
      <circle cx="12" cy="12" r="4.15" />
      <circle cx="17.1" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
    </SvgIcon>
  );
}

export function Facebook(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M14.5 20.25v-7h2.6l.55-3.05H14.5V8.35c0-.9.35-1.6 1.7-1.6h1.55V4.05c-.55-.1-1.5-.2-2.55-.2-2.6 0-4.15 1.5-4.15 4.15v2.2H8.1v3.05h2.95v7" />
    </SvgIcon>
  );
}

export function Mail(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="4" />
      <path d="m5.1 8.55 5.65 4.55a3.25 3.25 0 0 0 4.1 0l5.65-4.55" />
    </SvgIcon>
  );
}
