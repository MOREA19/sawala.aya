import { SvgIcon, type IconProps } from "./base";

export function Collaboration(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="9" cy="12" r="4.75" />
      <circle cx="15" cy="12" r="4.75" />
    </SvgIcon>
  );
}

export function Exploration(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="4.75" cy="19.25" r="1.5" />
      <circle cx="19.25" cy="4.75" r="1.5" />
      <circle cx="19.25" cy="19.25" r="1.5" />
      <path d="M6.25 19.25h4.25c4.5 0 7.25-2.75 7.25-7.25V6.25" />
      <path d="M10.5 19.25h7.25" />
    </SvgIcon>
  );
}

export function FunctionIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="5" />
      <circle cx="12" cy="12" r="3.15" />
      <path d="M12 6.75v1.5M12 15.75v1.5M6.75 12h1.5M15.75 12h1.5" />
    </SvgIcon>
  );
}

export function Material(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m12 4.35 7.5 4.05L12 12.45 4.5 8.4 12 4.35Z" />
      <path d="m4.5 11.85 7.5 4.05 7.5-4.05" />
      <path d="m4.5 15.45 7.5 4.05 7.5-4.05" />
    </SvgIcon>
  );
}
