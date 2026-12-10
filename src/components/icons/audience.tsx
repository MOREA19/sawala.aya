import { SvgIcon, type IconProps } from "./base";

export function Startup(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M12 20.25v-8.4" />
      <path d="M12 11.85C12 8.2 9.05 5.25 5.4 5.25c0 3.65 2.95 6.6 6.6 6.6Z" />
      <path d="M12 14.35c0-2.85 2.3-5.15 5.15-5.15 0 2.85-2.3 5.15-5.15 5.15Z" />
      <path d="M8.35 20.25h7.3" />
    </SvgIcon>
  );
}

export function LocalBrand(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4.75 5.75h6.1l8.4 8.4a1.98 1.98 0 0 1 0 2.8l-2.3 2.3a1.98 1.98 0 0 1-2.8 0l-8.4-8.4v-6.1Z" />
      <circle cx="8.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
    </SvgIcon>
  );
}

export function Business(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4.25" y="9" width="5.5" height="10.75" rx="2.25" />
      <rect x="13.5" y="4.25" width="6.25" height="15.5" rx="2.25" />
      <path d="M7 12.5v.01M7 15.75v.01M16.6 7.75v.01M16.6 11v.01M16.6 14.25v.01" />
    </SvgIcon>
  );
}

export function CreativeIndividual(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="11" cy="9.75" r="4.1" />
      <path d="M4.1 20c.85-3.55 3.55-5.4 6.9-5.4 1.75 0 3.3.55 4.5 1.6" />
      <path d="M18.5 15.25v3.5M16.75 17h3.5" />
    </SvgIcon>
  );
}
