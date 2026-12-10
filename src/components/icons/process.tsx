import { SvgIcon, type IconProps } from "./base";

export function Discover(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="10.6" cy="10.6" r="5.85" />
      <path d="m15.05 15.05 4.35 4.35" />
      <path d="M8.35 11.2c.2-2.25 1.8-3.85 4-4.05" />
    </SvgIcon>
  );
}

export function Explore(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="m14.9 9.1-1.65 4.15L9.1 14.9l1.65-4.15L14.9 9.1Z" />
    </SvgIcon>
  );
}

export function Develop(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4.5" y="13.5" width="6" height="6" rx="2" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="2" />
      <path d="M10.5 13.5 13.5 10.5" />
      <circle cx="17.5" cy="17.5" r="0.85" fill="currentColor" stroke="none" />
    </SvgIcon>
  );
}

export function Refine(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4.65 19.35c0-7.4 4.8-12.7 13.3-13.5-.8 8.6-5.6 13.5-13.3 13.5Z" />
      <path d="m5.7 18.3 9.55-9.55" />
      <path d="m9.55 15.9 1.55 1.55 3.5-3.5" />
    </SvgIcon>
  );
}
