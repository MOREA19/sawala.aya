import { SvgIcon, type IconProps } from "./base";

export function ArrowUpRight(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M6.75 17.25 17.25 6.75" />
      <path d="M8.5 6.75h8.75v8.75" />
    </SvgIcon>
  );
}

export function Copy(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="8.75" y="8.75" width="10.5" height="10.5" rx="3" />
      <path d="M6.5 15H6a2.25 2.25 0 0 1-2.25-2.25V6A2.25 2.25 0 0 1 6 3.75h6.75A2.25 2.25 0 0 1 15 6v.5" />
    </SvgIcon>
  );
}

export function Check(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m5 12.4 4.3 4.3L19 6.95" />
    </SvgIcon>
  );
}

export function Menu(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 8.25h16" />
      <path d="M4 15.75h10.5" />
    </SvgIcon>
  );
}

export function Close(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </SvgIcon>
  );
}
